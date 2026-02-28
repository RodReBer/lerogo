# 🔐 SEGURIDAD - CREDENCIALES DE MAILGUN

## ⚠️ IMPORTANTE - LECTURA OBLIGATORIA

Este proyecto usa Mailgun para enviar emails desde los formularios. Las credenciales **NO ESTÁN** en git por seguridad.

## 📋 Configuración Inicial (solo la primera vez)

### 1. Crear el archivo de configuración

El archivo `public/api/config.php` está en `.gitignore` y NO se sube a git.

**Copia el template:**
```bash
cp public/api/config.example.php public/api/config.php
```

O en Windows:
```bash
copy public\api\config.example.php public\api\config.php
```

### 2. Completar con tus credenciales

Edita `public/api/config.php` y reemplaza:

```php
define('MAILGUN_API_KEY', 'TU_API_KEY_DE_MAILGUN');
define('MAILGUN_DOMAIN', 'lerogosrl.com');
define('MAILGUN_FROM_EMAIL', 'administracion@lerogosrl.com');
define('MAILGUN_TO_EMAIL', 'administracion@lerogosrl.com');
```

### 3. Verificar que NO se suba a git

Ejecutá:
```bash
git status
```

**NO deberías ver** `public/api/config.php` en la lista de archivos modificados.
**SÍ deberías ver** `public/api/config.example.php` (el template sin credenciales).

## ✅ Archivos que SÍ se suben a git (sin credenciales)

- ✅ `public/api/config.example.php` - Template sin credenciales
- ✅ `public/api/send-contact.php` - Script del formulario
- ✅ `public/api/send-budget.php` - Script del formulario
- ✅ `public/api/send-career.php` - Script del formulario
- ✅ `public/api/.htaccess` - Configuración de Apache
- ✅ `.env.local` - También está en .gitignore

## ❌ Archivos que NO se suben a git (con credenciales)

- ❌ `public/api/config.php` - **Ignorado en .gitignore**
- ❌ `.env.local` - **Ignorado en .gitignore**
- ❌ Carpeta `out/` - Build estático

## 🚀 Para nuevos desarrolladores

Si clonás este repo:

1. Copia el template: `cp public/api/config.example.php public/api/config.php`
2. Pedile las credenciales de Mailgun al administrador del proyecto
3. Edita `public/api/config.php` con las credenciales reales
4. Nunca hagas commit de `config.php`

## 🔍 Verificación de Seguridad

Antes de hacer push, siempre verificá:

```bash
# Ver qué archivos vas a subir
git status

# Verificar que config.php NO esté en la lista
# Si aparece, NO hagas push y:
git reset HEAD public/api/config.php
```

## 📝 Buenas Prácticas

1. **NUNCA** hagas commit de credenciales
2. **NUNCA** modifiques el `.gitignore` para incluir `config.php`
3. **SIEMPRE** usa el template `config.example.php` como referencia
4. **NUNCA** compartas las credenciales en chat/email sin cifrar

## 🆘 ¿Qué hacer si subiste credenciales por error?

1. **REVOCÁ** inmediatamente la API key en Mailgun
2. **GENERÁ** una nueva API key
3. **ELIMINÁ** el archivo del historial de git:
   ```bash
   git filter-branch --force --index-filter \
   "git rm --cached --ignore-unmatch public/api/config.php" \
   --prune-empty --tag-name-filter cat -- --all
   ```
4. **FORZÁ** el push: `git push origin --force --all`
5. **AVISÁ** al equipo del incidente

## 📞 Contacto

Si tenés dudas sobre las credenciales, contactá al administrador del proyecto.
