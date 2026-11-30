package pe.agrocorp.hotel.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.*;

/**
 * Carga inicial idempotente: roles, permisos, sedes, usuarios demo,
 * inventario y tarifas.
 *
 * Se ejecuta solo si la tabla de roles esta vacia. Si el sistema ya tiene datos,
 * no toca nada.
 *
 * Los usuarios demo solo se crean con app.seed.enabled=true y usan la
 * contrasena de la variable de entorno DEMO_PASSWORD. Nunca se versiona una
 * clave real en este archivo.
 */
@Component
@RequiredArgsConstructor
@Order(1)
@Slf4j
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true", matchIfMissing = true)
public class DataSeeder implements CommandLineRunner {

    private final RolRepository rolRepository;
    private final PermisoRepository permisoRepository;
    private final UsuarioRepository usuarioRepository;
    private final SedeRepository sedeRepository;
    private final PisoRepository pisoRepository;
    private final CategoriaHabitacionRepository categoriaRepository;
    private final HabitacionRepository habitacionRepository;
    private final TemporadaRepository temporadaRepository;
    private final TarifaRepository tarifaRepository;
    private final PoliticaCancelacionRepository politicaRepository;
    private final HuespedRepository huespedRepository;
    private final PasswordEncoder passwordEncoder;

    /** Contraseña de los usuarios demo: solo por entorno, nunca en el código. */
    private static String passwordDemo() {
        String value = System.getenv("DEMO_PASSWORD");
        if (value == null || value.isBlank()) {
            throw new IllegalStateException(
                    "Define DEMO_PASSWORD para sembrar los usuarios demo, o desactiva APP_SEED_ENABLED.");
        }
        return value;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (rolRepository.count() > 0) {
            log.info("Datos iniciales ya presentes; se omite el seed");
            return;
        }

        log.info("Sembrando datos iniciales del sistema hotelero...");

        Map<String, Permiso> permisos = sembrarPermisos();
        Map<String, Rol> roles = sembrarRoles(permisos);
        List<Sede> sedes = sembrarSedes();
        sembrarUsuarios(roles, sedes);
        sembrarInventario(sedes);
        sembrarPoliticas();

        log.info("Seed completado: {} roles, {} permisos, {} sedes, {} habitaciones",
                rolRepository.count(), permisoRepository.count(),
                sedeRepository.count(), habitacionRepository.count());
    }

    // ------------------------------------------------------------------

    private Map<String, Permiso> sembrarPermisos() {
        String[][] definiciones = {
                {"usuario.leer", "USUARIOS", "Ver usuarios"},
                {"usuario.crear", "USUARIOS", "Crear usuarios"},
                {"usuario.editar", "USUARIOS", "Editar usuarios"},
                {"usuario.eliminar", "USUARIOS", "Desactivar usuarios"},
                {"rol.gestionar", "USUARIOS", "Gestionar roles y permisos"},
                {"sede.gestionar", "SEDES", "Gestionar sedes"},

                {"inventario.leer", "INVENTARIO", "Ver inventario"},
                {"inventario.crear", "INVENTARIO", "Crear pisos, categorias y habitaciones"},
                {"inventario.editar", "INVENTARIO", "Editar inventario"},
                {"inventario.eliminar", "INVENTARIO", "Eliminar inventario"},

                {"reserva.leer", "RESERVAS", "Ver reservas de cualquier cliente"},
                {"reserva.crear", "RESERVAS", "Crear reservas"},
                {"reserva.cancelar", "RESERVAS", "Cancelar reservas"},
                {"reserva.checkin", "RESERVAS", "Hacer check-in"},
                {"reserva.checkout", "RESERVAS", "Hacer check-out"},

                {"pago.leer", "PAGOS", "Ver pagos"},
                {"pago.registrar", "PAGOS", "Registrar pagos"},
                {"pago.aprobar", "PAGOS", "Aprobar o rechazar pagos"},
                {"pago.reembolsar", "PAGOS", "Registrar reembolsos"},

                {"housekeeping.leer", "HOUSEKEEPING", "Ver tareas de limpieza"},
                {"housekeeping.actualizar", "HOUSEKEEPING", "Actualizar estado de limpieza"},
                {"housekeeping.verificar", "HOUSEKEEPING", "Verificar limpieza"},

                {"reporte.leer", "REPORTES", "Ver reportes y estadisticas"}
        };

        Map<String, Permiso> resultado = new LinkedHashMap<>();
        for (String[] d : definiciones) {
            Permiso permiso = permisoRepository.findByCodigo(d[0])
                    .orElseGet(() -> permisoRepository.save(Permiso.builder()
                            .codigo(d[0]).modulo(d[1]).descripcion(d[2]).build()));
            resultado.put(permiso.getCodigo(), permiso);
        }
        return resultado;
    }

    private Map<String, Rol> sembrarRoles(Map<String, Permiso> permisos) {
        Map<String, Rol> roles = new LinkedHashMap<>();

        roles.put("ADMIN", crearRol("ADMIN", "Acceso total al sistema", true,
                new ArrayList<>(permisos.keySet())));

        roles.put("GERENTE", crearRol("GERENTE", "Reportes, tarifas y supervision", false,
                List.of("inventario.leer", "inventario.editar", "reserva.leer",
                        "pago.leer", "reporte.leer", "housekeeping.leer",
                        "housekeeping.verificar", "usuario.leer")));

        roles.put("RECEPCIONISTA", crearRol("RECEPCIONISTA",
                "Operacion diaria: reservas, check-in/out y cobros", false,
                List.of("inventario.leer", "reserva.leer", "reserva.crear",
                        "reserva.cancelar", "reserva.checkin", "reserva.checkout",
                        "pago.leer", "pago.registrar", "pago.aprobar",
                        "housekeeping.leer", "usuario.leer")));

        roles.put("HOUSEKEEPING", crearRol("HOUSEKEEPING",
                "Limpieza y estado de habitaciones", false,
                List.of("inventario.leer", "housekeeping.leer",
                        "housekeeping.actualizar")));

        roles.put("CLIENTE", crearRol("CLIENTE",
                "Reservas propias y consulta de oferta", false,
                List.of()));

        return roles;
    }

    private Rol crearRol(String nombre, String descripcion, boolean sistema,
                         List<String> codigosPermisos) {
        Set<Permiso> permisos = new HashSet<>();
        for (String codigo : codigosPermisos) {
            permisoRepository.findByCodigo(codigo).ifPresent(permisos::add);
        }

        return rolRepository.findByNombreIgnoreCase(nombre)
                .orElseGet(() -> rolRepository.save(Rol.builder()
                        .nombre(nombre)
                        .descripcion(descripcion)
                        .esSistema(sistema)
                        .activo(true)
                        .permisos(permisos)
                        .build()));
    }

    private List<Sede> sembrarSedes() {
        List<Sede> sedes = new ArrayList<>();

        sedes.add(sedeRepository.findByCodigoIgnoreCase("PIU").orElseGet(() ->
                sedeRepository.save(Sede.builder()
                        .nombre("Hotel Piura Centro")
                        .codigo("PIU")
                        .direccion("Av. Grau 245")
                        .ciudad("Piura")
                        .pais("Peru")
                        .telefono("073-301234")
                        .email("piura@hotel.com")
                        .imagenUrl("/img/sedes/piura.jpg")
                        .horaCheckIn(LocalTime.of(15, 0))
                        .horaCheckOut(LocalTime.of(12, 0))
                        .build())));

        sedes.add(sedeRepository.findByCodigoIgnoreCase("TRU").orElseGet(() ->
                sedeRepository.save(Sede.builder()
                        .nombre("Hotel Trujillo Plaza")
                        .codigo("TRU")
                        .direccion("Jr. Pizarro 480")
                        .ciudad("Trujillo")
                        .pais("Peru")
                        .telefono("044-201234")
                        .email("trujillo@hotel.com")
                        .imagenUrl("/img/sedes/trujillo.jpg")
                        .horaCheckIn(LocalTime.of(14, 0))
                        .horaCheckOut(LocalTime.of(12, 0))
                        .build())));

        sedes.add(sedeRepository.findByCodigoIgnoreCase("LIM").orElseGet(() ->
                sedeRepository.save(Sede.builder()
                        .nombre("Hotel Lima Miraflores")
                        .codigo("LIM")
                        .direccion("Av. Larco 1150")
                        .ciudad("Lima")
                        .pais("Peru")
                        .telefono("01-4456789")
                        .email("lima@hotel.com")
                        .imagenUrl("/img/sedes/lima.jpg")
                        .horaCheckIn(LocalTime.of(15, 0))
                        .horaCheckOut(LocalTime.of(11, 0))
                        .build())));

        return sedes;
    }

    private void sembrarUsuarios(Map<String, Rol> roles, List<Sede> sedes) {
        crearUsuario("Administrador General", "admin@hotel.com", "999000001",
                List.of(roles.get("ADMIN")), sedes, "%s");
        crearUsuario("Gerente de Operaciones", "gerente@hotel.com", "999000002",
                List.of(roles.get("GERENTE")), sedes, null);
        crearUsuario("Recepcionista Turno Manana", "recepcion@hotel.com", "999000003",
                List.of(roles.get("RECEPCIONISTA")), List.of(sedes.get(0)), null);
        crearUsuario("Recepcionista Turno Tarde", "recepcion2@hotel.com", "999000004",
                List.of(roles.get("RECEPCIONISTA")), List.of(sedes.get(0)), null);
        crearUsuario("Personal de Limpieza", "limpieza@hotel.com", "999000005",
                List.of(roles.get("HOUSEKEEPING")), List.of(sedes.get(0)), null);
        crearUsuario("Cliente Demo", "cliente@hotel.com", "999000006",
                List.of(roles.get("CLIENTE")), List.of(sedes.get(0)), null);
    }

    private void crearUsuario(String nombre, String email, String telefono,
                              List<Rol> roles, List<Sede> sedes, String sufijo) {
        if (usuarioRepository.existsByEmailIgnoreCase(email)) {
            return;
        }

        Usuario usuario = usuarioRepository.save(Usuario.builder()
                .nombre(nombre)
                .email(email)
                .password(passwordEncoder.encode(passwordDemo()))
                .telefono(telefono)
                .activo(true)
                .roles(new HashSet<>(roles))
                .sedes(new HashSet<>(sedes))
                .build());

        log.info("Usuario demo creado: {} ({})", email,
                roles.stream().map(Rol::getNombre).toList());

        // El cliente necesita ficha de huesped para reservar.
        if (roles.stream().anyMatch(r -> "CLIENTE".equals(r.getNombre()))) {
            huespedRepository.save(Huesped.builder()
                    .usuario(usuario)
                    .tipoDocumento("DNI")
                    .numeroDocumento("70000001")
                    .nombres("Cliente")
                    .apellidos("Demo")
                    .email(email)
                    .telefono(telefono)
                    .build());
        }
    }

    private void sembrarInventario(List<Sede> sedes) {
        // Solo en la sede principal para no inflar los datos de prueba.
        Sede piura = sedes.get(0);

        Piso piso1 = pisoRepository.findBySedeIdOrderByNumeroAsc(piura.getId()).stream()
                .filter(p -> p.getNumero() == 1).findFirst()
                .orElseGet(() -> pisoRepository.save(Piso.builder()
                        .sede(piura).numero(1).nombre("Primer piso").build()));

        Piso piso2 = pisoRepository.findBySedeIdOrderByNumeroAsc(piura.getId()).stream()
                .filter(p -> p.getNumero() == 2).findFirst()
                .orElseGet(() -> pisoRepository.save(Piso.builder()
                        .sede(piura).numero(2).nombre("Segundo piso").build()));

        CategoriaHabitacion simple = crearCategoria(piura, "Simple", 1, 0, 1,
                new BigDecimal("18.00"), "Habitacion individual con bano privado",
                "/img/habitaciones/simple.jpg");
        CategoriaHabitacion matrimonial = crearCategoria(piura, "Matrimonial", 2, 1, 1,
                new BigDecimal("24.00"), "Cama de dos plazas, ideal para parejas",
                "/img/habitaciones/matrimonial.jpg");
        CategoriaHabitacion suite = crearCategoria(piura, "Suite", 2, 2, 2,
                new BigDecimal("38.00"), "Suite con sala de estar y vista",
                "/img/habitaciones/suite.jpg");

        crearHabitacion(piura, piso1, simple, "101");
        crearHabitacion(piura, piso1, simple, "102");
        crearHabitacion(piura, piso1, matrimonial, "103");
        crearHabitacion(piura, piso1, matrimonial, "104");
        crearHabitacion(piura, piso2, matrimonial, "201");
        crearHabitacion(piura, piso2, matrimonial, "202");
        crearHabitacion(piura, piso2, suite, "203");
        crearHabitacion(piura, piso2, suite, "204");

        // Temporadas: alta en verano, baja el resto del ano.
        int anio = LocalDate.now().getYear();

        Temporada baja = crearTemporada(piura, "Temporada baja",
                LocalDate.of(anio, 1, 1), LocalDate.of(anio, 5, 31), 0);
        Temporada alta = crearTemporada(piura, "Temporada alta",
                LocalDate.of(anio, 6, 1), LocalDate.of(anio, 12, 31), 1);

        crearTarifa(simple, baja, new BigDecimal("120.00"));
        crearTarifa(simple, alta, new BigDecimal("160.00"));
        crearTarifa(matrimonial, baja, new BigDecimal("180.00"));
        crearTarifa(matrimonial, alta, new BigDecimal("240.00"));
        crearTarifa(suite, baja, new BigDecimal("320.00"));
        crearTarifa(suite, alta, new BigDecimal("420.00"));
    }

    private CategoriaHabitacion crearCategoria(Sede sede, String nombre, int adultos,
                                               int ninos, int camas, BigDecimal metros,
                                               String descripcion, String imagenUrl) {
        return categoriaRepository.findBySedeIdOrderByNombreAsc(sede.getId()).stream()
                .filter(c -> c.getNombre().equalsIgnoreCase(nombre))
                .findFirst()
                .orElseGet(() -> categoriaRepository.save(CategoriaHabitacion.builder()
                        .sede(sede).nombre(nombre).descripcion(descripcion)
                        .capacidadAdultos(adultos).capacidadNinos(ninos).camas(camas)
                        .metrosCuadrados(metros).imagenUrl(imagenUrl).build()));
    }

    private void crearHabitacion(Sede sede, Piso piso, CategoriaHabitacion categoria,
                                 String numero) {
        if (habitacionRepository.existsBySedeIdAndNumeroIgnoreCase(sede.getId(), numero)) {
            return;
        }
        habitacionRepository.save(Habitacion.builder()
                .sede(sede).piso(piso).categoria(categoria).numero(numero)
                .estado(EstadoHabitacion.DISPONIBLE).build());
    }

    private Temporada crearTemporada(Sede sede, String nombre, LocalDate inicio,
                                     LocalDate fin, int prioridad) {
        return temporadaRepository.findBySedeIdOrderByPrioridadDescFechaInicioAsc(sede.getId())
                .stream().filter(t -> t.getNombre().equalsIgnoreCase(nombre)).findFirst()
                .orElseGet(() -> temporadaRepository.save(Temporada.builder()
                        .sede(sede).nombre(nombre).fechaInicio(inicio).fechaFin(fin)
                        .prioridad(prioridad).build()));
    }

    private void crearTarifa(CategoriaHabitacion categoria, Temporada temporada,
                             BigDecimal precio) {
        tarifaRepository.findByCategoriaIdAndTemporadaId(categoria.getId(), temporada.getId())
                .orElseGet(() -> tarifaRepository.save(Tarifa.builder()
                        .categoria(categoria).temporada(temporada)
                        .precioNoche(precio).minimoNoches(1).build()));
    }

    private void sembrarPoliticas() {
        if (politicaRepository.count() > 0) {
            return;
        }

        politicaRepository.save(PoliticaCancelacion.builder()
                .nombre("Flexible")
                .descripcion("Reembolso total hasta 48 h antes; 50 % hasta 24 h; "
                        + "sin reembolso despues.")
                .horasLimiteReembolsoTotal(48)
                .horasLimiteReembolsoParcial(24)
                .porcentajeParcial(50)
                .cargoNoShow(100)
                .build());
    }
}
