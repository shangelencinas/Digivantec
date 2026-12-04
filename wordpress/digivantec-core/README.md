# DIGIVANTEC Core — WordPress Plugin

Plugin funcional independiente del tema para DIGIVANTEC.

## Responsabilidades
- Almacenamiento y administración segura de tarifas internas MXN e IVA (`digivantec_tariffs`, `digivantec_settings`).
- Cálculo de estimaciones exclusivamente del lado del servidor mediante WP REST API (`/wp-json/digivantec/v1/quote/estimate`).
- Registro de prospectos en tabla propia `wp_digivantec_leads` con exportación CSV protegida por nonce y capacidad `manage_options`.
- Suscripción de newsletter `DIGI INSIGHTS` en `wp_digivantec_newsletter`.
- Custom Post Types (`digi_service`, `digi_project`, `digi_event`, `digi_banner`, `digi_popup`) compatibles con Polylang o WPML.
- Control administrativo de activación del subdominio `lab.digivantec.com`.
