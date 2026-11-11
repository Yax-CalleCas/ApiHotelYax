# Imagen de despliegue para Render / Railway / Fly.io.
# Java 25 segun pom.xml (java.version=25).

FROM eclipse-temurin:25-jdk AS build
WORKDIR /app

# Cache de dependencias
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw -q dependency:go-offline

# Codigo y empaquetado
COPY src/ src/
RUN ./mvnw -q clean package -DskipTests

# ---- Runtime ----
FROM eclipse-temurin:25-jre
WORKDIR /app

# Render inyecta PORT; el perfil "cloud" lee la configuracion.
ENV SPRING_PROFILES_ACTIVE=cloud

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8082

ENTRYPOINT ["sh", "-c", "java \
  -XX:MaxRAMPercentage=75 \
  -Djava.security.egd=file:/dev/./urandom \
  -jar app.jar"]
