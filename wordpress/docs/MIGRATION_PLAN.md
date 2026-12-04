# Plan de Migración SEO y Contenidos — digivantec.com

## Principios de seguridad
- Nunca trabajar directamente sobre el sitio publicado; ejecutar todo en staging/pruebas.
- Mantener bloqueada la indexación (`noindex` / `Disallow: /`) en el entorno de pruebas hasta el lanzamiento.
- Realizar respaldo íntegro antes del cambio de DNS o carpeta pública.

## Pasos recomendados
1. **Inventario de URL actuales**: Exportar sitemap actual y listado indexado en Google Search Console de `https://digivantec.com/`.
2. **Mapeo de redirecciones 301**:
   - Conservar URL equivalentes cuando sigan vigentes.
   - Redirigir URL obsoletas hacia la categoría de servicio o artículo equivalente más cercano en `/servicios/*` o `/insights/*`.
3. **SEO Técnico e Internacional**:
   - Configurar `es` en `/` y `en` en `/en/` con `hreflang="es"` y `hreflang="en"`.
   - Verificar etiquetas canónicas únicas y sitemap XML multilingüe.
   - Confirmar que ningún dato estructurado (`Schema.org`) ni meta descripción exponga tarifas internas del cotizador.
4. **Validación post-lanzamiento**: Verificar códigos HTTP 200/301, formularios, eventos GA4/GTM y retiro de bloqueo de indexación.
