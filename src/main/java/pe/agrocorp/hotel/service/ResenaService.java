package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ResenaDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.ResenaRepository;
import pe.agrocorp.hotel.repository.ReservaRepository;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

/**
 * Reseñas de huéspedes.
 *
 * Reglas:
 *  - solo opina quien tiene la reserva COMPLETADA (se hospedó de verdad);
 *  - una reseña por reserva;
 *  - el nombre publicado se reduce a "Nombre I." para no exponer datos;
 *  - la portada solo muestra reseñas visibles.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ResenaService {

    private final ResenaRepository resenaRepository;
    private final ReservaRepository reservaRepository;
    private final NotificacionService notificacionService;

    // ------------------------------------------------------------------
    // Portada pública
    // ------------------------------------------------------------------

    /** Resumen para el home: media, total y las últimas reseñas visibles. */
    @Transactional(readOnly = true)
    public ResumenResenasDto resumenPublico(Long sedeId, int limite) {
        var datos = resenaRepository.promedio(sedeId);

        BigDecimal promedio = BigDecimal.ZERO;
        long total = 0;

        if (datos != null && datos.getTotal() != null) {
            total = datos.getTotal();
            double media = datos.getPromedio() == null ? 0 : datos.getPromedio();
            promedio = BigDecimal.valueOf(media).setScale(1, RoundingMode.HALF_UP);
        }

        List<ResenaDto> recientes = resenaRepository.publicadas(sedeId).stream()
                .limit(Math.max(1, limite))
                .map(r -> aDto(r, false))
                .toList();

        return new ResumenResenasDto(promedio, total, recientes);
    }

    // ------------------------------------------------------------------
    // Reseñas del cliente
    // ------------------------------------------------------------------

    /** Indica si el cliente puede opinar de una reserva y, si ya lo hizo, la muestra. */
    @Transactional(readOnly = true)
    public ResenaDeReservaDto estadoDeReserva(Long reservaId) {
        Reserva reserva = buscarReservaDelCliente(reservaId);

        var existente = resenaRepository.findByReservaId(reservaId);
        if (existente.isPresent()) {
            return new ResenaDeReservaDto(false, "Ya calificaste esta estancia.",
                    aDto(existente.get(), true));
        }

        if (!EstadoReserva.COMPLETADA.equals(reserva.getEstado())) {
            return new ResenaDeReservaDto(false,
                    "Podrás calificar cuando termine tu estancia.", null);
        }

        return new ResenaDeReservaDto(true, null, null);
    }

    @Transactional
    public ResenaDto crear(Long reservaId, CrearResenaRequest request) {
        Reserva reserva = buscarReservaDelCliente(reservaId);

        if (!EstadoReserva.COMPLETADA.equals(reserva.getEstado())) {
            throw new BusinessException(
                    "Solo puedes calificar una estancia completada",
                    HttpStatus.CONFLICT, "RESERVA_NO_COMPLETADA");
        }

        if (resenaRepository.existsByReservaId(reservaId)) {
            throw new BusinessException(
                    "Ya calificaste esta estancia",
                    HttpStatus.CONFLICT, "RESENA_DUPLICADA");
        }

        Huesped huesped = reserva.getHuespedTitular();

        String comentario = request.comentario() == null
                ? null
                : request.comentario().trim();

        if (comentario != null && comentario.isEmpty()) {
            comentario = null;
        }

        // El comentario es público: se limpian saltos de línea repetidos y se
        // recorta el largo por si llega desde un cliente que ignora el DTO.
        if (comentario != null) {
            comentario = comentario.replaceAll("\\s{2,}", " ");
            if (comentario.length() > 1000) {
                comentario = comentario.substring(0, 1000);
            }
        }

        Resena resena = Resena.builder()
                .reserva(reserva)
                .sede(reserva.getSede())
                .huespedId(huesped != null ? huesped.getId() : null)
                .autor(nombrePublico(huesped))
                .estrellas(request.estrellas())
                .comentario(comentario)
                .visible(true)
                .build();

        Resena guardada = resenaRepository.save(resena);

        log.info("Reseña {} creada para la reserva {} ({} estrellas)",
                guardada.getId(), reserva.getCodigo(), guardada.getEstrellas());

        return aDto(guardada, true);
    }

    /** Reseñas escritas por el usuario autenticado. */
    @Transactional(readOnly = true)
    public List<ResenaDto> misResenas() {
        Long usuarioId = SecurityUtils.requerirId();
        return resenaRepository.delUsuario(usuarioId).stream()
                .map(r -> aDto(r, true))
                .toList();
    }

    // ------------------------------------------------------------------
    // Moderación
    // ------------------------------------------------------------------

    /** Oculta o vuelve a publicar una reseña (ADMIN). No se borra nunca. */
    @Transactional
    public void cambiarVisibilidad(Long id, boolean visible) {
        Resena resena = resenaRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Reseña no encontrada",
                        HttpStatus.NOT_FOUND, "RESENA_NO_ENCONTRADA"));

        resena.setVisible(visible);
        resenaRepository.save(resena);

        log.info("Reseña {} marcada como visible={}", id, visible);
    }

    // ------------------------------------------------------------------
    // Utilidades
    // ------------------------------------------------------------------

    private Reserva buscarReservaDelCliente(Long reservaId) {
        Reserva reserva = reservaRepository.findByIdCompleta(reservaId)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        Long usuarioId = SecurityUtils.requerirId();
        var usuarioHuesped = reserva.getHuespedTitular().getUsuario();

        boolean esDueno = usuarioHuesped != null
                && usuarioHuesped.getId().equals(usuarioId);

        if (!esDueno && !SecurityUtils.esAdmin()) {
            throw new BusinessException("No tienes acceso a esta reserva",
                    HttpStatus.FORBIDDEN, "SIN_PERMISOS");
        }

        return reserva;
    }

    /**
     * Nombre público: primer nombre + inicial del apellido.
     * "María Fernanda Gómez" -> "María G."
     */
    private String nombrePublico(Huesped huesped) {
        if (huesped == null) {
            return "Huésped";
        }

        String nombres = huesped.getNombres() == null ? "" : huesped.getNombres().trim();
        String apellidos = huesped.getApellidos() == null ? "" : huesped.getApellidos().trim();

        String primerNombre = nombres.isEmpty() ? "" : nombres.split("\\s+")[0];
        String inicial = apellidos.isEmpty() ? "" : apellidos.substring(0, 1).toUpperCase();

        if (primerNombre.isEmpty() && inicial.isEmpty()) {
            return "Huésped";
        }
        if (inicial.isEmpty()) {
            return primerNombre;
        }
        return primerNombre + " " + inicial + ".";
    }

    private ResenaDto aDto(Resena r, boolean incluirReserva) {
        return new ResenaDto(
                r.getId(),
                r.getAutor(),
                r.getEstrellas(),
                r.getComentario(),
                r.getSede() != null ? r.getSede().getNombre() : null,
                r.getCreadoEn(),
                incluirReserva && r.getReserva() != null ? r.getReserva().getCodigo() : null);
    }
}
