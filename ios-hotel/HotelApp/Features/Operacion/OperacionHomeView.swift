import SwiftUI

/// Home de operación: KPIs, llegadas/salidas del día y pagos por verificar.
struct OperacionHomeView: View {

    let usuario: Usuario

    @Environment(OperacionStore.self) private var operacion
    @Environment(CatalogoStore.self) private var catalogo

    @State private var sedeId: Int?
    @State private var mostrandoWalkIn = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                saludo
                selectorSede

                if operacion.cargando && operacion.dashboard == nil {
                    ProgressView().padding(.top, 40)
                } else if let dashboard = operacion.dashboard {
                    kpis(dashboard)
                    accesos
                    if !operacion.pagosPendientes.isEmpty { listaPagos }
                    if !operacion.llegadas.isEmpty { listaLlegadas }
                    if !operacion.salidas.isEmpty { listaSalidas }
                } else {
                    Aviso(tipo: .peligro, titulo: "Sin datos",
                          mensaje: operacion.error ?? "No se pudo cargar el panel.")
                }

                if let error = operacion.error, operacion.dashboard != nil {
                    Aviso(tipo: .alerta, titulo: "Aviso", mensaje: error)
                }
            }
            .padding(16)
        }
        .background(Tema.fondo.ignoresSafeArea())
        .navigationTitle("Operación")
        .navigationBarTitleDisplayMode(.inline)
        .refreshable { await cargar() }
        .task { await cargar() }
        .sheet(isPresented: $mostrandoWalkIn) {
            if let sede = sedeId ?? usuario.sedePrincipal?.id {
                WalkInView(sedeId: sede)
            }
        }
    }

    // MARK: - Subvistas

    private var saludo: some View {
        VStack(alignment: .leading, spacing: 3) {
            Text("Hola, \(usuario.nombre.split(separator: " ").first.map(String.init) ?? "")")
                .font(.system(size: 25, weight: .bold, design: .rounded))
            Text(usuario.roles.first?.nombre.capitalized ?? "Operación")
                .font(.system(size: 11, weight: .semibold))
                .foregroundStyle(Tema.azul)
        }
    }

    /// Admin y gerente pueden alternar entre sedes; recepción queda en la suya.
    @ViewBuilder
    private var selectorSede: some View {
        if usuario.puedeVerReportes && usuario.sedes.count > 1 {
            Picker("Sede", selection: Binding(
                get: { sedeId ?? usuario.sedePrincipal?.id ?? 0 },
                set: { nuevo in
                    sedeId = nuevo
                    Task { await cargar() }
                }
            )) {
                ForEach(usuario.sedes) { sede in
                    Text(sede.nombre).tag(sede.id)
                }
            }
            .pickerStyle(.menu)
            .frame(maxWidth: .infinity, alignment: .leading)
        } else if let sede = usuario.sedePrincipal {
            Text(sede.nombre)
                .font(.system(size: 12))
                .foregroundStyle(Tema.textoSecundario)
        }
    }

    private func kpis(_ d: Dashboard) -> some View {
        VStack(spacing: 10) {
            HStack(spacing: 10) {
                metrica("Ocupación", "\(Int(d.porcentajeOcupacion))%",
                        "bed.double.fill", Tema.azul)
                metrica("Llegadas", "\(d.llegadasHoy)", "arrow.down.right", Tema.exito)
            }
            HStack(spacing: 10) {
                metrica("Salidas", "\(d.salidasHoy)", "arrow.up.right", Tema.info)
                metrica("Por cobrar", Tema.soles(d.cuentasPorCobrar),
                        "banknote", Tema.alerta)
            }

            Tarjeta {
                HStack {
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Reservas pendientes")
                            .font(.system(size: 11))
                            .foregroundStyle(Tema.textoSecundario)
                        Text("\(d.reservasPendientes)")
                            .font(.system(size: 22, weight: .bold))
                    }
                    Spacer()
                    VStack(alignment: .trailing, spacing: 3) {
                        Text("Tareas de limpieza")
                            .font(.system(size: 11))
                            .foregroundStyle(Tema.textoSecundario)
                        Text("\(d.tareasPendientes)")
                            .font(.system(size: 22, weight: .bold))
                    }
                }
            }

            if d.ingresosMes > 0 {
                Tarjeta {
                    HStack {
                        Image(systemName: "chart.line.uptrend.xyaxis")
                            .foregroundStyle(Tema.exito)
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Ingresos del mes")
                                .font(.system(size: 11))
                                .foregroundStyle(Tema.textoSecundario)
                            Text(Tema.soles(d.ingresosMes))
                                .font(.system(size: 18, weight: .bold))
                                .foregroundStyle(Tema.exito)
                        }
                        Spacer()
                    }
                }
            }
        }
    }

    private var accesos: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Accesos rápidos")
                .font(.system(size: 13, weight: .semibold))

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    if usuario.puedeOperar {
                        Button {
                            mostrandoWalkIn = true
                        } label: {
                            atajo("Nuevo huésped", "person.badge.plus", Tema.exito)
                        }
                        .buttonStyle(.plain)

                        NavigationLink {
                            CheckInQrView()
                        } label: {
                            atajo("Check-in QR", "qrcode.viewfinder", Tema.azulOscuro)
                        }
                        .buttonStyle(.plain)
                    }

                    NavigationLink {
                        SolicitudesRecepcionView()
                    } label: {
                        atajo("Servicio hab.", "bell.badge.fill", Tema.dorado)
                    }
                    .buttonStyle(.plain)

                    NavigationLink {
                        HabitacionesView()
                    } label: {
                        atajo("Habitaciones", "bed.double", Tema.azul)
                    }
                    .buttonStyle(.plain)

                    NavigationLink {
                        TareasView()
                    } label: {
                        atajo("Housekeeping", "sparkles", Tema.info)
                    }
                    .buttonStyle(.plain)

                    if usuario.puedeVerReportes {
                        NavigationLink {
                            ReportesView()
                        } label: {
                            atajo("Reportes", "chart.bar", Tema.exito)
                        }
                        .buttonStyle(.plain)
                    }

                    NavigationLink {
                        NotificacionesView()
                    } label: {
                        atajo("Notificaciones", "bell", Tema.alerta)
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private func atajo(_ titulo: String, _ icono: String, _ color: Color) -> some View {
        VStack(spacing: 6) {
            Image(systemName: icono)
                .font(.system(size: 18))
                .foregroundStyle(color)
            Text(titulo)
                .font(.system(size: 10, weight: .semibold))
                .foregroundStyle(Tema.texto)
        }
        .frame(width: 92, height: 70)
        .background(Tema.superficie)
        .clipShape(RoundedRectangle(cornerRadius: Tema.radioPequeno))
    }

    private var listaPagos: some View {
        Tarjeta {
            VStack(alignment: .leading, spacing: 10) {
                Label("Pagos por verificar (\(operacion.pagosPendientes.count))",
                      systemImage: "creditcard")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(Tema.alerta)

                ForEach(operacion.pagosPendientes) { pago in
                    HStack {
                        VStack(alignment: .leading, spacing: 1) {
                            Text("\(pago.tipo) · \(pago.metodo)")
                                .font(.system(size: 11, weight: .medium))
                            Text(Tema.soles(pago.monto))
                                .font(.system(size: 12, weight: .bold))
                                .foregroundStyle(Tema.azul)
                        }
                        Spacer()
                        NavigationLink {
                            PagosPendientesView()
                        } label: {
                            Text("Verificar")
                                .font(.system(size: 11, weight: .semibold))
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(Tema.azul)
                                .foregroundStyle(.white)
                                .clipShape(Capsule())
                        }
                    }
                }
            }
        }
    }

    private var listaLlegadas: some View {
        Tarjeta {
            VStack(alignment: .leading, spacing: 10) {
                Label("Llegadas de hoy", systemImage: "arrow.down.right")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(Tema.exito)

                ForEach(operacion.llegadas) { r in
                    NavigationLink {
                        DetalleReservaOperacionView(reservaId: r.id)
                    } label: {
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(r.huespedNombre)
                                    .font(.system(size: 12, weight: .medium))
                                Text(r.codigo)
                                    .font(.system(size: 10, design: .monospaced))
                                    .foregroundStyle(Tema.textoSecundario)
                            }
                            Spacer()
                            Text(Tema.soles(r.montoTotal))
                                .font(.system(size: 12, weight: .semibold))
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private var listaSalidas: some View {
        Tarjeta {
            VStack(alignment: .leading, spacing: 10) {
                Label("Salidas de hoy", systemImage: "arrow.up.right")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(Tema.info)

                ForEach(operacion.salidas) { r in
                    NavigationLink {
                        DetalleReservaOperacionView(reservaId: r.id)
                    } label: {
                        HStack {
                            Text(r.huespedNombre)
                                .font(.system(size: 12, weight: .medium))
                            Spacer()
                            Text(r.codigo)
                                .font(.system(size: 10, design: .monospaced))
                                .foregroundStyle(Tema.textoSecundario)
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private func metrica(_ titulo: String, _ valor: String,
                         _ icono: String, _ color: Color) -> some View {
        Tarjeta {
            VStack(alignment: .leading, spacing: 6) {
                Image(systemName: icono)
                    .font(.system(size: 16))
                    .foregroundStyle(color)
                Text(valor)
                    .font(.system(size: 22, weight: .bold, design: .rounded))
                    .lineLimit(1)
                    .minimumScaleFactor(0.7)
                Text(titulo)
                    .font(.system(size: 10))
                    .foregroundStyle(Tema.textoSecundario)
            }
        }
    }

    // MARK: - Carga

    private func cargar() async {
        let sede = sedeId ?? usuario.sedePrincipal?.id

        // Housekeeping no puede listar reservas: su home solo muestra tareas.
        if usuario.esHousekeeping && !usuario.puedeOperar {
            await operacion.cargarDashboard(sedeId: sede)
            return
        }

        await operacion.cargarDashboard(sedeId: sede)

        // Solo recepción/gerencia/admin pueden verificar pagos.
        if usuario.puedeOperar {
            await operacion.cargarPagosPendientes()
        }
    }
}
