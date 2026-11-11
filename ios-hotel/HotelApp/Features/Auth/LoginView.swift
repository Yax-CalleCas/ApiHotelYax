import SwiftUI
import UIKit

/// Login de la app.
///
/// - Cabecera con degradado de marca.
/// - Tarjeta flotante con el formulario.
/// - Acceso social real (Facebook) y Apple visual.
/// - "Recordarme" guarda solo el correo; la contraseña nunca se almacena.
/// - Face ID desbloquea el JWT del Keychain.
struct LoginView: View {

    @Environment(SesionStore.self) private var sesion

    @State private var email = ""
    @State private var password = ""
    @State private var mostrarPassword = false
    @State private var recordarme = CredencialesRecordadas.activo
    @State private var error: String?
    @State private var errorEmail: String?
    @State private var errorPassword: String?
    @State private var intentosRestantes: Int?
    @State private var segundosBloqueo = 0
    @State private var temporizador: Timer?
    @State private var mostrarRegistro = false

    @State private var proveedorActivo: String?
    @State private var mostrandoSelector = false
    @State private var avisoVinculacion: String?

    @FocusState private var foco: Campo?

    private enum Campo { case email, password }

    private var formularioValido: Bool {
        email.contains("@") && email.contains(".") && password.count >= 6
    }

    private var bloqueado: Bool { segundosBloqueo > 0 }

    var body: some View {
        ZStack(alignment: .top) {
            cabecera
            contenido
        }
        .background(Color(red: 0.96, green: 0.97, blue: 0.98).ignoresSafeArea())
        .scrollDismissesKeyboard(.interactively)
        .onAppear {
            if let guardado = CredencialesRecordadas.email, email.isEmpty {
                email = guardado
            }
        }
        .sheet(isPresented: $mostrarRegistro) { RegistroView() }
        .sheet(isPresented: $mostrandoSelector) {
            SelectorCuentaSocial { cuenta in
                mostrandoSelector = false
                Task { await entrarSocial(cuenta) }
            }
        }
        .onDisappear { detenerTemporizador() }
    }

    // MARK: - Cabecera

    private var cabecera: some View {
        VStack(spacing: 10) {
            ZStack {
                Circle()
                    .fill(.white.opacity(0.12))
                    .frame(width: 62, height: 62)

                Image(systemName: "building.2.fill")
                    .font(.system(size: 27))
                    .foregroundStyle(.white)
            }

            Text("Hotel PMS")
                .font(.system(size: 28, weight: .bold, design: .rounded))
                .foregroundStyle(.white)
                .tracking(-0.5)

            Text("Tu estadía, en tu bolsillo")
                .font(.system(size: 13))
                .foregroundStyle(.white.opacity(0.7))
        }
        .frame(maxWidth: .infinity)
        .padding(.top, 52)
        .padding(.bottom, 78)
        .background(
            LinearGradient(
                colors: [
                    Color(red: 0.012, green: 0.11, blue: 0.2),
                    Tema.azul,
                    Color(red: 0.06, green: 0.35, blue: 0.55)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing)
                .ignoresSafeArea(edges: .top)
        )
    }

    // MARK: - Contenido

    private var contenido: some View {
        ScrollView {
            VStack(spacing: 14) {
                tarjeta

                if let avisoVinculacion {
                    Aviso(tipo: .alerta,
                          titulo: "Vinculación requerida",
                          mensaje: avisoVinculacion)
                }
            }
            .padding(.horizontal, 18)
            .padding(.top, 196)
            .padding(.bottom, 28)
        }
    }

    private var tarjeta: some View {
        VStack(spacing: 12) {
            botonSocial(titulo: "Continuar con Apple",
                        icono: "apple.logo",
                        fondo: Color(red: 0.07, green: 0.07, blue: 0.08),
                        proveedor: "APPLE",
                        disponible: false)

            botonSocial(titulo: "Continuar con Facebook",
                        icono: "f.circle.fill",
                        fondo: Color(red: 0.094, green: 0.467, blue: 0.949),
                        proveedor: "FACEBOOK",
                        disponible: true)

            divisor

            campoEmail
            campoPassword

            HStack {
                Button {
                    recordarme.toggle()
                    CredencialesRecordadas.activo = recordarme
                } label: {
                    HStack(spacing: 7) {
                        Image(systemName: recordarme
                              ? "checkmark.square.fill" : "square")
                            .font(.system(size: 15))
                            .foregroundStyle(recordarme ? Tema.azul : Tema.textoSecundario)
                        Text("Recordarme")
                            .font(.system(size: 13))
                            .foregroundStyle(Tema.texto)
                    }
                }
                .buttonStyle(.plain)

                Spacer()

                Button {
                    entrarConBiometria()
                } label: {
                    HStack(spacing: 5) {
                        Image(systemName: "faceid").font(.system(size: 14))
                        Text("Face ID").font(.system(size: 13, weight: .medium))
                    }
                    .foregroundStyle(Tema.azul)
                }
                .buttonStyle(.plain)
                .disabled(sesion.cargando || bloqueado)
            }
            .padding(.top, 2)

            if let error {
                textoError(error)
            }

            botonEntrar

            Button {
                mostrarRegistro = true
            } label: {
                HStack(spacing: 4) {
                    Text("¿No tienes cuenta?")
                        .foregroundStyle(Tema.textoSecundario)
                    Text("Regístrate")
                        .foregroundStyle(Tema.azul)
                        .fontWeight(.semibold)
                }
                .font(.system(size: 13))
            }
            .padding(.top, 4)
        }
        .padding(20)
        .background(Color.white)
        .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
        .shadow(color: Color(red: 0.02, green: 0.11, blue: 0.2).opacity(0.13),
                radius: 26, y: 10)
    }

    private var botonEntrar: some View {
        Button {
            foco = nil
            Task { await entrar() }
        } label: {
            HStack(spacing: 8) {
                if sesion.cargando {
                    ProgressView().tint(.white)
                } else if bloqueado {
                    Image(systemName: "lock.fill").font(.system(size: 13))
                }
                Text(tituloBoton)
                    .font(.system(size: 16, weight: .semibold))
            }
            .frame(maxWidth: .infinity)
            .frame(height: 52)
            .background(
                LinearGradient(colors: [Tema.azul, Color(red: 0.02, green: 0.2, blue: 0.36)],
                               startPoint: .topLeading, endPoint: .bottomTrailing)
            )
            .foregroundStyle(.white)
            .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
            .shadow(color: Tema.azul.opacity(0.28), radius: 10, y: 4)
            .opacity((!formularioValido || bloqueado) ? 0.5 : 1)
        }
        .disabled(!formularioValido || bloqueado || sesion.cargando)
    }

    private var tituloBoton: String {
        if bloqueado { return "Bloqueado · \(formatear(segundosBloqueo))" }
        return sesion.cargando ? "Entrando..." : "Iniciar sesión"
    }

    // MARK: - Botones sociales

    private func botonSocial(titulo: String, icono: String, fondo: Color,
                             proveedor: String, disponible: Bool) -> some View {
        Button {
            guard disponible else {
                error = "El acceso con Apple estará disponible próximamente."
                return
            }
            avisoVinculacion = nil
            error = nil

            if proveedor == "FACEBOOK" && SocialAuthManager.configurado {
                Task { await entrarFacebookReal() }
            } else {
                proveedorActivo = proveedor
                mostrandoSelector = true
            }
        } label: {
            HStack(spacing: 10) {
                Image(systemName: icono)
                    .font(.system(size: 17, weight: .medium))
                Text(titulo)
                    .font(.system(size: 15, weight: .semibold))
                Spacer()
                if proveedorActivo == proveedor && sesion.cargando {
                    ProgressView().tint(.white)
                }
            }
            .padding(.horizontal, 16)
            .frame(height: 50)
            .frame(maxWidth: .infinity)
            .background(fondo)
            .foregroundStyle(.white)
            .clipShape(RoundedRectangle(cornerRadius: 13, style: .continuous))
            .opacity(disponible ? 1 : 0.45)
        }
        .disabled(sesion.cargando || bloqueado)
    }

    private var divisor: some View {
        HStack(spacing: 10) {
            Rectangle().fill(Color.black.opacity(0.07)).frame(height: 1)
            Text("o con tu correo")
                .font(.system(size: 11))
                .foregroundStyle(Tema.textoSecundario)
                .fixedSize()
            Rectangle().fill(Color.black.opacity(0.07)).frame(height: 1)
        }
        .padding(.vertical, 4)
    }

    // MARK: - Campos

    private var campoEmail: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text("Correo electrónico")
                .font(.system(size: 12, weight: .semibold))
                .foregroundStyle(Tema.textoSecundario)

            HStack(spacing: 8) {
                Image(systemName: "envelope.fill")
                    .font(.system(size: 12))
                    .foregroundStyle(Tema.azul.opacity(0.7))

                TextField("tucorreo@ejemplo.com", text: $email)
                    .font(.system(size: 15))
                    .textContentType(.emailAddress)
                    .keyboardType(.emailAddress)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                    .focused($foco, equals: .email)
                    .submitLabel(.next)
                    .onSubmit { foco = .password }
            }
            .padding(13)
            .background(Color(red: 0.96, green: 0.97, blue: 0.98))
            .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .stroke(bordeColor(errorEmail), lineWidth: errorEmail == nil ? 1 : 1.5))

            if let errorEmail { textoError(errorEmail) }
        }
    }

    private var campoPassword: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text("Contraseña")
                .font(.system(size: 12, weight: .semibold))
                .foregroundStyle(Tema.textoSecundario)

            HStack(spacing: 8) {
                Image(systemName: "lock.fill")
                    .font(.system(size: 12))
                    .foregroundStyle(Tema.azul.opacity(0.7))

                if mostrarPassword {
                    TextField("••••••••", text: $password)
                        .font(.system(size: 15))
                        .textContentType(.password)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .focused($foco, equals: .password)
                } else {
                    SecureField("••••••••", text: $password)
                        .font(.system(size: 15))
                        .textContentType(.password)
                        .focused($foco, equals: .password)
                }

                Button {
                    mostrarPassword.toggle()
                } label: {
                    Image(systemName: mostrarPassword ? "eye.slash.fill" : "eye.fill")
                        .font(.system(size: 12))
                        .foregroundStyle(Tema.textoSecundario)
                }
                .buttonStyle(.plain)
            }
            .padding(13)
            .background(Color(red: 0.96, green: 0.97, blue: 0.98))
            .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .stroke(bordeColor(errorPassword), lineWidth: errorPassword == nil ? 1 : 1.5))

            if let errorPassword { textoError(errorPassword) }
        }
    }

    private func bordeColor(_ errorCampo: String?) -> Color {
        errorCampo == nil ? Color.black.opacity(0.05) : Tema.peligro
    }

    private func textoError(_ mensaje: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack(alignment: .top, spacing: 6) {
                Image(systemName: "exclamationmark.circle.fill")
                    .font(.system(size: 11))
                Text(mensaje)
                    .font(.system(size: 12))
                    .fixedSize(horizontal: false, vertical: true)
            }
            .foregroundStyle(Tema.peligro)
            .frame(maxWidth: .infinity, alignment: .leading)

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
        .padding(.horizontal, 2)
    }

    // MARK: - Acciones

    private func entrar() async {
        error = nil
        errorEmail = nil
        errorPassword = nil
        avisoVinculacion = nil
        intentosRestantes = nil

        let correo = email.trimmingCharacters(in: .whitespacesAndNewlines)
        let resultado = await sesion.iniciarSesion(email: correo, password: password)

        switch resultado {
        case .exito:
            if recordarme {
                CredencialesRecordadas.guardar(email: correo.lowercased())
            } else {
                CredencialesRecordadas.olvidar()
            }
            email = ""
            password = ""

        case .fallo(let mensaje, let restantes, _):
            aplicarError(mensaje, restantes: restantes)

        case .bloqueado(let segundos, let mensaje):
            error = mensaje
            iniciarCountdown(segundos)
        }
    }

    private func entrarFacebookReal() async {
        error = nil
        avisoVinculacion = nil
        proveedorActivo = "FACEBOOK"

        let resultado = await sesion.iniciarSesionFacebookReal()

        switch resultado {
        case .exito:
            email = ""
            password = ""

        case .fallo(let mensaje, _, let motivo):
            if motivo == "ACCOUNT_LINK_REQUIRED" {
                avisoVinculacion = mensaje
            } else if motivo != "SOCIAL_CANCELADO" {
                error = mensaje
            }

        case .bloqueado(_, let mensaje):
            error = mensaje
        }

        proveedorActivo = nil
    }

    private func entrarSocial(_ cuenta: CuentaSocial) async {
        guard let proveedor = proveedorActivo else { return }

        error = nil
        avisoVinculacion = nil

        let resultado = await sesion.iniciarSesionSocial(proveedor: proveedor, cuenta: cuenta)

        switch resultado {
        case .exito:
            email = ""
            password = ""

        case .fallo(let mensaje, _, let motivo):
            if motivo == "ACCOUNT_LINK_REQUIRED" {
                avisoVinculacion = mensaje
                email = cuenta.email
                error = nil
            } else if motivo == "PROVEEDOR_ID_MISMATCH" {
                avisoVinculacion = mensaje
            } else {
                error = mensaje
            }

        case .bloqueado(_, let mensaje):
            error = mensaje
        }

        proveedorActivo = nil
    }

    private func aplicarError(_ mensaje: String, restantes: Int?) {
        let minuscula = mensaje.lowercased()

        if minuscula.contains("correo") || minuscula.contains("email") {
            errorEmail = mensaje
        } else if minuscula.contains("contrase") {
            errorPassword = mensaje
        } else {
            error = mensaje
        }

        intentosRestantes = restantes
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
                }
            }
        }
    }

    private func detenerTemporizador() {
        temporizador?.invalidate()
        temporizador = nil
    }

    private func formatear(_ segundos: Int) -> String {
        String(format: "%d:%02d", segundos / 60, segundos % 60)
    }

    private func entrarConBiometria() {
        Task {
            let ok = await sesion.verificarIdentidad(
                motivo: "Confirma tu identidad para entrar a Hotel PMS")
            if !ok {
                error = "No se pudo verificar tu identidad."
            }
        }
    }
}

// MARK: - Selector de cuenta (mock del SDK de OAuth)

/// Imita la hoja que muestra Facebook al autorizar.
struct SelectorCuentaSocial: View {

    let alElegir: (CuentaSocial) -> Void

    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 12) {
                    VStack(spacing: 6) {
                        Image(systemName: "person.crop.circle.badge.checkmark")
                            .font(.system(size: 36))
                            .foregroundStyle(Tema.azul)
                        Text("Elige una cuenta")
                            .font(.system(size: 17, weight: .semibold))
                        Text("Se compartirán tu nombre y correo con Hotel PMS.")
                            .font(.system(size: 12))
                            .foregroundStyle(Tema.textoSecundario)
                            .multilineTextAlignment(.center)
                    }
                    .padding(.top, 10)
                    .padding(.bottom, 8)

                    ForEach(CuentaSocial.demo) { cuenta in
                        Button {
                            alElegir(cuenta)
                        } label: {
                            HStack(spacing: 12) {
                                ZStack {
                                    Circle().fill(Color(red: cuenta.avatarColor.0,
                                                        green: cuenta.avatarColor.1,
                                                        blue: cuenta.avatarColor.2))
                                        .frame(width: 42, height: 42)
                                    Text(cuenta.iniciales)
                                        .font(.system(size: 14, weight: .bold))
                                        .foregroundStyle(.white)
                                }

                                VStack(alignment: .leading, spacing: 2) {
                                    Text("\(cuenta.nombre) \(cuenta.apellido)")
                                        .font(.system(size: 14, weight: .medium))
                                        .foregroundStyle(Tema.texto)
                                    Text(cuenta.email)
                                        .font(.system(size: 12))
                                        .foregroundStyle(Tema.textoSecundario)
                                }

                                Spacer()

                                Image(systemName: "chevron.right")
                                    .font(.system(size: 12))
                                    .foregroundStyle(Tema.textoSecundario)
                            }
                            .padding(13)
                            .background(Color(red: 0.96, green: 0.97, blue: 0.98))
                            .clipShape(RoundedRectangle(cornerRadius: 13, style: .continuous))
                        }
                        .buttonStyle(.plain)
                    }

                    Text("Simulación del proveedor. En producción esta pantalla la muestra Meta.")
                        .font(.system(size: 10))
                        .foregroundStyle(Tema.textoSecundario)
                        .multilineTextAlignment(.center)
                        .padding(.top, 8)
                }
                .padding(18)
            }
            .background(Color(red: 0.96, green: 0.97, blue: 0.98).ignoresSafeArea())
            .navigationTitle("Acceso con Facebook")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancelar") { dismiss() }
                }
            }
        }
    }
}
