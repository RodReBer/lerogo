# Seguridad y credenciales

Este proyecto no debe versionar credenciales reales. Los formularios de producción usan los scripts PHP de `public/api/` y leen la configuración desde `public/api/config.php`, archivo ignorado por git.

## Configuración local

1. Copiar el ejemplo:

```bash
copy public\api\config.example.php public\api\config.php
```

2. Completar `public/api/config.php` con las credenciales reales de Mailgun.

3. Verificar antes de commitear:

```bash
git status
```

`public/api/config.php`, `.env.local`, `out/` y cualquier archivo exportado con credenciales no deben aparecer en el commit.

## Mailgun

`public/api/config.example.php` debe mantener solo placeholders:

```php
define('MAILGUN_API_KEY', 'TU_MAILGUN_API_KEY_AQUI');
define('MAILGUN_DOMAIN', 'TU_DOMINIO.com');
define('MAILGUN_FROM_EMAIL', 'tu-email@tudominio.com');
define('MAILGUN_TO_EMAIL', 'email-destino@tudominio.com');
```

Si una API key real fue compartida en documentación, chat, historial o archivos exportados, rotarla inmediatamente en Mailgun y actualizar únicamente el `config.php` local/producción.

## Admin de proyectos

El panel `/admin/proyectos` usa Firebase Authentication. La contraseña no debe estar en variables `NEXT_PUBLIC_*`, porque esas variables quedan visibles en el bundle del navegador. El acceso real se controla con usuarios de Firebase Auth y reglas de Firestore/Storage.

## Deploy Hostinger

El script `build-for-hostinger.bat` copia los PHP al directorio `out/api/`. Revisar que el hosting proteja `config.php` con `.htaccess` y que PHP tenga cURL habilitado para Mailgun.
