# Imagen de despliegue para Render / Railway / Fly.io.
# El proyecto exige Java 25 (pom.xml -> java.version=25).

# ---------- Etapa 1: construccion ----------
# Imagen oficial de Maven con JDK 25: evita descargar Maven y apt-get en cada
# build (era la parte mas lenta y la que mas fallaba en Render).
FROM maven:3.9-eclipse-temurin-25 AS build

WORKDIR /app

# Capa de dependencias: solo se invalida si cambia el pom.
COPY pom.xml ./
RUN mvn -B -q dependency:go-offline

# Codigo y empaquetado.
COPY src ./src
RUN mvn -B -q clean package -DskipTests

# ---------- Etapa 2: ejecucion ----------
FROM eclipse-temurin:25-jre

WORKDIR /app

# Render inyecta PORT. El perfil "cloud" lee la configuracion.
# Memoria: el plan free tiene 512 MB; SerialGC y 70% de heap dejan margen
# para Metaspace, hilos y el propio sistema operativo.
ENV SPRING_PROFILES_ACTIVE=cloud \
    JAVA_OPTS="-XX:MaxRAMPercentage=70 -XX:+UseSerialGC -Xss512k -Djava.security.egd=file:/dev/./urandom"

# Usuario sin privilegios.
RUN useradd -r -u 1001 -m appuser
COPY --from=build /app/target/hotel-*.jar app.jar
RUN chown -R appuser:appuser /app
USER appuser

EXPOSE 8082

ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar app.jar"]
