package pe.agrocorp.hotel.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.dto.AuthDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.mapper.DtoMapper;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.SecurityUtils;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** CRUD de usuarios, roles y sedes (panel ADMIN). */
@Service
@RequiredArgsConstructor
@lombok.extern.slf4j.Slf4j
public class UsuarioAdminService {

    /**
     * Contraseñas que el panel rechaza por inseguras. No es una credencial: es
     * una lista de bloqueo de valores triviales conocidos (los que usaban las
     * demos antiguas y los más comunes).
     */
    private static final Set<String> PASSWORDS_PROHIBIDAS = Set.of(
            "Hotel2026", "Admin1234", "Password1", "12345678", "admin123");

    private final UsuarioRepository usuarioRepository;
    private final RolRepository rolRepository;
    private final PermisoRepository permisoRepository;
    private final SedeRepository sedeRepository;
    private final PasswordEncoder passwordEncoder;
    private final DtoMapper mapper;

    // ------------------------------------------------------------------
    // Usuarios
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<UsuarioDto> listar() {
        return usuarioRepository.findAllByOrderByNombreAsc().stream()
                .map(mapper::toDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public UsuarioDto obtener(Long id) {
        return mapper.toDto(buscar(id));
    }

    @Transactional
    public UsuarioDto crear(CrearUsuarioRequest request) {
        String email = request.email().trim().toLowerCase();

        if (usuarioRepository.existsByEmailIgnoreCase(email)) {
            throw new BusinessException("Ya existe un usuario con ese correo",
                    HttpStatus.CONFLICT, "EMAIL_DUPLICADO");
        }

        Set<Rol> roles = resolverRoles(request.roles());
        Set<Sede> sedes = resolverSedes(request.sedes());

        Usuario usuario = Usuario.builder()
                .nombre(request.nombre().trim())
                .email(email)
                .password(passwordEncoder.encode(request.password()))
                .telefono(request.telefono())
                .activo(true)
                .roles(roles)
                .sedes(sedes)
                .build();

        return mapper.toDto(usuarioRepository.save(usuario));
    }

    @Transactional
    public UsuarioDto actualizar(Long id, ActualizarUsuarioRequest request) {
        Usuario usuario = buscar(id);

        usuario.setNombre(request.nombre().trim());
        usuario.setTelefono(request.telefono());
        usuario.setFotoUrl(request.fotoUrl());

        if (request.roles() != null && !request.roles().isEmpty()) {
            usuario.setRoles(resolverRoles(request.roles()));
        }
        if (request.sedes() != null) {
            usuario.setSedes(resolverSedes(request.sedes()));
        }

        return mapper.toDto(usuarioRepository.save(usuario));
    }

    /**
     * Desactiva o reactiva la cuenta. Nunca se elimina: el historial de
     * reservas y pagos apunta a este usuario.
     */
    @Transactional
    public UsuarioDto cambiarEstado(Long id, CambiarEstadoUsuarioRequest request) {
        Usuario usuario = buscar(id);

        if (!request.activo() && request.motivo() != null && request.motivo().isBlank()) {
            throw new BusinessException("Debes indicar el motivo de la desactivacion",
                    HttpStatus.BAD_REQUEST, "MOTIVO_REQUERIDO");
        }

        usuario.setActivo(request.activo());
        usuario.setMotivoDesactivacion(request.activo() ? null : request.motivo());

        if (!request.activo()) {
            // Cierra sesiones activas y desbloquea.
            usuario.setBloqueadoHasta(null);
            usuario.setIntentosFallidos(0);
            usuario.setNivelBloqueo((short) 0);
            // Sube la version para que, si la cuenta se reactiva, el token
            // emitido antes de la desactivacion no vuelva a servir.
            usuario.setCredencialesVersion(usuario.getCredencialesVersion() + 1);
        }

        return mapper.toDto(usuarioRepository.save(usuario));
    }

    /**
     * Restablece la contraseña de un usuario (solo ADMIN).
     *
     * Reglas:
     *  - mínimo 8 y máximo 72 (límite de bcrypt: más allá se trunca en silencio);
     *  - no puede ser la contraseña de demostración del seed;
     *  - no puede repetir la actual (se comprueba contra el hash).
     */
    @Transactional
    public UsuarioDto resetearPassword(Long id, String passwordNueva) {
        if (passwordNueva == null || passwordNueva.isBlank()) {
            throw new BusinessException("La contrasena es obligatoria",
                    HttpStatus.BAD_REQUEST, "PASSWORD_REQUERIDA");
        }

        String limpia = passwordNueva.trim();

        if (limpia.length() < 8) {
            throw new BusinessException("La contrasena debe tener al menos 8 caracteres",
                    HttpStatus.BAD_REQUEST, "PASSWORD_CORTA");
        }

        // bcrypt solo usa los primeros 72 bytes: aceptar más daría una falsa
        // sensación de seguridad y además rompería el login por truncamiento.
        if (limpia.length() > 72) {
            throw new BusinessException("La contrasena no puede superar los 72 caracteres",
                    HttpStatus.BAD_REQUEST, "PASSWORD_LARGA");
        }

        if (PASSWORDS_PROHIBIDAS.contains(limpia)) {
            throw new BusinessException(
                    "Esa contrasena es demasiado comun: elige una distinta",
                    HttpStatus.BAD_REQUEST, "PASSWORD_INSEGURA");
        }

        Usuario usuario = buscar(id);

        if (passwordEncoder.matches(limpia, usuario.getPassword())) {
            throw new BusinessException(
                    "La nueva contrasena debe ser distinta de la actual",
                    HttpStatus.BAD_REQUEST, "PASSWORD_SIN_CAMBIOS");
        }

        usuario.setPassword(passwordEncoder.encode(limpia));

        // Un reseteo por administrador debe expulsar sesiones abiertas.
        usuario.setCredencialesVersion(usuario.getCredencialesVersion() + 1);

        // Al cambiar la contraseña se libera cualquier bloqueo por intentos:
        // el usuario no debería quedar castigado con una clave nueva.
        usuario.setIntentosFallidos(0);
        usuario.setNivelBloqueo((short) 0);
        usuario.setBloqueadoHasta(null);

        log.info("Contrasena restablecida para el usuario {} por {}", id, SecurityUtils.id());

        return mapper.toDto(usuarioRepository.save(usuario));
    }

    // ------------------------------------------------------------------
    // Roles y permisos
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<RolDto> listarRoles() {
        return rolRepository.findByActivoTrueOrderByNombreAsc().stream()
                .map(mapper::toDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<String> listarPermisos() {
        return permisoRepository.findAllByOrderByModuloAscCodigoAsc().stream()
                .map(Permiso::getCodigo)
                .toList();
    }

    @Transactional
    public RolDto crearRol(CrearRolRequest request) {
        if (rolRepository.existsByNombreIgnoreCase(request.nombre())) {
            throw new BusinessException("Ya existe un rol con ese nombre",
                    HttpStatus.CONFLICT, "ROL_DUPLICADO");
        }

        Set<Permiso> permisos = new HashSet<>(
                permisoRepository.findByCodigoIn(
                        request.permisos() == null ? List.of() : request.permisos()));

        Rol rol = Rol.builder()
                .nombre(request.nombre().trim().toUpperCase())
                .descripcion(request.descripcion())
                .esSistema(false)
                .activo(true)
                .permisos(permisos)
                .build();

        return mapper.toDto(rolRepository.save(rol));
    }

    @Transactional
    public RolDto actualizarRol(Long id, CrearRolRequest request) {
        Rol rol = rolRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Rol no encontrado",
                        HttpStatus.NOT_FOUND));

        if (Boolean.TRUE.equals(rol.getEsSistema())
                && !rol.getNombre().equalsIgnoreCase(request.nombre())) {
            throw new BusinessException("No se puede renombrar un rol de sistema",
                    HttpStatus.CONFLICT, "ROL_SISTEMA");
        }

        rol.setDescripcion(request.descripcion());
        if (request.permisos() != null) {
            rol.setPermisos(new HashSet<>(permisoRepository.findByCodigoIn(request.permisos())));
        }

        return mapper.toDto(rolRepository.save(rol));
    }

    @Transactional
    public void eliminarRol(Long id) {
        Rol rol = rolRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Rol no encontrado",
                        HttpStatus.NOT_FOUND));

        if (Boolean.TRUE.equals(rol.getEsSistema())) {
            throw new BusinessException("No se puede eliminar un rol de sistema",
                    HttpStatus.CONFLICT, "ROL_SISTEMA");
        }

        rol.setActivo(false);
        rolRepository.save(rol);
    }

    // ------------------------------------------------------------------
    // Sedes
    // ------------------------------------------------------------------

    @Transactional(readOnly = true)
    public List<SedeDto> listarSedes() {
        return sedeRepository.findByActivoTrueOrderByNombreAsc().stream()
                .map(mapper::toDto)
                .toList();
    }

    @Transactional
    public SedeDto crearSede(CrearSedeRequest request) {
        if (sedeRepository.existsByCodigoIgnoreCase(request.codigo())) {
            throw new BusinessException("Ya existe una sede con ese codigo",
                    HttpStatus.CONFLICT, "SEDE_DUPLICADA");
        }

        Sede sede = Sede.builder()
                .nombre(request.nombre().trim())
                .codigo(request.codigo().trim().toUpperCase())
                .direccion(request.direccion())
                .ciudad(request.ciudad())
                .telefono(request.telefono())
                .email(request.email())
                .horaCheckIn(request.horaCheckIn() != null
                        ? request.horaCheckIn() : java.time.LocalTime.of(15, 0))
                .horaCheckOut(request.horaCheckOut() != null
                        ? request.horaCheckOut() : java.time.LocalTime.of(12, 0))
                .imagenUrl(request.imagenUrl())
                .activo(true)
                .build();

        return mapper.toDto(sedeRepository.save(sede));
    }

    @Transactional
    public SedeDto actualizarSede(Long id, CrearSedeRequest request) {
        Sede sede = sedeRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Sede no encontrada",
                        HttpStatus.NOT_FOUND));

        sede.setNombre(request.nombre().trim());
        sede.setDireccion(request.direccion());
        sede.setCiudad(request.ciudad());
        sede.setTelefono(request.telefono());
        sede.setEmail(request.email());
        sede.setImagenUrl(request.imagenUrl());

        if (request.horaCheckIn() != null) sede.setHoraCheckIn(request.horaCheckIn());
        if (request.horaCheckOut() != null) sede.setHoraCheckOut(request.horaCheckOut());

        return mapper.toDto(sedeRepository.save(sede));
    }

    @Transactional
    public void desactivarSede(Long id) {
        Sede sede = sedeRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Sede no encontrada",
                        HttpStatus.NOT_FOUND));
        sede.setActivo(false);
        sedeRepository.save(sede);
    }

    // ------------------------------------------------------------------

    private Usuario buscar(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Usuario no encontrado",
                        HttpStatus.NOT_FOUND));
    }

    private Set<Rol> resolverRoles(Set<String> nombres) {
        if (nombres == null || nombres.isEmpty()) {
            throw new BusinessException("Debes asignar al menos un rol",
                    HttpStatus.BAD_REQUEST, "ROL_REQUERIDO");
        }

        Set<Rol> roles = new HashSet<>();
        for (String nombre : nombres) {
            Rol rol = rolRepository.findByNombreIgnoreCase(nombre.trim())
                    .orElseThrow(() -> new BusinessException("Rol inexistente: " + nombre,
                            HttpStatus.BAD_REQUEST, "ROL_INEXISTENTE"));
            roles.add(rol);
        }
        return roles;
    }

    private Set<Sede> resolverSedes(Set<Long> ids) {
        if (ids == null || ids.isEmpty()) {
            return new HashSet<>();
        }
        return new HashSet<>(sedeRepository.findAllById(ids));
    }
}
