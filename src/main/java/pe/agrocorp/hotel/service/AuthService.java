package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.config.AuthProperties;
import pe.agrocorp.hotel.dto.AuthDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.exception.CredencialesInvalidasException;
import pe.agrocorp.hotel.exception.CuentaBloqueadaException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.JwtTokenProvider;
import pe.agrocorp.hotel.security.SecurityUtils;
import pe.agrocorp.hotel.security.UsuarioPrincipal;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.HexFormat;
import java.util.Optional;
import java.util.Set;

/** Autenticacion, registro y bloqueo progresivo. */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private static final String MENSAJE_CREDENCIALES = "Correo o contrasena incorrectos";

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final HuespedRepository huespedRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final DtoMapper mapper;
    private final AuthProperties authProperties;
    private final FirebaseTokenService firebaseTokenService;

    // ------------------------------------------------------------------
    // Registro (solo CLIENTE)
    // ------------------------------------------------------------------

    @Transactional
    public AuthResponse registrar(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();

        if (usuarioRepository.existsByEmailIgnoreCase(email)) {
            throw new BusinessException("No se pudo completar el registro",
                    HttpStatus.CONFLICT, "REGISTRO_NO_DISPONIBLE");
        }

        Rol rolCliente = rolRepository.findByNombreIgnoreCase("CLIENTE")
                .orElseThrow(() -> new BusinessException("Rol CLIENTE no configurado",
                        HttpStatus.INTERNAL_SERVER_ERROR));

        Usuario usuario = Usuario.builder()
                .nombre(request.nombre().trim())
                .email(email)
                .password(passwordEncoder.encode(request.password()))
                .telefono(request.telefono())
                .activo(true)
                .roles(Set.of(rolCliente))
                .build();

        Usuario guardado = usuarioRepository.save(usuario);

        // Todo CLIENTE obtiene ficha de huesped para poder reservar.
        Huesped huesped = Huesped.builder()
                .usuario(guardado)
                .tipoDocumento("DNI")
                .numeroDocumento("PEND-" + guardado.getId())
                .nombres(guardado.getNombre())
                .apellidos("")
                .email(guardado.getEmail())
                .telefono(guardado.getTelefono())
                .build();
        huespedRepository.save(huesped);

        UsuarioPrincipal principal = new UsuarioPrincipal(guardado);
        return new AuthResponse(jwtTokenProvider.generarToken(principal), "Bearer",
                mapper.toDto(guardado));
    }

    // ------------------------------------------------------------------
    // Login social (mock OAuth)
    // ------------------------------------------------------------------

    /**
     * Login con proveedor social.
     *
     * Reglas de seguridad (OWASP / prevencion de Account Takeover):
     *  1. Email nuevo            -> crea CLIENTE con proveedor social.
     *  2. Mismo proveedor + id   -> inicia sesion normal.
     *  3. Mismo email, otro id   -> 409 PROVEEDOR_ID_MISMATCH.
     *  4. Email LOCAL existente  -> 409 ACCOUNT_LINK_REQUIRED (no auto-vincula).
     *
     * El punto 4 es el critico: si alguien crea una cuenta de Facebook con el
     * email de un cliente con contrasena, NO se le da acceso. Tiene que
     * iniciar sesion normal y vincular desde su perfil.
     */
    @Transactional
    public AuthResponse loginSocial(SocialLoginRequest request) {
        String proveedor = request.proveedor().trim().toUpperCase();
        if (!Proveedor.esSocial(proveedor)) {
            throw new BusinessException("Proveedor no soportado: " + request.proveedor(),
                    HttpStatus.BAD_REQUEST, "PROVEEDOR_INVALIDO");
        }

        // Token del SDK. Con credenciales se valida contra Firebase; sin ellas
        // (desarrollo) se deriva un id estable del propio token.
        var identidad = firebaseTokenService.verificar(
                request.token(), request.email().trim().toLowerCase(),
                request.nombre());
        String proveedorId = identidad.proveedorId();
        String email = identidad.email().trim().toLowerCase();

        // 1) Cuenta ya vinculada a este mismo perfil social.
        var porProveedor = usuarioRepository.findByProveedorAndProveedorId(proveedor, proveedorId);
        if (porProveedor.isPresent()) {
            return sesionDe(porProveedor.get());
        }

        // 2) Ya existe una cuenta con ese email.
        var porEmail = usuarioRepository.findByEmailIgnoreCase(email);
        if (porEmail.isPresent()) {
            Usuario existente = porEmail.get();

            // 2a) Es del mismo proveedor pero con otro id: token de otra cuenta.
            if (Proveedor.esSocial(existente.getProveedor())) {
                throw new BusinessException(
                        "Ese correo ya esta vinculado a otro perfil social",
                        HttpStatus.CONFLICT, "PROVEEDOR_ID_MISMATCH");
            }

            // 2b) Cuenta LOCAL con contrasena: NUNCA auto-vincular.
            throw new BusinessException(
                    "Ya tienes una cuenta con contrasena. Inicia sesion con tu correo "
                            + "y conecta " + proveedor + " desde tu perfil.",
                    HttpStatus.CONFLICT, "ACCOUNT_LINK_REQUIRED");
        }

        // 3) Email nuevo: alta automatica como CLIENTE.
        return sesionDe(crearUsuarioSocial(request, email, proveedor, proveedorId));
    }

    /** Crea la cuenta social. La contrasena aleatoria cumple el NOT NULL. */
    private Usuario crearUsuarioSocial(SocialLoginRequest request, String email,
                                       String proveedor, String proveedorId) {
        Rol rolCliente = rolRepository.findByNombreIgnoreCase("CLIENTE")
                .orElseThrow(() -> new BusinessException("Rol CLIENTE no configurado",
                        HttpStatus.INTERNAL_SERVER_ERROR));

        String nombre = (request.nombre() != null && !request.nombre().isBlank())
                ? request.nombre().trim()
                : email.substring(0, email.indexOf('@'));

        Usuario usuario = Usuario.builder()
                .nombre(nombre)
                .email(email)
                .password(passwordEncoder.encode(passwordAleatoria()))
                .activo(true)
                .proveedor(proveedor)
                .proveedorId(proveedorId)
                .roles(Set.of(rolCliente))
                .build();

        Usuario guardado = usuarioRepository.save(usuario);

        // Ficha de huesped para poder reservar, igual que en el registro local.
        String[] partes = nombre.split(" ", 2);
        huespedRepository.save(Huesped.builder()
                .usuario(guardado)
                .tipoDocumento("DNI")
                .numeroDocumento("SOC-" + guardado.getId())
                .nombres(partes[0])
                .apellidos(partes.length > 1 ? partes[1] : "")
                .email(guardado.getEmail())
                .build());

        log.info("Cuenta {} creada via {}: {}", proveedor, email, guardado.getId());
        return guardado;
    }

    private AuthResponse sesionDe(Usuario usuario) {
        if (!Boolean.TRUE.equals(usuario.getActivo())) {
            throw new BusinessException("La cuenta esta desactivada. Contacta al administrador.",
                    HttpStatus.UNAUTHORIZED, "CUENTA_INACTIVA");
        }

        usuario.setUltimoLogin(OffsetDateTime.now());
        usuarioRepository.save(usuario);

        UsuarioPrincipal principal = new UsuarioPrincipal(usuario);
        return new AuthResponse(jwtTokenProvider.generarToken(principal), "Bearer",
                mapper.toDto(usuario));
    }

    private static String passwordAleatoria() {
        byte[] bytes = new byte[32];
        new java.security.SecureRandom().nextBytes(bytes);
        return HexFormat.of().formatHex(bytes);
    }

    // ------------------------------------------------------------------
    // Login con bloqueo progresivo
    // ------------------------------------------------------------------

    @Transactional(noRollbackFor = {CredencialesInvalidasException.class,
            CuentaBloqueadaException.class})
    public AuthResponse login(LoginRequest request) {
        String email = request.email().trim().toLowerCase();

        Optional<Usuario> encontrado = usuarioRepository.findByEmailForUpdate(email);

        if (encontrado.isEmpty()) {
            // Mismo tiempo que un BCrypt real (anti-enumeracion).
            passwordEncoder.matches(request.password(),
                    "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy");
            throw new BusinessException(MENSAJE_CREDENCIALES, HttpStatus.UNAUTHORIZED,
                    "CREDENCIALES_INVALIDAS");
        }

        Usuario usuario = encontrado.get();

        // Bloqueo activo gana incluso con password correcta.
        if (usuario.getBloqueadoHasta() != null
                && usuario.getBloqueadoHasta().isAfter(OffsetDateTime.now())) {
            long segundos = Math.max(1,
                    Duration.between(OffsetDateTime.now(), usuario.getBloqueadoHasta()).toSeconds());
            throw new CuentaBloqueadaException(segundos, usuario.getBloqueadoHasta(),
                    usuario.getNivelBloqueo(), "BLOQUEO_TEMPORAL");
        }

        if (!Boolean.TRUE.equals(usuario.getActivo())) {
            throw new BusinessException("La cuenta esta desactivada. Contacta al administrador.",
                    HttpStatus.UNAUTHORIZED, "CUENTA_INACTIVA");
        }

        if (!passwordEncoder.matches(request.password(), usuario.getPassword())) {
            int restantes = registrarFallo(usuario);
            throw new CredencialesInvalidasException(MENSAJE_CREDENCIALES, restantes);
        }

        // Exito: reset total.
        usuario.setIntentosFallidos(0);
        usuario.setNivelBloqueo((short) 0);
        usuario.setBloqueadoHasta(null);
        usuario.setUltimoLogin(OffsetDateTime.now());
        usuarioRepository.save(usuario);

        UsuarioPrincipal principal = new UsuarioPrincipal(usuario);
        return new AuthResponse(jwtTokenProvider.generarToken(principal), "Bearer",
                mapper.toDto(usuario));
    }

    /**
     * Escalada: fallos 1..(N-1) devuelven 401; el fallo N activa nivel 1 (60 s).
     * El siguiente fallo tras expirar sube a nivel 2 (600 s), tope.
     */
    private int registrarFallo(Usuario usuario) {
        int maxIntentos = Math.max(1, authProperties.getMaxIntentos());
        usuario.setIntentosFallidos(usuario.getIntentosFallidos() + 1);

        if (usuario.getIntentosFallidos() < maxIntentos) {
            usuarioRepository.save(usuario);
            return maxIntentos - usuario.getIntentosFallidos();
        }

        int nivel = usuario.getNivelBloqueo() <= 0 ? 1
                : Math.min(2, usuario.getNivelBloqueo() + 1);

        long segundos = nivel == 1
                ? authProperties.getBloqueoNivel1Segundos()
                : authProperties.getBloqueoNivel2Segundos();

        usuario.setNivelBloqueo((short) nivel);
        usuario.setBloqueadoHasta(OffsetDateTime.now().plusSeconds(segundos));
        usuario.setIntentosFallidos(0);
        usuarioRepository.save(usuario);

        log.warn("Cuenta {} bloqueada nivel {} por {} s", usuario.getId(), nivel, segundos);

        throw new CuentaBloqueadaException(segundos, usuario.getBloqueadoHasta(), nivel,
                "BLOQUEO_TEMPORAL");
    }

    @Transactional(readOnly = true)
    public UsuarioDto perfil() {
        Long id = SecurityUtils.requerirId();
        Usuario usuario = usuarioRepository.findByEmailConRoles(
                        usuarioRepository.findById(id).orElseThrow().getEmail())
                .orElseThrow(() -> new BusinessException("Usuario no encontrado",
                        HttpStatus.NOT_FOUND));
        return mapper.toDto(usuario);
    }

    @Transactional
    public void cambiarPassword(CambiarPasswordRequest request) {
        Long id = SecurityUtils.requerirId();
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Usuario no encontrado",
                        HttpStatus.NOT_FOUND));

        if (!passwordEncoder.matches(request.passwordActual(), usuario.getPassword())) {
            throw new BusinessException("La contrasena actual no es correcta",
                    HttpStatus.BAD_REQUEST, "PASSWORD_INCORRECTA");
        }

        usuario.setPassword(passwordEncoder.encode(request.passwordNueva()));
        // Invalida los tokens emitidos con la contrasena anterior.
        usuario.setCredencialesVersion(usuario.getCredencialesVersion() + 1);
        usuarioRepository.save(usuario);
    }

    // ------------------------------------------------------------------
    // Administracion de bloqueos
    // ------------------------------------------------------------------

    @Transactional
    public void desbloquear(Long usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new BusinessException("Usuario no encontrado",
                        HttpStatus.NOT_FOUND));
        usuario.setIntentosFallidos(0);
        usuario.setNivelBloqueo((short) 0);
        usuario.setBloqueadoHasta(null);
        usuarioRepository.save(usuario);
        log.info("Usuario {} desbloqueado por {}", usuarioId, SecurityUtils.id());
    }

    public BloqueoCuentaDto estadoBloqueo(Long usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new BusinessException("Usuario no encontrado",
                        HttpStatus.NOT_FOUND));

        boolean bloqueado = usuario.getBloqueadoHasta() != null
                && usuario.getBloqueadoHasta().isAfter(OffsetDateTime.now());

        Long restantes = bloqueado
                ? Math.max(1, Duration.between(OffsetDateTime.now(),
                        usuario.getBloqueadoHasta()).toSeconds())
                : null;

        return new BloqueoCuentaDto(usuario.getId(), usuario.getEmail(), usuario.getNombre(),
                usuario.getIntentosFallidos(), usuario.getNivelBloqueo(), bloqueado,
                usuario.getBloqueadoHasta(), restantes);
    }

    /**
     * Invalida todos los tokens del usuario autenticado.
     *
     * No hay lista negra: el filtro compara el claim {@code ver} con
     * {@code usuarios.credenciales_version}, asi que subir el contador aqui
     * expulsa de golpe cualquier sesion abierta (util tras un robo de token).
     */
    @Transactional
    public void cerrarTodasLasSesiones() {
        Long id = SecurityUtils.requerirId();
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Usuario no encontrado",
                        HttpStatus.NOT_FOUND));

        usuario.setCredencialesVersion(usuario.getCredencialesVersion() + 1);
        usuarioRepository.save(usuario);
        log.info("Sesiones cerradas para el usuario {}", id);
    }

    /** Hash SHA-256 del email para auditoria (nunca en claro). */
    public static String hashEmail(String email) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(
                    digest.digest(email.trim().toLowerCase().getBytes(StandardCharsets.UTF_8)));
        } catch (Exception ex) {
            throw new IllegalStateException("No se pudo hashear el email", ex);
        }
    }
}
