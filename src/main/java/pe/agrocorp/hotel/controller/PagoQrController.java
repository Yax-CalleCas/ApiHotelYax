package pe.agrocorp.hotel.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import pe.agrocorp.hotel.dto.PagoQrDtos.*;
import pe.agrocorp.hotel.dto.ReservaDtos.ReservaDto;
import pe.agrocorp.hotel.service.PagoQrService;
import pe.agrocorp.hotel.service.ReservaService;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Pasarela de pago simulada con QR.
 *
 * Los endpoints {@code /pago/qr/**} son publicos por diseño: el QR se abre
 * escaneandolo con la camara del celular, sin sesion iniciada. La seguridad
 * no depende del login sino del token firmado (HMAC + caducidad), que solo
 * permite confirmar ese pago concreto y una sola vez.
 */
@RestController
@RequiredArgsConstructor
public class PagoQrController {

    private final PagoQrService pagoQrService;
    private final ReservaService reservaService;

    /**
     * Genera el QR del deposito de una reserva.
     *
     * Requiere sesion: es el cliente quien pide pagar su propia reserva.
     * `obtener` aplica el control de acceso (dueño, recepcion o admin); sin
     * el, cualquier usuario autenticado podria generar el QR de una reserva
     * ajena y confirmarla.
     */
    @GetMapping("/api/reservas/{reservaId}/pago/qr")
    public ResponseEntity<PagoQrDto> qrDeReserva(@PathVariable Long reservaId) {
        reservaService.obtener(reservaId);

        String base = ServletUriComponentsBuilder.fromCurrentContextPath().toUriString();
        return ResponseEntity.ok(pagoQrService.generarParaReserva(reservaId, base));
    }

    /** PNG del QR de una reserva, para el check-in en recepcion. */
    @GetMapping(value = "/api/reservas/{reservaId}/qr", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> qrDeReservaCheckIn(@PathVariable Long reservaId) {
        ReservaDto reserva = reservaService.obtener(reservaId);

        // El QR contiene solo el codigo publico de la reserva
        // (RES-2026-00001): no expone datos del huesped ni el folio.
        byte[] png = pagoQrService.png(reserva.codigo());

        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .header(HttpHeaders.CACHE_CONTROL, "no-store")
                .body(png);
    }

    /** Pagina que ve el cliente al escanear el QR. */
    @GetMapping(value = "/pago/qr/{token}", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> pagina(@PathVariable String token) {
        try {
            ResumenQrDto resumen = pagoQrService.resumen(token);
            return ResponseEntity.ok()
                    .contentType(MediaType.TEXT_HTML)
                    // El token viaja en la URL: que no se filtre por Referer.
                    .header("Referrer-Policy", "no-referrer")
                    .body(html(resumen, token, null));
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .contentType(MediaType.TEXT_HTML)
                    .header("Referrer-Policy", "no-referrer")
                    .body(htmlError(mensajeDe(ex)));
        }
    }

    /**
     * Confirmacion del pago. La valida y ejecuta el servidor.
     *
     * Endpoint publico (se abre desde la camara, sin sesion) y por tanto sin
     * token CSRF. Para que un sitio ajeno no pueda incrustar el formulario y
     * disparar la confirmacion, se exige que la peticion venga del propio
     * origen (cabecera Sec-Fetch-Site). Los navegadores antiguos que no la
     * envian siguen funcionando: solo se bloquea un origen declarado distinto.
     */
    @PostMapping(value = "/pago/qr/{token}/confirmar",
            produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> confirmar(
            @PathVariable String token,
            @RequestHeader(value = "Sec-Fetch-Site", required = false) String fetchSite) {

        if (fetchSite != null && !"same-origin".equals(fetchSite)
                && !"none".equals(fetchSite)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .contentType(MediaType.TEXT_HTML)
                    .header("Referrer-Policy", "no-referrer")
                    .body(htmlError("Esta confirmacion solo puede iniciarse desde "
                            + "la pagina del enlace de pago."));
        }

        try {
            ResumenQrDto resumen = pagoQrService.confirmar(token);
            return ResponseEntity.ok()
                    .contentType(MediaType.TEXT_HTML)
                    .header(HttpHeaders.CACHE_CONTROL, "no-store")
                    .header("Referrer-Policy", "no-referrer")
                    .body(html(resumen, token, "ok"));
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .contentType(MediaType.TEXT_HTML)
                    .header(HttpHeaders.CACHE_CONTROL, "no-store")
                    .header("Referrer-Policy", "no-referrer")
                    .body(htmlError(mensajeDe(ex)));
        }
    }

    private String mensajeDe(RuntimeException ex) {
        String mensaje = ex.getMessage();
        return (mensaje == null || mensaje.isBlank())
                ? "No se pudo procesar el pago."
                : mensaje;
    }

    // ------------------------------------------------------------------
    // Pagina (HTML embebido: la pasarela no depende de un frontend)
    // ------------------------------------------------------------------

    private String html(ResumenQrDto r, String token, String exito) {
        String monto = soles(r.monto());

        if ("ok".equals(exito) && pe.agrocorp.hotel.model.Pago.EN_VERIFICACION.equals(r.estado())) {
            return plantilla("Pago en verificación", """
                    <p class="ok">✓ Pago enviado a verificación</p>
                    <p class="monto">{{MONTO}}</p>
                    <p class="nota">Recepción confirmará tu reserva <strong>{{CODIGO}}</strong>
                    en cuanto verifique el abono. Ya puedes volver a la app.</p>
                    """
                    .replace("{{MONTO}}", monto)
                    .replace("{{CODIGO}}", escapar(r.reservaCodigo())));
        }

        if ("ok".equals(exito)) {
            return plantilla("Pago confirmado", """
                    <p class="ok">✓ Pago confirmado</p>
                    <p class="monto">{{MONTO}}</p>
                    <p class="nota">Tu reserva <strong>{{CODIGO}}</strong> quedo garantizada.
                    Ya puedes cerrar esta ventana y volver a la app.</p>
                    """
                    .replace("{{MONTO}}", monto)
                    .replace("{{CODIGO}}", escapar(r.reservaCodigo())));
        }

        if (!r.confirmable()) {
            return plantilla("Pago no disponible", """
                    <p class="aviso">{{MENSAJE}}</p>
                    <p class="nota">Reserva <strong>{{CODIGO}}</strong>.</p>
                    """
                    .replace("{{MENSAJE}}", escapar(r.mensaje()))
                    .replace("{{CODIGO}}", escapar(r.reservaCodigo())));
        }

        return plantilla("Pago de depósito", """
                <p class="etiqueta">Depósito del 50 %</p>
                <p class="monto">{{MONTO}}</p>

                <dl class="detalle">
                  <div><dt>Reserva</dt><dd>{{CODIGO}}</dd></div>
                  <div><dt>Hotel</dt><dd>{{SEDE}}</dd></div>
                  <div><dt>Estadía</dt><dd>{{CHECKIN}} → {{CHECKOUT}}</dd></div>
                </dl>

                <form method="post" action="/pago/qr/{{TOKEN}}/confirmar">
                  <button type="submit" class="boton">Ya realicé el pago</button>
                </form>

                <p class="demo">Modo demostración: no se cobra dinero real.
                Recepción verifica el abono antes de confirmar la reserva.</p>
                """
                .replace("{{MONTO}}", monto)
                .replace("{{CODIGO}}", escapar(r.reservaCodigo()))
                .replace("{{SEDE}}", escapar(r.sedeNombre() == null ? "Hotel" : r.sedeNombre()))
                .replace("{{CHECKIN}}", escapar(r.checkIn()))
                .replace("{{CHECKOUT}}", escapar(r.checkOut()))
                .replace("{{TOKEN}}", escapar(token)));
    }

    private String htmlError(String mensaje) {
        return plantilla("Enlace no válido", """
                <p class="aviso">{{MENSAJE}}</p>
                <p class="nota">Pide un código QR nuevo desde la aplicación.</p>
                """
                .replace("{{MENSAJE}}", escapar(mensaje)));
    }

    /**
     * Plantilla de la pagina.
     *
     * Se usa reemplazo de marcadores y no {@code String.format}: el CSS
     * contiene {@code %} (por ejemplo {@code width:100%}) y el formateador
     * lo interpreta como una conversion, rompiendo la pagina.
     */
    private String plantilla(String titulo, String cuerpo) {
        return """
                <!doctype html>
                <html lang="es">
                <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>{{TITULO}} · Hotel PMS</title>
                <style>
                  :root { color-scheme: light; }
                  * { box-sizing: border-box; }
                  body { margin:0; min-height:100vh; display:flex;
                         align-items:center; justify-content:center; padding:20px;
                         font-family: -apple-system, "Segoe UI", Roboto, sans-serif;
                         background:#f4f6f8; color:#0f2740; }
                  main { width:100%; max-width:380px; background:#fff; border-radius:16px;
                         padding:28px 24px; box-shadow:0 10px 30px rgba(10,39,64,.10);
                         border:1px solid #e5eaf0; }
                  h1 { margin:0 0 18px; font-size:15px; letter-spacing:.4px;
                       text-transform:uppercase; color:#5b7590; }
                  .etiqueta { margin:0; font-size:11px; font-weight:700;
                              text-transform:uppercase; letter-spacing:.6px;
                              color:#5b7590; }
                  .monto { margin:6px 0 20px; font-size:40px; font-weight:700;
                           letter-spacing:-1px; }
                  .detalle { margin:0 0 22px; padding:14px; border-radius:10px;
                             background:#f4f6f8; font-size:13px; }
                  .detalle div { display:flex; justify-content:space-between;
                                 gap:12px; padding:4px 0; }
                  .detalle dt { color:#5b7590; }
                  .detalle dd { margin:0; font-weight:600; text-align:right; }
                  .boton { width:100%; padding:14px; border:0; border-radius:10px;
                           background:#0a4778; color:#fff; font-size:15px;
                           font-weight:600; cursor:pointer; }
                  .boton:active { transform:translateY(1px); }
                  .demo, .nota { margin:14px 0 0; font-size:11px; line-height:1.5;
                                 color:#7a8fa6; text-align:center; }
                  .ok { margin:0 0 4px; font-size:16px; font-weight:700; color:#036c52;
                        text-align:center; }
                  .aviso { margin:0 0 8px; padding:12px; border-radius:10px;
                           background:#fdf3e7; color:#8a5205; font-size:13px;
                           line-height:1.5; }
                </style>
                </head>
                <body>
                  <main>
                    <h1>{{TITULO}}</h1>
                    {{CUERPO}}
                  </main>
                </body>
                </html>
                """
                .replace("{{TITULO}}", escapar(titulo))
                .replace("{{CUERPO}}", cuerpo);
    }

    private String soles(BigDecimal monto) {
        BigDecimal valor = monto.setScale(2, RoundingMode.HALF_UP);
        return "S/ " + String.format(java.util.Locale.US, "%,.2f", valor);
    }

    /** Escapa el texto antes de insertarlo en el HTML de la pagina. */
    private String escapar(String texto) {
        if (texto == null) {
            return "";
        }
        return texto
                .replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }
}
