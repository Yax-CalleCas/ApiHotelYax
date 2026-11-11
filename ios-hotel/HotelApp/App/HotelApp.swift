import SwiftUI
import FirebaseCore

/// Punto de entrada de la app del hotel.
@main
struct HotelAppMain: App {

    @UIApplicationDelegateAdaptor(AppDelegate.self) private var appDelegate

    @State private var sesion = SesionStore()
    @State private var catalogo = CatalogoStore()
    @State private var reservas = ReservaStore()
    @State private var operacion = OperacionStore()
    @State private var servicio = ServicioStore()

    init() {
        // Firebase se inicializa una sola vez por proceso.
        if FirebaseApp.app() == nil {
            FirebaseApp.configure()
        }
        Task { await NotificacionService.solicitarPermiso() }
    }

    var body: some Scene {
        WindowGroup {
            RaizView()
                .environment(sesion)
                .environment(catalogo)
                .environment(reservas)
                .environment(operacion)
                .environment(servicio)
                .task { await sesion.restaurarSesion() }
                .tint(Tema.azul)
                .preferredColorScheme(.light)
        }
    }
}

/// Necesario para el flujo de Facebook (abrir el retorno por URL scheme)
/// y para que Crashlytics capture los crashes nativos.
final class AppDelegate: NSObject, UIApplicationDelegate {

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions:
                     [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        true
    }

    func application(_ app: UIApplication, open url: URL,
                     options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        SocialAuthManager.manejarURL(url)
    }
}

struct RaizView: View {

    @Environment(SesionStore.self) private var sesion

    var body: some View {
        Group {
            switch sesion.estado {
            case .desconocido:
                SplashView()

            case .sinSesion:
                LoginView()

            case .autenticado(let usuario):
                if usuario.puedeOperar || usuario.esHousekeeping {
                    TabViewOperacion(usuario: usuario)
                } else {
                    TabViewCliente(usuario: usuario)
                }
            }
        }
    }
}

struct SplashView: View {
    var body: some View {
        ZStack {
            LinearGradient(colors: [Tema.azulOscuro, Tema.azul],
                           startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()

            VStack(spacing: 16) {
                Image(systemName: "building.2.fill")
                    .font(.system(size: 60))
                    .foregroundStyle(.white)

                Text("Hotel PMS")
                    .font(.system(size: 24, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)

                ProgressView().tint(.white).padding(.top, 8)
            }
        }
    }
}

/// Navegación del cliente.
struct TabViewCliente: View {

    let usuario: Usuario

    var body: some View {
        TabView {
            NavigationStack { BuscarView() }
                .tabItem { Label("Reservar", systemImage: "magnifyingglass") }

            NavigationStack { MisReservasView() }
                .tabItem { Label("Mis reservas", systemImage: "calendar") }

            NavigationStack { ServicioHabitacionView() }
                .tabItem { Label("Servicio", systemImage: "bell.badge.fill") }

            NavigationStack { MisSolicitudesView() }
                .tabItem { Label("Mis pedidos", systemImage: "list.bullet.rectangle") }

            NavigationStack { PerfilView(usuario: usuario) }
                .tabItem { Label("Perfil", systemImage: "person.crop.circle") }
        }
    }
}

/// Navegación de recepción / admin / housekeeping.
struct TabViewOperacion: View {

    let usuario: Usuario

    var body: some View {
        TabView {
            NavigationStack { OperacionHomeView(usuario: usuario) }
                .tabItem { Label("Operación", systemImage: "square.grid.2x2") }

            NavigationStack { HabitacionesView() }
                .tabItem { Label("Habitaciones", systemImage: "bed.double") }

            NavigationStack { TareasView() }
                .tabItem { Label("Tareas", systemImage: "sparkles") }

            NavigationStack { SolicitudesRecepcionView() }
                .tabItem { Label("Servicio", systemImage: "bell.badge.fill") }

            NavigationStack { PerfilView(usuario: usuario) }
                .tabItem { Label("Perfil", systemImage: "person.crop.circle") }
        }
    }
}
