# Proposal

## Why

Las publicaciones de CareWays están repartidas: newsletters de misiones en PDF en la computadora de Evelyn, historias y updates solo como campañas de Constant Contact, y los artículos profesionales en una lista de Word. El sitio nuevo no las muestra juntas, y en producción las tablas de contenido están vacías. Evelyn decidió (1 dic 2026) que la prioridad es subir sus publicaciones en una sección llamada "Social", ordenada por año.

## What Changes

- Nueva página `/social` con tres pestañas visibles: Misiones, Updates y Artículos, más filtros visibles por tipo, país y año. Lo más reciente arriba y grande; el resto agrupado por año.
- El menú principal pasa a: Home, About, Necesidad, Equipo, Social, Contacto. En computador, al pasar el mouse sobre Social se ven las tres pestañas; en el celular se ven siempre dentro del menú. Las páginas que salen del menú (Qué hacemos, Cómo lo hacemos, Blog, Newsletter) siguen funcionando y quedan enlazadas desde el pie de página y desde Social.
- Nuevo tipo de contenido "Artículo profesional" (título, autores, revista o medio, año y link), con su tabla, su panel en /admin y estado borrador/publicado.
- Script que se puede correr varias veces sin duplicar, que sube newsletters (tabla `mission_reports`), historias y updates (tabla `posts`) y artículos, con PDFs e imágenes en el almacenamiento de Supabase. Todo entra como borrador.
- Páginas de detalle de newsletters y updates rediseñadas: foto y resumen primero, historia completa con ancho cómodo, botón de PDF si existe, botón para donar y dos o tres publicaciones relacionadas.
- Portadas en todas las tarjetas (imagen de CareWays por defecto cuando falta), con texto alternativo, y vista previa al compartir un link (portada, título y resumen).
- Columnas nuevas: descripción de portada en `mission_reports`, link de origen en `posts`.

## Capabilities

### New Capabilities
- `social-hub`: página /social, pestañas, filtros, agrupación por año y la entrada Social del menú.
- `publication-pages`: cómo se ve cada newsletter y update por dentro (orden, lectura, PDF, donar, relacionadas).
- `publication-media`: portadas, imagen por defecto, descripciones de imagen y vista previa al compartir.
- `content-intake`: cómo entra el contenido (borradores, sin duplicados, sin datos inventados) y el tipo Artículo profesional en /admin.

### Modified Capabilities

Ninguna (el proyecto no tenía specs).

## Impact

- Código: `components/site/Header.tsx`, `Footer.tsx`, `cards.tsx`, `ReportView.tsx`, `ArticleView.tsx`, `lib/data.ts`, `lib/seo.ts`, `lib/types.ts`, páginas `app/[locale]/social`, `newsletters`, `blog`, panel `app/admin/(panel)/articles`, mensajes `messages/en.json` y `es.json`.
- Base de datos (Supabase): migración nueva con la tabla `articles` y dos columnas nuevas; filas nuevas como borrador.
- Almacenamiento (Supabase): PDFs en `documents/social/`, imágenes en `media/social/`.
- Sin dependencias nuevas.
