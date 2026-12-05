package pe.agrocorp.hotel.service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.config.PagoQrProperties;
import pe.agrocorp.hotel.dto.PagoQrDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.FolioRepository;
import pe.agrocorp.hotel.repository.PagoRepository;
import pe.agrocorp.hotel.repository.ReservaRepository;
import pe.agrocorp.hotel.security.ControlAccesoReserva;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.Base64;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

/**
 * Pago con QR simulado.
 *
 * Reproduce el flujo real de una pasarela sin mover dinero:
 *
 *   1. El cliente pide pagar  -> se crea un pago PENDIENTE con su monto exacto.
 *   2. Se le entrega un QR    -> enlace firmado, de un solo uso y con caducidad.
 *   3. Abre el enlace         -> pagina "pasarela" servida por el backend.
 *   4. Pulsa "ya pague"       -> el pago queda EN_VERIFICACION.
 *   5. Recepcion verifica     -> aprueba (reserva CONFIRMADA) o rechaza.
 *
 * El cliente nunca aprueba su propio pago: la pagina es publica y la pulsa
 * quien paga, asi que no prueba que el dinero llego. Al conectar Mercado Pago,
 * el paso 5 lo hace el webhook firmado del proveedor en lugar de recepcion.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class PagoQrService {

    /** Estados en los que un pago aun admite confirmacion. */
    private static final Set<String> ABIERTOS =
            Set.of(Pago.PENDIENTE, Pago.EN_VERIFICACION);

    private final PagoRepository pagoRepository;
    private final FolioRepository folioRepository;
    private final ReservaRepository reservaRepository;
    private final FolioService folioService;
    private final PagoQrTokens tokens;
    private final PagoQrProperties props;
    private final org.springframework.core.env.Environment environment;

    // ------------------------------------------------------------------
    // Generacion
    // ------------------------------------------------------------------

    /**
     * Devuelve el QR del deposito de una reserva.
     *
     * Si ya hay un deposito esperando validacion se reutiliza: pedir el QR
     * dos veces no debe crear dos cobros. Si no hay ninguno, se crea el pago
     * con el monto exacto que exige el negocio.
     */
    @Transactional
    public PagoQrDto generarParaReserva(Long reservaId, String urlBase) {
        verificarHabilitado();

        // Mismo orden de bloqueo que FolioService: reserva -> folio.
        Reserva reserva = reservaRepository.findByIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException("Reserva no encontrada",
                        HttpStatus.NOT_FOUND));

        ControlAccesoReserva.validar(reserva);

        Folio folio = folioRepository.findByReservaIdForUpdate(reservaId)
                .orElseThrow(() -> new BusinessException(
                        "Folio no encontrado para la reserva", HttpStatus.NOT_FOUND));

        if (EstadoReserva.CANCELADA.equals(reserva.getEstado())) {
            throw new BusinessException("La reserva esta cancelada: no admite pagos",
                    HttpStatus.CONFLICT, "RESERVA_CANCELADA");
        }

        // Solo se reutiliza un DEPOSITO abierto: el QR cobra el deposito y
        // nada mas. Antes tomaba cualquier pago abierto (SALDO o un REEMBOLSO
        // creado por el cliente) y lo convertia en un cobro confirmable.
        Pago pago = pagoRepository
                .findFirstByFolioReservaIdAndTipoAndEstadoInOrderByCreadoEnDesc(
                        reservaId, Pago.DEPOSITO, ABIERTOS)
                .orElseGet(() -> crearDeposito(reserva, folio));

        return construir(pago, urlBase);
    }

    /**
     * Crea el pago del deposito pendiente.
     *
     * El monto sale del servidor, nunca del cliente: el QR no puede pedir un
     * importe distinto al 50 % configurado.
     */
    private Pago crearDeposito(Reserva reserva, Folio folio) {
        if (pagoRepository.existsByFolioReservaIdAndTipoAndEstado(
                reserva.getId(), Pago.DEPOSITO, Pago.COMPLETADO)) {
            throw new BusinessException("El deposito de esta reserva ya fue pagado",
                    HttpStatus.CONFLICT, "DEPOSITO_YA_PAGADO");
        }

        BigDecimal monto = reserva.getDepositoRequerido();

        if (monto == null || monto.compareTo(BigDecimal.ZERO) <= 0) {
            throw new BusinessException("La reserva no tiene un deposito configurado",
                    HttpStatus.CONFLICT, "SIN_DEPOSITO");
        }

        Pago pago = Pago.builder()
                .folio(folio)
                .tipo(Pago.DEPOSITO)
                .metodo("TARJETA")
                .monto(monto)
                // El folio ya esta bloqueado en generarParaReserva(), asi que
                // dos peticiones no llegan aqui a la vez. La clave unica hace
                // de red si alguna vez se llamara sin el lock.
                .idempotencyKey("qr-dep-" + reserva.getId())
                .build();

        Pago guardado = pagoRepository.save(pago);
        log.info("Pago QR creado: reserva={} pago={} monto={}",
                reserva.getCodigo(), guardado.getId(), monto);

        return guardado;
    }

    private PagoQrDto construir(Pago pago, String urlBase) {
        String token = tokens.generar(pago.getId());
        String url = normalizar(urlBase) + "/pago/qr/" + token;

        return new PagoQrDto(
                pago.getId(),
                pago.getMonto(),
                pago.getEstado(),
                url,
                pngBase64(url),
                OffsetDateTime.now().plusMinutes(props.getValidezMinutos()));
    }

    // ------------------------------------------------------------------
    // Confirmacion (pasarela)
    // ------------------------------------------------------------------

    /** Resumen que se muestra en la pagina del QR antes de confirmar. */
    @Transactional(readOnly = true)
    public ResumenQrDto resumen(String token) {
        verificarHabilitado();

        Pago pago = buscarPorToken(token);

        if (!esConfirmable(pago)) {
            return new ResumenQrDto(pago.getId(), pago.getMonto(), pago.getEstado(),
                    false, mensajeEstado(pago),
                    pago.getFolio().getReserva().getCodigo(),
                    pago.getFolio().getReserva().getSede().getNombre(),
                    pago.getFolio().getReserva().getCheckIn().toString(),
                    pago.getFolio().getReserva().getCheckOut().toString());
        }

        Reserva reserva = pago.getFolio().getReserva();

        return new ResumenQrDto(pago.getId(), pago.getMonto(), pago.getEstado(),
                true, null,
                reserva.getCodigo(),
                reserva.getSede().getNombre(),
                reserva.getCheckIn().toString(),
                reserva.getCheckOut().toString());
    }

    /**
     * Boton "Ya pague" de la pagina del QR.
     *
     * La pagina es publica y la pulsa el propio cliente, asi que NO aprueba:
     * deja el pago EN_VERIFICACION y recepcion lo aprueba o rechaza. Solo en
     * desarrollo, con {@code app.pago-qr.auto-aprobar}, aprueba al instante;
     * en los perfiles cloud/prod eso nunca ocurre.
     *
     * Es idempotente: repetir la llamada no cambia el estado ni el saldo.
     */
    @Transactional
    public ResumenQrDto confirmar(String token) {
        verificarHabilitado();

        Pago pago = buscarPorToken(token);

        if (Pago.COMPLETADO.equals(pago.getEstado())) {
            return resumen(token);
        }

        if (!estaAbierto(pago)) {
            throw new BusinessException(
                    "Este pago ya no se puede confirmar: " + mensajeEstado(pago),
                    HttpStatus.CONFLICT, "PAGO_NO_CONFIRMABLE");
        }

        if (props.autoAprobacionPermitida(environment.getActiveProfiles())) {
            var aprobado = folioService.aprobarPago(pago.getId(),
                    new pe.agrocorp.hotel.dto.ReservaDtos.AprobarPagoRequest(
                            "QR-" + pago.getId(),
                            "Pago aprobado con QR simulado (solo desarrollo)"));

            log.warn("Pago QR AUTO-APROBADO (modo desarrollo): pago={} monto={}",
                    aprobado.id(), aprobado.monto());
            return resumen(token);
        }

        var declarado = folioService.declararPago(pago.getId(), "PAGO_DECLARADO_QR");

        log.info("Pago QR declarado por el cliente, pendiente de recepcion: pago={} monto={}",
                declarado.id(), declarado.monto());

        return resumen(token);
    }

    private boolean estaAbierto(Pago pago) {
        return ABIERTOS.contains(pago.getEstado());
    }

    /** El boton solo se ofrece mientras el cliente no haya declarado el pago. */
    private boolean esConfirmable(Pago pago) {
        return Pago.PENDIENTE.equals(pago.getEstado());
    }

    private String mensajeEstado(Pago pago) {
        return switch (pago.getEstado()) {
            case Pago.EN_VERIFICACION ->
                    "Tu pago esta en verificacion. Recepcion confirmara tu reserva.";
            case Pago.COMPLETADO -> "El pago ya fue confirmado.";
            case Pago.RECHAZADO -> "El pago fue rechazado. Solicita uno nuevo.";
            case Pago.REEMBOLSADO -> "El pago fue reembolsado.";
            default -> "El pago no admite cambios.";
        };
    }

    private Pago buscarPorToken(String token) {
        Long pagoId = tokens.validar(token);

        Optional<Pago> pago = pagoRepository.findById(pagoId);
        if (pago.isEmpty()) {
            throw new BusinessException("El enlace de pago no existe",
                    HttpStatus.NOT_FOUND, "PAGO_NO_ENCONTRADO");
        }

        // Un enlace emitido para otro tipo de pago (p. ej. antes de esta
        // correccion) no sirve: el QR solo cobra depositos.
        if (!Pago.DEPOSITO.equals(pago.get().getTipo())) {
            throw new BusinessException("Este enlace no corresponde a un deposito",
                    HttpStatus.BAD_REQUEST, "QR_SOLO_DEPOSITO");
        }
        return pago.get();
    }

    // ------------------------------------------------------------------
    // Utilidades
    // ------------------------------------------------------------------

    /** PNG del QR en base64, listo para pintarlo en la app sin otra peticion. */
    public String pngBase64(String contenido) {
        return Base64.getEncoder().encodeToString(png(contenido));
    }

    /** PNG del QR en bytes, para servirlo como imagen. */
    public byte[] png(String contenido) {
        try {
            BitMatrix matriz = new QRCodeWriter().encode(contenido, BarcodeFormat.QR_CODE,
                    480, 480, Map.of(
                            EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.M,
                            EncodeHintType.MARGIN, 1,
                            EncodeHintType.CHARACTER_SET, "UTF-8"));

            BufferedImage imagen = MatrixToImageWriter.toBufferedImage(matriz);
            ByteArrayOutputStream salida = new ByteArrayOutputStream();
            ImageIO.write(imagen, "PNG", salida);
            return salida.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("No se pudo generar la imagen del QR", ex);
        }
    }

    private void verificarHabilitado() {
        if (!props.isHabilitado()) {
            throw new BusinessException(
                    "El pago con QR simulado esta deshabilitado en este entorno",
                    HttpStatus.NOT_IMPLEMENTED, "PAGO_QR_DESHABILITADO");
        }
    }

    private String normalizar(String urlBase) {
        String base = (urlBase != null && !urlBase.isBlank())
                ? urlBase
                : props.getUrlBase();

        if (base == null || base.isBlank()) {
            throw new IllegalStateException(
                    "Falta app.pago-qr.url-base o la cabecera de host");
        }
        return base.endsWith("/") ? base.substring(0, base.length() - 1) : base;
    }
}
