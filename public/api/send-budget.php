<?php
require_once 'config.php';

// Solo aceptar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido']);
    exit();
}

// Obtener datos del formulario
$data = json_decode(file_get_contents('php://input'), true);

// Validar campos requeridos
if (
    empty($data['name']) || empty($data['email']) || empty($data['phone']) ||
    empty($data['projectType']) || empty($data['message'])
) {
    http_response_code(400);
    echo json_encode(['error' => 'Todos los campos son requeridos']);
    exit();
}

$name = htmlspecialchars($data['name']);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars($data['phone']);
$projectType = htmlspecialchars($data['projectType']);
$message = htmlspecialchars($data['message']);

// Validar email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Email inválido']);
    exit();
}

// Mapeo de tipos de proyecto
$projectTypeLabels = [
    'carpinteria' => 'Carpintería',
    'construccion' => 'Construcción',
    'muebles' => 'Muebles a Medida',
    'placares' => 'Placares',
    'cortes' => 'Cortes a Medida',
    'laminado' => 'Laminado con ABS',
    'steel-framing' => 'Steel Framing',
    'wood-framing' => 'Wood Framing',
    'locales' => 'Locales Comerciales',
    'otro' => 'Otro'
];

$projectLabel = isset($projectTypeLabels[$projectType]) ? $projectTypeLabels[$projectType] : $projectType;

// Preparar el contenido HTML del email
$htmlContent = "
<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>
    <h2 style='color: #1a5f3d; border-bottom: 3px solid #1a5f3d; padding-bottom: 10px;'>
        Nueva solicitud de presupuesto
    </h2>
    
    <div style='background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;'>
        <p><strong>Nombre:</strong> {$name}</p>
        <p><strong>Email:</strong> <a href='mailto:{$email}'>{$email}</a></p>
        <p><strong>Teléfono:</strong> <a href='tel:{$phone}'>{$phone}</a></p>
        <p><strong>Tipo de proyecto:</strong> <span style='color: #1a5f3d; font-weight: bold;'>{$projectLabel}</span></p>
    </div>
    
    <div style='margin: 20px 0;'>
        <h3 style='color: #1a5f3d;'>Detalles del proyecto:</h3>
        <p style='white-space: pre-wrap; line-height: 1.6;'>{$message}</p>
    </div>
    
    <div style='margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;'>
        <p>Esta solicitud fue enviada desde el formulario de presupuesto de lerogosrl.com</p>
    </div>
</div>
";

$textContent = "
Nueva solicitud de presupuesto

Nombre: {$name}
Email: {$email}
Teléfono: {$phone}
Tipo de proyecto: {$projectLabel}

Detalles del proyecto:
{$message}

---
Esta solicitud fue enviada desde el formulario de presupuesto de lerogosrl.com
";

// Enviar email usando Mailgun API
$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, 'https://api.mailgun.net/v3/' . MAILGUN_DOMAIN . '/messages');
curl_setopt($ch, CURLOPT_HTTPAUTH, CURLAUTH_BASIC);
curl_setopt($ch, CURLOPT_USERPWD, 'api:' . MAILGUN_API_KEY);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, [
    'from' => "{$name} <" . MAILGUN_FROM_EMAIL . ">",
    'to' => MAILGUN_TO_EMAIL,
    'subject' => "[PRESUPUESTO] {$projectLabel}",
    'html' => $htmlContent,
    'text' => $textContent
]);

$result = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

if (curl_errno($ch)) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al enviar el email: ' . curl_error($ch)]);
    curl_close($ch);
    exit();
}

curl_close($ch);

if ($httpCode >= 200 && $httpCode < 300) {
    http_response_code(200);
    echo json_encode(['message' => 'Email enviado exitosamente']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Error al enviar el email']);
}
?>
