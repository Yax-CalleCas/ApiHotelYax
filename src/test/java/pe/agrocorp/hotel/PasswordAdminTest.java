package pe.agrocorp.hotel;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import pe.agrocorp.hotel.dto.AuthDtos.*;
import pe.agrocorp.hotel.exception.BusinessException;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;
import pe.agrocorp.hotel.security.UsuarioPrincipal;
import pe.agrocorp.hotel.service.UsuarioAdminService;

import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Restablecimiento de contraseña desde el panel de administración.
 *
 * Cubre las reglas que protegen la cuenta: longitud, contraseña de demo,
 * repetición de la actual y liberación del bloqueo.
 */
class PasswordAdminTest extends AbstractIntegrationTest {

    @Autowired private UsuarioAdminService adminService;
    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private RolRepository rolRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    private static final java.util.concurrent.atomic.AtomicLong SEQ =
            new java.util.concurrent.atomic.AtomicLong();

    private Usuario crearUsuario(String passwordInicial) {
        String s = System.nanoTime() + "" + SEQ.incrementAndGet();
        Rol rol = rolRepository.findByNombreIgnoreCase("RECEPCIONISTA").orElseThrow();

        return usuarioRepository.save(Usuario.builder()
                .nombre("Usuario Prueba " + s)
                .email("pw-" + s + "@test.com")
                .password(passwordEncoder.encode(passwordInicial))
                .activo(true)
                .roles(Set.of(rol))
                .build());
    }

    private void autenticarAdmin() {
        Rol rol = rolRepository.findByNombreIgnoreCase("ADMIN").orElseThrow();
        String s = System.nanoTime() + "" + SEQ.incrementAndGet();

        Usuario admin = usuarioRepository.save(Usuario.builder()
                .nombre("Admin Prueba " + s)
                .email("adm-" + s + "@test.com")
                .password(passwordEncoder.encode("Segura2026"))
                .activo(true)
                .roles(Set.of(rol))
                .build());

        UsuarioPrincipal principal = new UsuarioPrincipal(admin);
        var auth = new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                principal, null, principal.getAuthorities());
        org.springframework.security.core.context.SecurityContextHolder
                .getContext().setAuthentication(auth);
    }

    @Test
    @DisplayName("Cambia la contraseña y la nueva funciona")
    void cambiaPassword() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        adminService.resetearPassword(usuario.getId(), "NuevaClave2026");

        Usuario recargado = usuarioRepository.findById(usuario.getId()).orElseThrow();
        assertThat(passwordEncoder.matches("NuevaClave2026", recargado.getPassword())).isTrue();
        assertThat(passwordEncoder.matches("ViejaClave2026", recargado.getPassword())).isFalse();
    }

    @Test
    @DisplayName("Rechaza contraseñas de menos de 8 caracteres")
    void rechazaCorta() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        assertThatThrownBy(() -> adminService.resetearPassword(usuario.getId(), "corta"))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("PASSWORD_CORTA");
    }

    @Test
    @DisplayName("Rechaza más de 72 caracteres (límite de bcrypt)")
    void rechazaLarga() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        String larga = "a".repeat(73);

        assertThatThrownBy(() -> adminService.resetearPassword(usuario.getId(), larga))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("PASSWORD_LARGA");
    }

    @Test
    @DisplayName("Rechaza la contraseña de demostración")
    void rechazaDemo() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        assertThatThrownBy(() -> adminService.resetearPassword(usuario.getId(), "Hotel2026"))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("PASSWORD_INSEGURA");
    }

    @Test
    @DisplayName("Rechaza repetir la contraseña actual")
    void rechazaIgualALaActual() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        assertThatThrownBy(() -> adminService.resetearPassword(usuario.getId(), "ViejaClave2026"))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("PASSWORD_SIN_CAMBIOS");
    }

    @Test
    @DisplayName("Rechaza una contraseña vacía")
    void rechazaVacia() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        assertThatThrownBy(() -> adminService.resetearPassword(usuario.getId(), "   "))
                .isInstanceOf(BusinessException.class)
                .extracting("motivo").isEqualTo("PASSWORD_REQUERIDA");
    }

    @Test
    @DisplayName("Al cambiar la contraseña se libera el bloqueo por intentos")
    void liberaBloqueo() {
        autenticarAdmin();
        Usuario usuario = crearUsuario("ViejaClave2026");

        // Se simula una cuenta bloqueada por intentos fallidos.
        usuario.setIntentosFallidos(5);
        usuario.setNivelBloqueo((short) 2);
        usuario.setBloqueadoHasta(java.time.OffsetDateTime.now().plusMinutes(10));
        usuarioRepository.save(usuario);

        adminService.resetearPassword(usuario.getId(), "NuevaClave2026");

        Usuario recargado = usuarioRepository.findById(usuario.getId()).orElseThrow();
        assertThat(recargado.getIntentosFallidos()).isZero();
        assertThat(recargado.getBloqueadoHasta()).isNull();
        assertThat(recargado.getNivelBloqueo()).isZero();
    }

    @org.junit.jupiter.api.AfterEach
    void limpiar() {
        org.springframework.security.core.context.SecurityContextHolder.clearContext();
    }
}
