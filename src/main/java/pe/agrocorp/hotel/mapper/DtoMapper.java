package pe.agrocorp.hotel.mapper;

import org.springframework.stereotype.Component;
import pe.agrocorp.hotel.dto.AuthDtos.*;
import pe.agrocorp.hotel.dto.InventarioDtos.*;
import pe.agrocorp.hotel.dto.ReservaDtos.*;
import pe.agrocorp.hotel.model.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Conversión de entidades a DTOs.
 *
 * Se concentra en una clase para no repetir mapeos en cada servicio.
 */
@Component
public class DtoMapper {

    // ---- Usuarios y seguridad ----

    public UsuarioDto toDto(Usuario u) {
        if (u == null) return null;
        return new UsuarioDto(
                u.getId(), u.getNombre(), u.getEmail(), u.getTelefono(), u.getFotoUrl(),
                u.getActivo(), u.getMotivoDesactivacion(), u.getProveedor(),
                u.getUltimoLogin(),
                u.getRoles().stream().map(this::toDto).collect(Collectors.toSet()),
                u.getSedes().stream().map(this::toDto).collect(Collectors.toSet()),
                u.getRoles().stream()
                        .flatMap(r -> r.getPermisos().stream())
                        .map(Permiso::getCodigo)
                        .collect(Collectors.toSet()));
    }

    public RolDto toDto(Rol rol) {
        if (rol == null) return null;
        return new RolDto(rol.getId(), rol.getNombre(), rol.getDescripcion(),
                rol.getEsSistema(), rol.getActivo(),
                rol.getPermisos().stream().map(Permiso::getCodigo).sorted().toList());
    }

    public SedeDto toDto(Sede s) {
        if (s == null) return null;
        return new SedeDto(s.getId(), s.getNombre(), s.getCodigo(), s.getDireccion(),
                s.getCiudad(), s.getPais(), s.getTelefono(), s.getEmail(),
                s.getZonaHoraria(), s.getHoraCheckIn(), s.getHoraCheckOut(), s.getActivo(),
                s.getImagenUrl());
    }

    // ---- Inventario ----

    public PisoDto toDto(Piso p) {
        if (p == null) return null;
        return new PisoDto(p.getId(), p.getSede().getId(), p.getNumero(),
                p.getNombre(), p.getActivo());
    }

    public CategoriaDto toDto(CategoriaHabitacion c, BigDecimal precioBase) {
        if (c == null) return null;
        return new CategoriaDto(c.getId(), c.getSede().getId(), c.getNombre(),
                c.getDescripcion(), c.getCapacidadAdultos(), c.getCapacidadNinos(),
                c.getCamas(), c.getMetrosCuadrados(), c.getActivo(), precioBase,
                c.getImagenUrl());
    }

    public HabitacionDto toDto(Habitacion h) {
        if (h == null) return null;
        return new HabitacionDto(
                h.getId(),
                h.getSede().getId(), h.getSede().getNombre(),
                h.getPiso().getId(), h.getPiso().getNumero(),
                h.getCategoria().getId(), h.getCategoria().getNombre(),
                h.getNumero(), h.getEstado(), h.getMotivoBloqueo(), h.getActivo(),
                h.getCategoria().getCapacidadAdultos(), h.getCategoria().getCapacidadNinos());
    }

    public TemporadaDto toDto(Temporada t) {
        if (t == null) return null;
        return new TemporadaDto(t.getId(), t.getSede().getId(), t.getNombre(),
                t.getFechaInicio(), t.getFechaFin(), t.getPrioridad(), t.getActivo());
    }

    public TarifaDto toDto(Tarifa t) {
        if (t == null) return null;
        return new TarifaDto(t.getId(), t.getCategoria().getId(), t.getCategoria().getNombre(),
                t.getTemporada().getId(), t.getTemporada().getNombre(),
                t.getPrecioNoche(), t.getMoneda(), t.getMinimoNoches(), t.getActivo());
    }

    public PoliticaCancelacionDto toDto(PoliticaCancelacion p) {
        if (p == null) return null;
        return new PoliticaCancelacionDto(p.getId(), p.getNombre(), p.getDescripcion(),
                p.getHorasLimiteReembolsoTotal(), p.getHorasLimiteReembolsoParcial(),
                p.getPorcentajeParcial(), p.getCargoNoShow(), p.getActivo());
    }

    public HabitacionEstadoLogDto toDto(HabitacionEstadoLog l) {
        if (l == null) return null;
        return new HabitacionEstadoLogDto(l.getId(), l.getEstadoAnterior(), l.getEstadoNuevo(),
                l.getMotivo(), l.getActorId(), l.getActorRol(), l.getCreadoEn());
    }

    // ---- Huesped ----

    public HuespedDto toDto(Huesped h) {
        if (h == null) return null;
        return new HuespedDto(h.getId(),
                h.getUsuario() != null ? h.getUsuario().getId() : null,
                h.getTipoDocumento(), h.getNumeroDocumento(), h.getNombres(), h.getApellidos(),
                h.getEmail(), h.getTelefono(), h.getNacionalidad(), h.getNotas());
    }

    // ---- Reserva ----

    public ReservaHabitacionDto toDto(ReservaHabitacion rh) {
        if (rh == null) return null;
        return new ReservaHabitacionDto(
                rh.getId(), rh.getCategoria().getId(), rh.getCategoria().getNombre(),
                rh.getHabitacion() != null ? rh.getHabitacion().getId() : null,
                rh.getHabitacion() != null ? rh.getHabitacion().getNumero() : null,
                rh.getCheckIn(), rh.getCheckOut(), rh.getPrecioNoche(),
                rh.getAdultos(), rh.getNinos(), rh.subtotal(), rh.noches(), rh.getEstado());
    }

    public ReservaDto toDto(Reserva r) {
        if (r == null) return null;
        return new ReservaDto(
                r.getId(), r.getCodigo(), r.getSede().getId(), r.getSede().getNombre(),
                r.getEstado(), r.getCanal(), r.getCheckIn(), r.getCheckOut(), r.noches(),
                r.getAdultos(), r.getNinos(), r.getMontoTotal(), r.getDepositoRequerido(),
                r.getExpiraEn(), toDto(r.getHuespedTitular()),
                r.getLineas().stream().map(this::toDto).toList(),
                r.getObservaciones(),
                r.getFolio() != null ? toDto(r.getFolio(), null, null) : null,
                r.getCreadoEn());
    }

    public ReservaDto toDtoConFolio(Reserva r, FolioDto folio) {
        if (r == null) return null;
        return new ReservaDto(
                r.getId(), r.getCodigo(), r.getSede().getId(), r.getSede().getNombre(),
                r.getEstado(), r.getCanal(), r.getCheckIn(), r.getCheckOut(), r.noches(),
                r.getAdultos(), r.getNinos(), r.getMontoTotal(), r.getDepositoRequerido(),
                r.getExpiraEn(), toDto(r.getHuespedTitular()),
                r.getLineas().stream().map(this::toDto).toList(),
                r.getObservaciones(), folio, r.getCreadoEn());
    }

    public ReservaResumenDto toResumen(Reserva r) {
        return toResumen(r, false, false);
    }

    public ReservaResumenDto toResumen(Reserva r, boolean depositoPagado, boolean pagoEnRevision) {
        if (r == null) return null;
        return new ReservaResumenDto(r.getId(), r.getCodigo(), r.getEstado(),
                r.getHuespedTitular().nombreCompleto(), r.getCheckIn(), r.getCheckOut(),
                r.getMontoTotal(), r.getHuespedTitular().getTelefono(),
                depositoPagado, pagoEnRevision);
    }

    // ---- Folio ----

    public CargoDto toDto(CargoFolio c) {
        if (c == null) return null;
        return new CargoDto(c.getId(), c.getConcepto(), c.getDescripcion(), c.getCantidad(),
                c.getPrecioUnitario(), c.getMonto(), c.getFechaCargo(), c.getAnulado(),
                c.getMotivoAnulacion());
    }

    public PagoDto toDto(Pago p) {
        if (p == null) return null;
        return new PagoDto(p.getId(), p.getTipo(), p.getMetodo(), p.getMonto(), p.getMoneda(),
                p.getEstado(), p.getCodigoOperacion(), p.getMotivoRechazo(),
                p.getCreadoEn(), p.getVerificadoEn());
    }

    public FolioDto toDto(Folio f, List<CargoFolio> cargos, List<Pago> pagos) {
        if (f == null) return null;

        BigDecimal totalCargos = cargos == null ? BigDecimal.ZERO
                : cargos.stream().filter(c -> !Boolean.TRUE.equals(c.getAnulado()))
                        .map(CargoFolio::getMonto)
                        .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalPagado = pagos == null ? BigDecimal.ZERO
                : pagos.stream().filter(p -> Pago.COMPLETADO.equals(p.getEstado()))
                        .map(Pago::getMonto)
                        .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new FolioDto(f.getId(), f.getReserva().getId(), f.getEstado(),
                totalCargos, totalPagado, totalCargos.subtract(totalPagado),
                cargos == null ? List.of() : cargos.stream().map(this::toDto).toList(),
                pagos == null ? List.of() : pagos.stream().map(this::toDto).toList());
    }

    // ---- Estadia ----

    public EstadiaDto toDto(Estadia e) {
        if (e == null) return null;
        return new EstadiaDto(
                e.getId(),
                e.getReservaHabitacion().getReserva().getId(),
                e.getReservaHabitacion().getReserva().getCodigo(),
                e.getHabitacion().getId(), e.getHabitacion().getNumero(),
                e.getCheckInReal(), e.getCheckOutReal(), e.getEstado(),
                e.getHuespedes().stream().map(eh -> toDto(eh.getHuesped())).toList());
    }

    // ---- Housekeeping ----

    public TareaLimpiezaDto toDto(TareaLimpieza t) {
        if (t == null) return null;
        return new TareaLimpiezaDto(t.getId(), t.getHabitacion().getId(),
                t.getHabitacion().getNumero(), t.getTipo(), t.getEstado(), t.getPrioridad(),
                t.getAsignadaA(), t.getInicioEn(), t.getFinEn());
    }

    // ---- Notificaciones ----

    public NotificacionDto toDto(Notificacion n) {
        if (n == null) return null;
        return new NotificacionDto(n.getId(), n.getTipo(), n.getTitulo(), n.getMensaje(),
                n.getReferenciaId(), n.getReferenciaTipo(), n.getLeida(), n.getCreadoEn());
    }

    private BigDecimal redondear(BigDecimal v) {
        return v == null ? BigDecimal.ZERO : v.setScale(2, java.math.RoundingMode.HALF_UP);
    }
}
