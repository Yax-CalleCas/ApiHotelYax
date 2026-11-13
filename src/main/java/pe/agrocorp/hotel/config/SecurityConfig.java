package pe.agrocorp.hotel.config;

import pe.agrocorp.hotel.security.JwtAuthenticationFilter;
import pe.agrocorp.hotel.security.RestAccessDeniedHandler;
import pe.agrocorp.hotel.security.RestAuthenticationEntryPoint;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final RestAuthenticationEntryPoint authenticationEntryPoint;
    private final RestAccessDeniedHandler accessDeniedHandler;

    @org.springframework.beans.factory.annotation.Value(
            "${app.cors.origins:http://localhost:4200,http://localhost:8100}")
    private String origenesPermitidos;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(authenticationEntryPoint)
                        .accessDeniedHandler(accessDeniedHandler))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/api/auth/login", "/api/auth/register",
                                "/api/auth/social").permitAll()
                        .requestMatchers("/actuator/health", "/actuator/health/**", "/actuator/info").permitAll()

                        // Catalogo publico para que un cliente anonimo vea oferta.
                        .requestMatchers(HttpMethod.GET,
                                "/api/sedes/**", "/api/categorias/**", "/api/disponibilidad/**").permitAll()

                        // Pasarela de pago simulada: el QR se abre escaneandolo
                        // con la camara, sin sesion. La seguridad la da el token
                        // firmado (HMAC + caducidad + un solo uso), no el login.
                        .requestMatchers(HttpMethod.GET, "/pago/qr/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/pago/qr/**").permitAll()

                        // Imagenes del catalogo: lectura publica porque una
                        // etiqueta <img> no envia el token. La subida y el
                        // borrado siguen protegidos en el controlador.
                        .requestMatchers(HttpMethod.GET, "/api/imagenes/**").permitAll()

                        // Resenas: la portada las pinta sin sesion.
                        .requestMatchers(HttpMethod.GET, "/api/resenas").permitAll()

                        .requestMatchers("/api/auth/me").authenticated()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // Los origenes se configuran por entorno. "*" no es valido junto a
        // allowCredentials, asi que se usa allowedOriginPatterns.
        config.setAllowedOriginPatterns(
                java.util.Arrays.stream(origenesPermitidos.split(","))
                        .map(String::trim)
                        .filter(o -> !o.isEmpty())
                        .toList());

        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("X-Correlation-Id", "Retry-After"));
        // La app usa JWT en el header Authorization, no cookies.
        config.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
