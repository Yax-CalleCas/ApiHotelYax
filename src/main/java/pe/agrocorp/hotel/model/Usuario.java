package pe.agrocorp.hotel.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "usuarios")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"password", "roles", "sedes"})
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(nullable = false, length = 255)
    private String password;

    @Column(length = 30)
    private String telefono;

    /** Origen de la cuenta: LOCAL (contrasena) o social (FACEBOOK, APPLE). */
    @Column(nullable = false, length = 20)
    @Builder.Default
    private String proveedor = Proveedor.LOCAL;

    /** Identificador del usuario en el proveedor social. NULL si es LOCAL. */
    @Column(name = "proveedor_id", length = 100)
    private String proveedorId;

    @Column(name = "foto_url", length = 500)
    private String fotoUrl;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;

    @Column(name = "motivo_desactivacion", length = 255)
    private String motivoDesactivacion;

    @Column(name = "intentos_fallidos", nullable = false)
    @Builder.Default
    private int intentosFallidos = 0;

    @Column(name = "nivel_bloqueo", nullable = false)
    @Builder.Default
    private short nivelBloqueo = 0;

    @Column(name = "bloqueado_hasta")
    private OffsetDateTime bloqueadoHasta;

    @Column(name = "ultimo_login")
    private OffsetDateTime ultimoLogin;

    /**
     * Version de credenciales embebida en el JWT ({@code ver}).
     *
     * Al incrementarla (cambio de contrasena, desactivacion, cierre de
     * sesiones) todos los tokens emitidos antes dejan de ser aceptados sin
     * necesidad de mantener una lista negra.
     */
    @Column(name = "credenciales_version", nullable = false)
    @Builder.Default
    private Integer credencialesVersion = 0;

    @Version
    @Column(nullable = false)
    @Builder.Default
    private Long version = 0L;

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private OffsetDateTime creadoEn;

    @UpdateTimestamp
    @Column(name = "actualizado_en")
    private OffsetDateTime actualizadoEn;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "usuario_rol",
            joinColumns = @JoinColumn(name = "usuario_id"),
            inverseJoinColumns = @JoinColumn(name = "rol_id"))
    @Builder.Default
    private Set<Rol> roles = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "usuario_sede",
            joinColumns = @JoinColumn(name = "usuario_id"),
            inverseJoinColumns = @JoinColumn(name = "sede_id"))
    @Builder.Default
    private Set<Sede> sedes = new HashSet<>();

    /** Permite saber si el usuario tiene un permiso concreto. */
    public boolean tienePermiso(String codigo) {
        return roles.stream()
                .flatMap(r -> r.getPermisos().stream())
                .anyMatch(p -> p.getCodigo().equals(codigo));
    }

    public boolean tieneRol(String nombre) {
        return roles.stream().anyMatch(r -> r.getNombre().equalsIgnoreCase(nombre));
    }

    /** La cuenta se creo con contrasena y puede iniciar sesion local. */
    public boolean esLocal() {
        return Proveedor.LOCAL.equals(proveedor);
    }

    public String rolPrincipal() {
        return roles.stream()
                .map(Rol::getNombre)
                .sorted()
                .findFirst()
                .orElse("CLIENTE");
    }
}
