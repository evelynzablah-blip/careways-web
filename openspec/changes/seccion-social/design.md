# Design

## Context

Ver proposal.md (Why). Estado al 1 dic 2026:

- Sitio Next.js 15 + next-intl (`/en`, `/es`) + Supabase, publicado en Vercel desde `main`. La vista previa de Vercel usa la misma base de Supabase que producción.
- Tablas `mission_reports` y `posts` existen pero están vacías en producción; no hay usuario administrador. El script `npm run migrate` nunca llenó las tablas (Fase 0, pendiente de aprobación de Evelyn porque cambia lo que se ve en vivo).
- Los newsletters 1 a 9 (2018 a 2021) ya están como PDF en `documents/operationairway/newsletters/` y descritos en `content/seed/reports.ts`.
- Guía visual: /guia ("Profundidad clínica"): azul marino, luz aqua, amarillo solo para Donar, Newsreader para titulares, Public Sans para leer, sombras teñidas de azul, tarjetas de catálogo (`CatalogCard`).

## Goals / Non-Goals

**Goals:**
- Una sola página /social que lea las tres fuentes y las muestre ordenadas por año.
- Reusar las páginas de detalle existentes (/newsletters/[slug], /blog/[slug]) en vez de crear rutas nuevas, para no romper links.
- Contenido reproducible: datos en el repositorio (texto público), archivos en Supabase.

**Non-Goals:**
- Traducir contenido al español.
- Reemplazar Constant Contact o importar automáticamente campañas futuras.
- Cambiar /admin más allá de agregar Artículos y los campos nuevos.

## Decisions

1. **/social con pestañas por parámetro (`?type=missions|updates|articles`)** en vez de rutas separadas: una sola página, links que se pueden compartir, y los filtros de país y año se combinan igual. Alternativa: `/social/missions`; descartada porque duplica la lógica de filtros.
2. **Detalles en las rutas existentes.** Las tarjetas de Misiones llevan a `/newsletters/[slug]` y las de Updates a `/blog/[slug]`. El menú marca Social como activo en esas rutas. Alternativa: `/social/[slug]`; descartada porque rompe links ya compartidos y obliga a redirecciones.
3. **Tabla nueva `articles`** (title, authors, journal, year, citation, url, doi, country_codes, status, published_at) con RLS igual a `posts`. Alternativa: guardar artículos como `posts` con categoría; descartada porque no tienen cuerpo ni portada y ensuciarían /blog. Sin columnas `_es`: los títulos de artículos científicos no se traducen.
4. **Columnas nuevas**: `mission_reports.cover_alt_en/_es` (descripción de portada) y `posts.source_url` (link de Constant Contact, solo como fuente interna).
5. **Fecha de los updates** = fecha de envío de la campaña, guardada en `published_at` aunque el post sea borrador. Al publicar desde /admin se conserva (`resolvePublishing` ya respeta un `published_at` existente).
6. **Contenido en `content/social/*.json` + `scripts/social-content.ts`**: el JSON guarda texto y rutas de almacenamiento; el script sube archivos solo si faltan (`--assets <carpeta>`), inserta filas que faltan y nunca sobrescribe (salvo `--force`). Compara por slug y por título/fecha/país para detectar repetidos.
7. **Portadas**: la primera foto buena de cada publicación, recortada y en JPEG de hasta 1600 px; `next/image` genera tamaños por pantalla (AVIF/WebP). Imagen por defecto: `public/images/social/default-cover.jpg` (marca CareWays sobre azul), usada en tarjetas y en la vista previa al compartir.
8. **Menú**: hover y foco muestran un panel con las tres pestañas (CSS `group-hover` y `focus-within`, sin JavaScript extra); en el celular las tres aparecen indentadas bajo Social.
9. **Diseño de /social**: tarjeta destacada grande (foto con velo de marca, titular Newsreader) y luego secciones por año con `CatalogCard`, filtros como "chips" visibles. Elegido por coherencia con /guia: misma tarjeta madre del catálogo y misma jerarquía tipográfica.

## Risks / Trade-offs

- [La vista previa de Vercel usa la base de producción] → todo entra como borrador; la vista previa solo muestra contenido publicado, así que Evelyn verá la sección con lo que publique desde /admin. Para revisar antes de publicar, el panel tiene vista previa de borradores.
- [La migración de base (tabla `articles`) se aplica a producción antes de pasar a main] → es solo aditiva (tabla y columnas nuevas); main la ignora.
- [Fotos de menores con nombre y datos médicos en newsletters] → se mantienen como en la fuente ya publicada, pero quedan listadas para revisión de Evelyn antes de publicar.
- [Fechas inferidas] → se marcan con `date_note` y van a la tabla de revisión.

## Migration Plan

1. Aplicar `supabase/migrations/20261201000005_social.sql` (aditiva).
2. Correr `npm run social:content -- --assets <carpeta>` (sube archivos y filas en borrador).
3. Abrir pull request desde `social`; revisar la vista previa.
4. Rollback: revertir el pull request; las filas en borrador no afectan al sitio. La tabla `articles` puede quedarse sin uso.

## Open Questions

- Video de las misiones para la portada del sitio y color definitivo (Evelyn).
- Dominio definitivo (Rulo).
