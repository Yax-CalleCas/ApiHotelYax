package pe.agrocorp.hotel.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import pe.agrocorp.hotel.model.*;
import pe.agrocorp.hotel.repository.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Completa el catalogo comercial de cada sede: pisos, categorias con foto,
 * habitaciones, temporadas y tarifas.
 *
 * A diferencia de {@link DataSeeder}, este componente se ejecuta siempre y es
 * idempotente: solo crea lo que falta. Asi las sedes que se agreguen despues
 * (o las que quedaron sin inventario) aparecen con oferta real en la web.
 */
@Component
@RequiredArgsConstructor
@Order(2)
@Slf4j
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true", matchIfMissing = true)
public class CatalogoSedesSeeder implements CommandLineRunner {

    private final SedeRepository sedeRepository;
    private final PisoRepository pisoRepository;
    private final CategoriaHabitacionRepository categoriaRepository;
    private final HabitacionRepository habitacionRepository;
    private final TemporadaRepository temporadaRepository;
    private final TarifaRepository tarifaRepository;

    /** Definicion de una categoria base del catalogo. */
    private record TipoHabitacion(
            String nombre,
            String descripcion,
            int adultos,
            int ninos,
            int camas,
            String metros,
            String imagen,
            BigDecimal precioBaja,
            BigDecimal precioAlta) {
    }

    private static final List<TipoHabitacion> CATALOGO = List.of(
            new TipoHabitacion("Simple", "Habitacion individual con bano privado y escritorio",
                    1, 0, 1, "18.00", "/img/habitaciones/simple.jpg",
                    new BigDecimal("120.00"), new BigDecimal("160.00")),
            new TipoHabitacion("Matrimonial", "Cama de dos plazas, ideal para parejas",
                    2, 1, 1, "24.00", "/img/habitaciones/matrimonial.jpg",
                    new BigDecimal("180.00"), new BigDecimal("240.00")),
            new TipoHabitacion("Suite", "Suite con sala de estar, vista y desayuno incluido",
                    2, 2, 2, "38.00", "/img/habitaciones/suite.jpg",
                    new BigDecimal("320.00"), new BigDecimal("420.00")));

    /** Factor de precio por ciudad: Lima es la plaza mas cara. */
    private static BigDecimal factor(String ciudad) {
        String c = ciudad == null ? "" : ciudad.toLowerCase();
        if (c.contains("lima")) return new BigDecimal("1.40");
        if (c.contains("trujillo")) return new BigDecimal("1.10");
        return BigDecimal.ONE;
    }

    @Override
    @Transactional
    public void run(String... args) {
        List<Sede> sedes = sedeRepository.findByActivoTrueOrderByNombreAsc();
        if (sedes.isEmpty()) {
            return;
        }

        int creadas = 0;
        for (Sede sede : sedes) {
            if (sembrarSede(sede)) {
                creadas++;
            }
        }

        if (creadas > 0) {
            log.info("Catalogo completado en {} sede(s)", creadas);
        }
    }

    /** Devuelve true si creo algo nuevo en la sede. */
    private boolean sembrarSede(Sede sede) {
        List<CategoriaHabitacion> existentes =
                categoriaRepository.findBySedeIdOrderByNombreAsc(sede.getId());

        boolean huboCambios = false;

        Piso piso1 = piso(sede, 1, "Primer piso");
        Piso piso2 = piso(sede, 2, "Segundo piso");

        LocalDate hoy = LocalDate.now();
        int anio = hoy.getYear();

        Temporada baja = temporada(sede, "Temporada baja",
                LocalDate.of(anio, 1, 1), LocalDate.of(anio, 5, 31), 0);
        Temporada alta = temporada(sede, "Temporada alta",
                LocalDate.of(anio, 6, 1), LocalDate.of(anio, 12, 31), 1);

        BigDecimal factor = factor(sede.getCiudad());
        String[] numeros = {"101", "102", "103", "104", "201", "202", "203", "204"};
        int indice = 0;

        for (TipoHabitacion tipo : CATALOGO) {
            CategoriaHabitacion categoria = existentes.stream()
                    .filter(c -> c.getNombre().equalsIgnoreCase(tipo.nombre()))
                    .findFirst()
                    .orElse(null);

            if (categoria == null) {
                categoria = categoriaRepository.save(CategoriaHabitacion.builder()
                        .sede(sede)
                        .nombre(tipo.nombre())
                        .descripcion(tipo.descripcion())
                        .capacidadAdultos(tipo.adultos())
                        .capacidadNinos(tipo.ninos())
                        .camas(tipo.camas())
                        .metrosCuadrados(new BigDecimal(tipo.metros()))
                        .imagenUrl(tipo.imagen())
                        .activo(true)
                        .build());
                huboCambios = true;
            } else if (categoria.getImagenUrl() == null) {
                categoria.setImagenUrl(tipo.imagen());
                categoriaRepository.save(categoria);
                huboCambios = true;
            }

            // Dos habitaciones por categoria, repartidas entre los dos pisos.
            for (int i = 0; i < 2; i++) {
                String numero = numeros[indice++];
                Piso piso = i == 0 ? piso1 : piso2;
                if (crearHabitacion(sede, piso, categoria, numero)) {
                    huboCambios = true;
                }
            }

            crearTarifa(categoria, baja, tipo.precioBaja().multiply(factor));
            crearTarifa(categoria, alta, tipo.precioAlta().multiply(factor));
        }

        return huboCambios;
    }

    private Piso piso(Sede sede, int numero, String nombre) {
        return pisoRepository.findBySedeIdOrderByNumeroAsc(sede.getId()).stream()
                .filter(p -> p.getNumero() == numero)
                .findFirst()
                .orElseGet(() -> pisoRepository.save(Piso.builder()
                        .sede(sede).numero(numero).nombre(nombre).build()));
    }

    private Temporada temporada(Sede sede, String nombre, LocalDate inicio,
                                LocalDate fin, int prioridad) {
        return temporadaRepository.findBySedeIdOrderByPrioridadDescFechaInicioAsc(sede.getId())
                .stream()
                .filter(t -> t.getNombre().equalsIgnoreCase(nombre))
                .findFirst()
                .orElseGet(() -> temporadaRepository.save(Temporada.builder()
                        .sede(sede).nombre(nombre).fechaInicio(inicio).fechaFin(fin)
                        .prioridad(prioridad).build()));
    }

    private boolean crearHabitacion(Sede sede, Piso piso, CategoriaHabitacion categoria,
                                    String numero) {
        if (habitacionRepository.existsBySedeIdAndNumeroIgnoreCase(sede.getId(), numero)) {
            return false;
        }

        habitacionRepository.save(Habitacion.builder()
                .sede(sede).piso(piso).categoria(categoria).numero(numero)
                .estado(EstadoHabitacion.DISPONIBLE).build());
        return true;
    }

    private void crearTarifa(CategoriaHabitacion categoria, Temporada temporada,
                             BigDecimal precio) {
        tarifaRepository.findByCategoriaIdAndTemporadaId(categoria.getId(), temporada.getId())
                .orElseGet(() -> tarifaRepository.save(Tarifa.builder()
                        .categoria(categoria).temporada(temporada)
                        .precioNoche(precio.setScale(2, java.math.RoundingMode.HALF_UP))
                        .minimoNoches(1).build()));
    }
}
