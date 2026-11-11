# Imagen de despliegue para Render / Railway / Fly.io.
# El proyecto exige Java 25 (pom.xml -> java.version=25).

# ---------- Etapa 1: construccion ----------
FROM eclipse-temurin:25-jdk AS build

# Maven explicito: el wrapper del repo no incluye el .jar y en un contenedor
# limpio no hay con que descargarlo.
ARG MAVEN_VERSION=3.9.9
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates \
    && curl -fsSL "https://archive.apache.org/dist/maven/maven-3/${MAVEN_VERSION}/binaries/apache-maven-${MAVEN_VERSION}-bin.tar.gz" \
       | tar -xz -C /opt \
    && ln -s "/opt/apache-maven-${MAVEN_VERSION}/bin/mvn" /usr/local/bin/mvn \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Capa de dependencias: solo cambia si cambia el pom.
COPY pom.xml ./
RUN mvn -B -q dependency:go-offline

# Codigo y empaquetado.
COPY src/ src/
RUN mvn -B -q clean package -DskipTests

# ---------- Etapa 2: ejecucion ----------
FROM eclipse-temurin:25-jre

WORKDIR /app

# Render inyecta PORT. El perfil "cloud" lee la configuracion.
ENV SPRING_PROFILES_ACTIVE=cloud \
    JAVA_OPTS="-XX:MaxRAMPercentage=75 -Djava.security.egd=file:/dev/./urandom"

# Usuario sin privilegios.
RUN useradd -r -u 1001 -m appuser
COPY --from=build /app/target/*.jar app.jar
RUN chown -R appuser:appuser /app
USER appuser

EXPOSE 8082

ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar app.jar"]
