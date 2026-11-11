import Foundation
import Observation

/// Reservas del usuario.
///
/// Guarda las reservas en Core Data para que el cliente las consulte sin red.
/// La fuente de verdad siempre es el backend: el cache es solo de lectura.
@MainActor
@Observable
final class ReservaStore {

    private(set) var reservas: [ReservaResumen] = []
    private(set) var cargando = false
    /// `true` cuando la lista mostrada viene del cache por falta de red.
    private(set) var desdeCache = false
    private(set) var error: String?

    private let api = HotelAPI.shared
    private let persistencia = PersistenciaController.shared

    init() {
        reservas = persistencia.reservasGuardadas()
    }

    // MARK: - Listado

    /// Descarga las reservas del cliente. Si falla, cae al cache local.
    func cargar() async {
        cargando = true
        defer { cargando = false }
        error = nil

        do {
            let remotas = try await api.misReservas()
            reservas = remotas
            desdeCache = false
            try? persistencia.guardarReservas(remotas)
        } catch let apiError as APIError {
            reservas = persistencia.reservasGuardadas()
            desdeCache = !reservas.isEmpty
            error = apiError.esTransporte
                ? "Sin conexión. Mostrando reservas guardadas."
                : apiError.mensajeUsuario
        } catch {
            reservas = persistencia.reservasGuardadas()
            desdeCache = !reservas.isEmpty
            self.error = "No se pudieron cargar las reservas."
        }
    }

    // MARK: - Detalle

    /// Obtiene el detalle. Si no hay red devuelve la copia local.
    func obtener(id: Int) async -> Reserva? {
        if let remota = try? await api.reserva(id: id) {
            try? persistencia.guardarReservaDetalle(remota)
            return remota
        }
        return persistencia.reservaGuardada(id: id)
    }

    /// Detalle por código de reserva (pantalla "buscar por código").
    func obtener(codigo: String) async throws -> Reserva {
        let reserva = try await api.reserva(codigo: codigo)
        try? persistencia.guardarReservaDetalle(reserva)
        return reserva
    }

    // MARK: - Crear

    /// Crea la reserva. El backend calcula precios y depósito: no se envían.
    func crear(sedeId: Int, categoriaId: Int, checkIn: String, checkOut: String,
               adultos: Int, ninos: Int,
               observaciones: String? = nil) async throws -> Reserva {
        let request = CrearReservaRequest(
            sedeId: sedeId,
            huespedId: nil,
            huespedNuevo: nil,
            lineas: [LineaReservaRequest(
                categoriaId: categoriaId,
                habitacionId: nil,
                checkIn: checkIn,
                checkOut: checkOut,
                adultos: adultos,
                ninos: ninos)],
            observaciones: observaciones,
            canal: "APP")

        let reserva = try await api.crearReserva(request)
        try? persistencia.guardarReservaDetalle(reserva)

        // Aviso local si el depósito no se paga a tiempo.
        if let expira = FechaAPI.parsear(reserva.expiraEn) {
            await NotificacionService.programarAvisoExpiracion(
                codigo: reserva.codigo, expiraEn: expira)
        }

        await cargar()
        return reserva
    }

    // MARK: - Cancelar

    func cancelar(id: Int, motivo: String?) async throws -> Reserva {
        let reserva = try await api.cancelarReserva(id: id, motivo: motivo)
        try? persistencia.guardarReservaDetalle(reserva)
        NotificacionService.cancelarAvisoExpiracion()
        await NotificacionService.notificarEstado(reservaId: reserva.id,
                                                  estado: reserva.estado)
        await cargar()
        return reserva
    }

    // MARK: - Pagar

    /// Registra el depósito (50 %).
    ///
    /// La `idempotencyKey` se deriva del id de la reserva y del tipo de pago:
    /// reintentar el mismo cobro no duplica el pago en el backend.
    /// El pago queda en `PENDIENTE` hasta que recepción lo apruebe.
    func pagarDeposito(reserva: Reserva, metodo: String) async throws -> Pago {
        let pago = try await api.registrarPago(
            reservaId: reserva.id,
            request: CrearPagoRequest(
                tipo: "DEPOSITO",
                metodo: metodo,
                monto: reserva.depositoRequerido,
                idempotencyKey: "ios-dep-\(reserva.id)",
                codigoOperacion: nil))

        await cargar()
        return pago
    }

    /// Paga el saldo restante (recepción, en efectivo/tarjeta).
    func pagarSaldo(reserva: Reserva, folio: Folio, metodo: String = "EFECTIVO") async throws -> Pago {
        let pago = try await api.registrarPago(
            reservaId: reserva.id,
            request: CrearPagoRequest(
                tipo: "SALDO",
                metodo: metodo,
                monto: folio.saldo,
                idempotencyKey: "ios-saldo-\(reserva.id)-\(folio.saldo)",
                codigoOperacion: nil))

        await cargar()
        return pago
    }

    // MARK: - Limpieza local

    func limpiarCache() {
        reservas = []
        desdeCache = false
        error = nil
    }
}
