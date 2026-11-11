package pe.agrocorp.hotel;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;
import org.springframework.scheduling.annotation.EnableScheduling;
import pe.agrocorp.hotel.config.DatabaseUrl;

@SpringBootApplication
@ConfigurationPropertiesScan
@EnableScheduling
public class HotelApplication {

    public static void main(String[] args) {
        // Render entrega DATABASE_URL en formato postgres://; Spring necesita
        // JDBC. Se traduce antes de que arranque el contexto.
        DatabaseUrl.normalizar();

        SpringApplication.run(HotelApplication.class, args);
    }
}
