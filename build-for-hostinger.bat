@echo off
echo ================================================
echo PREPARANDO SITIO PARA HOSTINGER
echo ================================================
echo.

echo Verificando configuracion...
if not exist ".env.local" (
    echo.
    echo ERROR: No se encontro .env.local con las credenciales de Mailgun.
    echo.
    pause
    exit /b 1
)
echo [OK] .env.local encontrado
echo.

echo [0/3] Generando config.php desde .env.local...
powershell -Command "$env = @{}; Get-Content '.env.local' | Where-Object { $_ -match '^MAILGUN_' } | ForEach-Object { $k,$v = $_ -split '=',2; $env[$k.Trim()] = $v.Trim() }; $content = \"<?php`r`ndefine('MAILGUN_API_KEY', '\" + $env['MAILGUN_API_KEY'] + \"');`r`ndefine('MAILGUN_DOMAIN', '\" + $env['MAILGUN_DOMAIN'] + \"');`r`ndefine('MAILGUN_FROM_EMAIL', '\" + $env['MAILGUN_FROM_EMAIL'] + \"');`r`ndefine('MAILGUN_TO_EMAIL', '\" + $env['MAILGUN_TO_EMAIL'] + \"');`r`n`r`nheader('Access-Control-Allow-Origin: *');`r`nheader('Access-Control-Allow-Methods: POST, OPTIONS');`r`nheader('Access-Control-Allow-Headers: Content-Type');`r`nheader('Content-Type: application/json; charset=utf-8');`r`n`r`nif (`$_SERVER['REQUEST_METHOD'] === 'OPTIONS') {`r`n    http_response_code(200);`r`n    exit();`r`n}`r`n?>\"; Set-Content -Path 'public\api\config.php' -Value $content -Encoding UTF8"
echo [OK] config.php generado desde .env.local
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
