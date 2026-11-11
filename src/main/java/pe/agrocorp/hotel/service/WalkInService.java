package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.ReservaDtos.CrearReservaRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.LineaReservaRequest;
import pe.agrocorp.hotel.dto.ReservaDtos.ReservaDto;
import pe.agrocorp.hotel.dto.ReservaDtos.ReservaHabitacionDto;
import pe.agrocorp.hotel.dto.WalkInDtos.WalkInRequest;
import pe.agrocorp.hotel.dto.WalkInDtos.WalkInResponse;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.Huesped;
import pe.agrocorp.hotel.model.Rol;
import pe.agrocorp.hotel.model.Usuario;
import pe.agrocorp.hotel.repository.HuespedRepository;
import pe.agrocorp.hotel.repository.RolRepository;
import pe.agrocorp.hotel.repository.UsuarioRepository;

import java.security.SecureRandom;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.Set;

/**
 * Registro walk-in: alta de cliente y reserva en mostrador.
 *
 * Si el cliente no existe (por documento o email) se crea la cuenta con rol
 * CLIENTE y una contrasena temporal; si ya existe se reutiliza tal cual.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class WalkInService {

    private static final String ROL_CLIENTE = "CLIENTE";
    private static final String CANAL = "MOSTRADOR";
    private static final String ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final int LONGITUD_PASSWORD = 10;

    private final ReservaService reservaService;
    private final UsuarioRepository usuarioRepository;
    private final HuespedRepository huespedRepository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;
    private final pe.agrocorp.hotel.mapper.DtoMapper mapper;

    private final SecureRandom random = new SecureRandom();

    @Transactional
    public WalkInResponse registrar(WalkInRequest request) {
        String documento = request.numeroDocumento().trim();
        String tipoDocumento = request.tipoDocumento().trim().toUpperCase(Locale.ROOT);
        String email = normalizarEmail(request.email());

        Usuario usuario = null;
        boolean cuentaCreada = false;
        String passwordTemporal = null;

        // 1) Huesped existente por documento.
        Optional<Huesped> porDocumento =
                huespedRepository.findByTipoDocumentoAndNumeroDocumento(tipoDocumento, documento);

        Huesped huesped;
        if (porDocumento.isPresent()) {
            huesped = porDocumento.get();
            usuario = huesped.getUsuario();
        } else {
            // 2) Cuenta existente por email (cliente registrado en la app).
            Optional<Usuario> porEmail = email != null
                    ? usuarioRepository.findByEmailIgnoreCase(email)
                    : Optional.empty();

            // 3) Sin coincidencias: se crea la cuenta con rol CLIENTE.
            if (porEmail.isEmpty()) {
                String password = generarPasswordTemporal();
                usuario = crearUsuarioCliente(request, email, password);
                passwordTemporal = password;
                cuentaCreada = true;
            } else {
                usuario = porEmail.get();
            }

            huesped = crearHuesped(request, tipoDocumento, documento, email, usuario);
        }

        ReservaDto reserva = reservaService.crear(new CrearReservaRequest(
                request.sedeId(),
                huesped.getId(),
                null,
                List.of(new LineaReservaRequest(
                        request.categoriaId(),
                        request.habitacionId(),
                        request.checkIn(),
                        request.checkOut(),
                        request.adultos(),
                        request.ninos() != null ? request.ninos() : 0)),
                request.observaciones(),
                CANAL));

        ReservaHabitacionDto linea = reserva.lineas().isEmpty() ? null : reserva.lineas().get(0);

        log.info("Walk-in {}: huesped={} cuentaCreada={} reserva={}",
                documento, huesped.getId(), cuentaCreada, reserva.codigo());

        return new WalkInResponse(
                reserva.id(),
                reserva.codigo(),
                reserva.estado(),
                reserva.canal(),
                huesped.getId(),
                huesped.nombreCompleto(),
                usuario != null ? usuario.getId() : null,
                usuario != null ? usuario.getEmail() : email,
                passwordTemporal,
                cuentaCreada,
                reserva.sedeId(),
                reserva.sedeNombre(),
                linea != null ? linea.categoriaNombre() : null,
                linea != null ? linea.habitacionNumero() : null,
                reserva.checkIn(),
                reserva.checkOut(),
                reserva.noches(),
                reserva.montoTotal(),
                reserva.depositoRequerido());
    }

    /**
     * Busca una ficha de huesped por documento. No crea nada.
     */
    public java.util.Optional<pe.agrocorp.hotel.dto.ReservaDtos.HuespedDto> buscarPorDocumento(
            String tipoDocumento, String numeroDocumento) {
        return huespedRepository
                .findByTipoDocumentoAndNumeroDocumento(
                        tipoDocumento.trim().toUpperCase(Locale.ROOT),
                        numeroDocumento.trim())
                .map(mapper::toDto);
    }

    private Usuario crearUsuarioCliente(WalkInRequest request, String email, String password) {
        Rol rolCliente = rolRepository.findByNombreIgnoreCase(ROL_CLIENTE)
                .orElseThrow(() -> new BusinessException("Rol CLIENTE no configurado",
                        HttpStatus.INTERNAL_SERVER_ERROR));

        Usuario usuario = Usuario.builder()
                .nombre(nombreCompleto(request))
                .email(email != null ? email : emailGenerado(request.numeroDocumento()))
                .password(passwordEncoder.encode(password))
                .telefono(request.telefono())
                .activo(true)
                .roles(Set.of(rolCliente))
                .build();

        return usuarioRepository.save(usuario);
    }

    private Huesped crearHuesped(WalkInRequest request, String tipoDocumento,
                                 String documento, String email, Usuario usuario) {
        Huesped huesped = Huesped.builder()
                .usuario(usuario)
                .tipoDocumento(tipoDocumento)
                .numeroDocumento(documento)
                .nombres(request.nombres().trim())
                .apellidos(request.apellidos().trim())
                .email(email != null ? email : (usuario != null ? usuario.getEmail() : null))
                .telefono(request.telefono())
                .build();

        return huespedRepository.save(huesped);
    }

    /** Sin email se usa uno interno unico derivado del documento. */
    private String emailGenerado(String documento) {
        String limpio = documento.replaceAll("[^0-9A-Za-z]", "").toLowerCase(Locale.ROOT);
        return "walkin." + limpio + "@huesped.local";
    }

    private String normalizarEmail(String email) {
        if (email == null || email.isBlank()) {
            return null;
        }
        return email.trim().toLowerCase(Locale.ROOT);
    }

    private String nombreCompleto(WalkInRequest request) {
        return (request.nombres().trim() + " " + request.apellidos().trim()).trim();
    }

    private String generarPasswordTemporal() {
        StringBuilder sb = new StringBuilder(LONGITUD_PASSWORD);
        for (int i = 0; i < LONGITUD_PASSWORD; i++) {
            sb.append(ALFABETO.charAt(random.nextInt(ALFABETO.length())));
        }
        return sb.toString();
    }
}
