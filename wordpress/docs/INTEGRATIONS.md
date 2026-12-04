# Documentación de Integraciones — DIGIVANTEC

## 1. DIGIVANTEC LAB (`https://lab.digivantec.com/`)
- **Control administrativo**: Toggle `Activar enlaces lab.digivantec.com` dentro de **DIGIVANTEC > Configuración**.
- **Comportamiento mientras está inactivo**: Los enlaces externos permanecen deshabilitados y el visitante puede enviar una solicitud de información sobre consultoría sin simular reservas ni pagos.
- **Continuidad segura**: Al activarse, los enlaces transfieren únicamente parámetros no sensibles (`lang`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`). Nunca enviar respuestas del cuestionario en la URL.

## 2. CRM, Webhooks y Email Marketing
- **Webhooks**: Configurable vía URL pública HTTPS (validada contra SSRF) para notificar cada solicitud registrada en el cotizador.
- **Exportación manual**: Disponible en formato CSV seguro desde **DIGIVANTEC > Solicitudes CRM**.
- **Newsletter DIGI INSIGHTS**: Compatible con proveedor configurable (local en WordPress, Mailchimp o Brevo mediante credenciales de servidor).

## 3. Analítica y Consentimiento
- Eventos preparados para Google Tag Manager / GA4 (`dataLayer.push`): `quote_started`, `quote_estimate_viewed`, `quote_submitted`, `meeting_requested`, `recommender_interaction`, `newsletter_subscribed`, `whatsapp_intent_selected`, `language_change`, `lab_external_click`, `event_registration`.
- No cargar Meta Pixel ni etiquetas publicitarias antes del consentimiento cuando la jurisdicción lo requiera, ni enviar datos personales (PII) en eventos publicitarios.
