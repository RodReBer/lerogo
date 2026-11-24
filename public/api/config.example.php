<?php
/**
 * EJEMPLO DE CONFIGURACIÓN DE MAILGUN
 * 
 * IMPORTANTE: 
 * 1. Renombrá este archivo a "config.php"
 * 2. Completá con tus credenciales reales de Mailgun
 * 3. NO subas el archivo config.php a git (está en .gitignore)
 */

// Configuración de Mailgun - REEMPLAZÁ CON TUS CREDENCIALES
define('MAILGUN_API_KEY', 'TU_MAILGUN_API_KEY_AQUI');
define('MAILGUN_DOMAIN', 'TU_DOMINIO.com');
define('MAILGUN_FROM_EMAIL', 'tu-email@tudominio.com');
define('MAILGUN_TO_EMAIL', 'email-destino@tudominio.com');

// Configuración CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
?>
