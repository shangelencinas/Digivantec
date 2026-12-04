# Manual de Instalación — DIGIVANTEC WordPress 2027

## Requisitos mínimos
- WordPress 6.4 o superior
- PHP 8.1 o superior
- MySQL 8.0 / MariaDB 10.4+
- Certificado SSL activo (`https://digivantec.com/`)

## Pasos de instalación
1. **Respaldo previo**: Antes de instalar en producción, realizar respaldo completo de base de datos y carpeta `wp-content` en un entorno de staging/pruebas.
2. **Instalar el tema `digivantec-2027`**:
   - Subir `digivantec-2027-theme.zip` en **Apariencia > Temas > Añadir nuevo > Subir tema**.
   - Activar el tema.
3. **Instalar el plugin `digivantec-core`**:
   - Subir `digivantec-core-plugin.zip` en **Plugins > Añadir nuevo > Subir plugin**.
   - Activar el plugin. Al activarse crea automáticamente las tablas `wp_digivantec_leads` y `wp_digivantec_newsletter` y carga las tarifas base autorizadas.
4. **Importar contenido inicial**:
   - Ir a **Herramientas > Importar > WordPress** e importar `wordpress/starter-content/digivantec-starter-content.xml`.
5. **Configuración multilingüe (ES / EN)**:
   - Instalar Polylang o WPML (una sola solución multilingüe para evitar duplicidades).
   - Configurar Español como idioma predeterminado (`/`) e Inglés bajo `/en/` con etiquetas `hreflang`.
6. **Configuración administrativa**:
   - En el menú **DIGIVANTEC**, validar tasa de IVA, número oficial de WhatsApp, correo corporativo y mantener desactivado `lab.digivantec.com` hasta su publicación oficial.
