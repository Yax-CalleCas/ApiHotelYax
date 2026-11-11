@echo off
REM ============================================================
REM  Arranca el backend Hotel PMS con el JDK correcto (26)
REM  El proyecto exige Java 25; el JAVA_HOME del sistema
REM  apunta a jdk-17 y Maven falla con "release version 25
REM  not supported".
REM ============================================================

set "JAVA_HOME=C:\Program Files\Java\jdk-26"
set "PATH=%JAVA_HOME%\bin;%PATH%"

cd /d "%~dp0"

echo.
echo  JAVA_HOME = %JAVA_HOME%
"%JAVA_HOME%\bin\java.exe" -version
echo.
echo  Arrancando backend en el puerto 8082...
echo  (Ctrl+C para detener)
echo.

call mvnw.cmd spring-boot:run
