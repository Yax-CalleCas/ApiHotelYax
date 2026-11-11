import Foundation
import Observation

/// Estado del panel de operación (recepción, gerencia, admin).
///
/// Centraliza:
///  - Dashboard y KPIs.
///  - Llegadas/salidas del día.
///  - Habitaciones por estado.
///  - Pagos pendientes de verificación.
///
/// Las vistas solo leen de aquí: así una acción (aprobar un pago) refresca
/// todas las pantallas a la vez sin duplicar peticiones.
@MainActor
@Observable
final class OperacionStore {

    private(set) var dashboard: Dashboard?
    private(set) var llegadas: [ReservaResumen] = []
    private(set) var salidas: [ReservaResumen] = []
    private(set) var habitaciones: ListaHabitaciones?
    private(set) var pagosPendientes: [Pago] = []

    private(set) var cargando = false
    private(set) var error: String?

    private let api = HotelAPI.shared

    // MARK: - Dashboard

    /// Carga KPIs, llegadas y salidas de la sede.
    func cargarDashboard(sedeId: Int?) async {
        cargando = true
        error = nil
        defer { cargando = false }

        do {
            dashboard = try await api.dashboard(sedeId: sedeId)

            if let sedeId {
                // /reservas requiere rol operativo: housekeeping no lo tiene.
                let reservasSede = (try? await api.reservas(sedeId: sedeId)) ?? []
                llegadas = reservasSede.filter { $0.estado == "CONFIRMADA" }
                salidas = reservasSede.filter { $0.estado == "EN_CURSO" }
            } else {
                llegadas = []
                salidas = []
            }
        } catch let apiError as APIError {
            error = apiError.mensajeUsuario
        } catch {
            self.error = "No se pudo cargar el panel."
        }
    }

    // MARK: - Habitaciones

    /// Tablero de habitaciones, opcionalmente filtrado por estado.
    func cargarHabitaciones(sedeId: Int, estado: String?) async {
        cargando = true
        error = nil
        defer { cargando = false }

        do {
            habitaciones = try await api.habitaciones(sedeId: sedeId, estado: estado)
        } catch let apiError as APIError {
            error = apiError.mensajeUsuario
        } catch {
            self.error = "No se pudieron cargar las habitaciones."
        }
    }

    /// Cambia el estado de una habitación y recarga el tablero.
    func cambiarEstado(habitacionId: Int, estado: String, motivo: String?,
                       sedeId: Int) async throws {
        _ = try await api.cambiarEstadoHabitacion(id: habitacionId,
                                                  estado: estado,
                                                  motivo: motivo)
        await cargarHabitaciones(sedeId: sedeId, estado: nil)
    }

    // MARK: - Pagos

    /// Pagos pendientes de verificación en recepción.
    func cargarPagosPendientes() async {
        do {
            pagosPendientes = try await api.pagosPendientes()
        } catch {
            pagosPendientes = []
        }
    }

    func aprobarPago(id: Int, codigoOperacion: String?) async throws {
        _ = try await api.aprobarPago(id: id, codigoOperacion: codigoOperacion)
        await cargarPagosPendientes()
    }

    func rechazarPago(id: Int, motivo: String) async throws {
        _ = try await api.rechazarPago(id: id, motivo: motivo)
        await cargarPagosPendientes()
    }

    // MARK: - Limpieza

    func limpiar() {
        dashboard = nil
        llegadas = []
        salidas = []
        habitaciones = nil
        pagosPendientes = []
        error = nil
    }
}
