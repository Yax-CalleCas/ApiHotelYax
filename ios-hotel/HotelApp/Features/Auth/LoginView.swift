import UIKit
import SwiftUI

/// Login con bloqueo progresivo.
struct LoginView: View {

    @Environment(SesionStore.self) private var sesion

    @State private var email = ""
    @State private var password = ""
    @State private var mostrarPassword = false
    @State private var error: String?
    @State private var intentosRestantes: Int?
    @State private var segundosBloqueo = 0
    @State private var temporizador: Timer?
    @State private var mostrarRegistro = false

    private var formularioValido: Bool {
        email.contains("@") && email.contains(".") && password.count >= 6
    }

    private var bloqueado: Bool { segundosBloqueo > 0 }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 24) {
                    encabezado

                    VStack(alignment: .leading, spacing: 14) {
                        campo("Correo electrónico", texto: $email, contenido: .emailAddress,
                              teclado: .emailAddress, seguro: false)

                        campo("Contraseña", texto: $password, contenido: .password,
                              teclado: .default, seguro: !mostrarPassword)

                        if let error {
                            avisoError(error)
                        }

                        BotonPrincipal(
                            titulo: bloqueado
                                ? "Bloqueado · \(formatear(segundosBloqueo))"
                                : "Iniciar sesión",
                            icono: bloqueado ? "lock.fill" : "arrow.right",
                            cargando: sesion.cargando,
                            deshabilitado: !formularioValido || bloqueado
                        ) {
                            Task { await entrar() }
                        }

                        Button {
                            entrarConBiometria()
                        } label: {
                            HStack(spacing: 6) {
                                Image(systemName: "faceid")
                                Text("Entrar con Face ID")
                            }
                            .font(.system(size: 13, weight: .semibold))
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 11)
                            .background(Tema.azulClaro)
                            .foregroundStyle(Tema.azul)
                            .clipShape(RoundedRectangle(cornerRadius: 10))
                        }
                        .disabled(sesion.cargando || bloqueado)

                        Button {
                            mostrarRegistro = true
                        } label: {
                            HStack(spacing: 3) {
                                Text("¿No tienes cuenta?").foregroundStyle(Tema.textoSecundario)
                                Text("Regístrate").foregroundStyle(Tema.azul).bold()
                            }
                            .font(.system(size: 13))
                            .frame(maxWidth: .infinity)
                        }
                        .padding(.top, 4)
                    }
                    .padding(20)
                    .background(Tema.superficie)
                    .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
                    .shadow(color: .black.opacity(0.06), radius: 12, y: 4)

                    credencialesDemo
                }
                .padding(20)
            }
            .background(Tema.fondo.ignoresSafeArea())
            .scrollDismissesKeyboard(.interactively)
            .sheet(isPresented: $mostrarRegistro) {
                RegistroView()
            }
            .onDisappear { detenerTemporizador() }
        }
    }

    // MARK: - Subvistas

    private var encabezado: some View {
        VStack(spacing: 10) {
            ZStack {
                RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .fill(LinearGradient(colors: [Tema.azul, Tema.azulOscuro],
                                         startPoint: .topLeading, endPoint: .bottomTrailing))
                    .frame(width: 68, height: 68)

                Image(systemName: "building.2.fill")
                    .font(.system(size: 30))
                    .foregroundStyle(.white)
            }

            Text("Hotel PMS")
                .font(.system(size: 26, weight: .bold, design: .rounded))

            Text("Piura · Trujillo · Lima")
                .font(.system(size: 13))
                .foregroundStyle(Tema.textoSecundario)
        }
        .padding(.top, 30)
    }

    private func campo(_ etiqueta: String, texto: Binding<String>,
                       contenido: UITextContentType?, teclado: UIKeyboardType,
                       seguro: Bool) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(etiqueta).font(.system(size: 12, weight: .semibold))

            HStack {
                Image(systemName: seguro ? "lock" : "envelope")
                    .foregroundStyle(Tema.textoSecundario)

                if seguro {
                    SecureField("••••••••", text: texto)
                        .textContentType(contenido)
                } else {
                    TextField("admin@hotel.com", text: texto)
                        .textContentType(contenido)
                        .keyboardType(teclado)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                }

                if seguro {
                    Button {
                        mostrarPassword.toggle()
                    } label: {
                        Image(systemName: "eye")
                            .foregroundStyle(Tema.textoSecundario)
                    }
                }
            }
            .padding(12)
            .background(Tema.fondo)
            .clipShape(RoundedRectangle(cornerRadius: 10))
        }
    }

    private func avisoError(_ mensaje: String) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(alignment: .top, spacing: 8) {
                Image(systemName: "exclamationmark.triangle.fill")
                    .foregroundStyle(Tema.peligro)
                    .font(.system(size: 14))
                Text(mensaje)
                    .font(.system(size: 12))
                    .foregroundStyle(Tema.peligro)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if let intentosRestantes, intentosRestantes > 0 {
                Text("Te \(intentosRestantes == 1 ? "queda" : "quedan") \(intentosRestantes) intento\(intentosRestantes == 1 ? "" : "s") antes del bloqueo.")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(Tema.peligro)
            }

            if bloqueado {
                Text("Podrás reintentar en \(formatear(segundosBloqueo)).")
                    .font(.system(size: 11))
                    .foregroundStyle(Tema.peligro)
            }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Tema.peligro.opacity(0.08))
        .clipShape(RoundedRectangle(cornerRadius: 10))
    }

    private var credencialesDemo: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("ACCESO DEMO")
                .font(.system(size: 10, weight: .bold))
                .foregroundStyle(Tema.textoSecundario)
            Text("admin@hotel.com · Hotel2026").font(.system(size: 11))
            Text("recepcion@hotel.com · Hotel2026").font(.system(size: 11))
            Text("cliente@hotel.com · Hotel2026").font(.system(size: 11))
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(Tema.superficie.opacity(0.7))
        .clipShape(RoundedRectangle(cornerRadius: 10))
    }

    // MARK: - Acciones

    /// Reautenticación con Face ID.
    ///
    /// La biometría solo desbloquea el token guardado en el Keychain: si no
    /// hay token, hay que iniciar sesión con contraseña.
    private func entrarConBiometria() {
        Task {
            guard await sesion.tieneTokenGuardado() else {
                error = "Inicia sesión con tu contraseña la primera vez."
                return
            }

            let ok = await sesion.verificarIdentidad(
                motivo: "Confirma tu identidad para entrar a Hotel PMS")
            guard ok else { return }

            await sesion.restaurarSesion()
        }
    }

    private func entrar() async {
        error = nil
        intentosRestantes = nil

        let resultado = await sesion.iniciarSesion(email: email, password: password)

        switch resultado {
        case .exito:
            email = ""
            password = ""

        case .fallo(let mensaje, let restantes, _):
            error = mensaje
            intentosRestantes = restantes

        case .bloqueado(let segundos, let mensaje):
            error = mensaje
            iniciarCountdown(segundos)
        }
    }

    private func iniciarCountdown(_ segundos: Int) {
        detenerTemporizador()
        let deadline = Date().addingTimeInterval(TimeInterval(segundos))
        segundosBloqueo = segundos

        temporizador = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { timer in
            Task { @MainActor in
                let restante = Int(deadline.timeIntervalSinceNow)
                if restante > 0 {
                    segundosBloqueo = restante
                } else {
                    timer.invalidate()
                    segundosBloqueo = 0
                    error = "Ya puedes intentar iniciar sesión nuevamente."
                    temporizador = nil
                }
            }
        }
    }

    private func detenerTemporizador() {
        temporizador?.invalidate()
        temporizador = nil
    }

    private func formatear(_ total: Int) -> String {
        String(format: "%02d:%02d", total / 60, total % 60)
    }
}
