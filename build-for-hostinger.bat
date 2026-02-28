@echo off
echo ================================================
echo PREPARANDO SITIO PARA HOSTINGER
echo ================================================
echo.

echo Verificando configuracion...
if not exist "public\api\config.php" (
    echo.
    echo ERROR: No se encontro public\api\config.php
    echo.
    echo Por favor crea el archivo primero:
    echo   1. Copia public\api\config.example.php a public\api\config.php
    echo   2. Edita config.php con tus credenciales de Mailgun
    echo   3. Vuelve a ejecutar este script
    echo.
    echo Lee SECURITY.md para mas informacion.
    echo.
    pause
    exit /b 1
)
echo [OK] config.php encontrado
echo.

echo [1/3] Construyendo sitio estatico...
call npm run build

if errorlevel 1 (
    echo.
    echo ERROR: Build fallido
    pause
    exit /b 1
)

echo.
echo [2/3] Copiando archivos PHP al export...
if not exist "out\api\" mkdir "out\api"
xcopy "public\api\*.*" "out\api\" /Y /I

echo.
echo [3/3] Listo!
echo.
echo ================================================
echo ARCHIVOS LISTOS EN LA CARPETA 'out'
echo ================================================
echo.
echo Proximos pasos:
echo 1. Subi todo el contenido de la carpeta 'out' a public_html en Hostinger
echo 2. Verifica que la carpeta 'api' este incluida
echo 3. Proba los formularios en tu sitio
echo.
echo Los emails llegaran a: administracion@lerogosrl.com
echo.
echo IMPORTANTE: El archivo config.php con tus credenciales
echo sera copiado al export. NO lo compartas publicamente.
echo.
pause
