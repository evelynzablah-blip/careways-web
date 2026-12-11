# Tasks

## 0. Arreglos que bloquean (Fase 0)

- [x] 0.1 Apuntar `content/seed/reports.ts` y el PDF de donación de insumos a los archivos que ya están en Supabase; verificar que `/donate` enlaza un PDF que existe
- [x] 0.2 Hacer que `npm run migrate` no vuelva a subir PDFs existentes y meta los newsletters 1 a 9 como borrador; verificar con `npm run build`
- [x] 0.3 Correr `npm run migrate` en producción (necesita visto bueno de Evelyn: llena Equipo, mapa y patrocinadores en vivo); verificar que /en/team muestra el equipo
- [ ] 0.4 Crear el usuario administrador de Evelyn (necesita a Evelyn para su contraseña); verificar que entra a /admin

## 1. Fase 1: Juntar el contenido

- [x] 1.1 Migración `20261201000005_social.sql` (tabla `articles`, `mission_reports.cover_alt_*`, `posts.source_url`) aplicada a Supabase; verificar columnas con una consulta
- [x] 1.2 Inventario de PDFs y campañas con tema, país, fecha y tipo; verificar que cada archivo de `NewsLetters copy` y cada campaña tiene decisión (subir, saltar o revisar)
- [x] 1.3 `content/social/*.json` con newsletters, updates y artículos (título, fecha, país, resumen, puntos clave, portada, alt); verificar que no hay rayas largas ni medias con una búsqueda
- [x] 1.4 `scripts/social-content.ts` (sube PDFs a `documents/social/`, imágenes a `media/social/`, filas en borrador, sin duplicar); verificar corriéndolo dos veces: la segunda no crea nada
- [x] 1.5 Panel /admin de Artículos (lista, editar, publicar) y campo de descripción de portada en newsletters; verificar con `npm run build`
- [x] 1.6 Terminado cuando: todas las publicaciones nuevas están en Supabase como borrador, con portada, y la tabla de contenido está en la Bitácora

## 2. Fase 2: Navegación Social

- [x] 2.1 Menú Home, About, Necesidad, Equipo, Social, Contacto con panel al pasar el mouse y sub-entradas visibles en el celular; verificar en 1280 px y 375 px
- [x] 2.2 Página /social con pestañas Todo, Misiones, Updates y Artículos por parámetro; verificar que cada pestaña carga
- [x] 2.3 Pie de página con links a Qué hacemos, Cómo lo hacemos, Newsletters y Blog; verificar que /newsletters, /blog y sus detalles cargan
- [x] 2.4 Terminado cuando: lint y build pasan y las rutas de la verificación cargan sin errores

## 3. Fase 3: Imágenes y vista previa

- [x] 3.1 Tarjetas con portada, título, fecha, país y resumen, agrupadas por año; verificar en /social
- [x] 3.2 Imagen de CareWays por defecto (`public/images/social/default-cover.jpg`) en tarjetas sin portada y al compartir
- [x] 3.3 Metadatos Open Graph y Twitter con portada, título y resumen en newsletters, updates y /social; verificar las etiquetas `og:image` en el HTML
- [x] 3.4 Terminado cuando: ninguna tarjeta queda sin imagen y todas las imágenes tienen alt

## 4. Fase 4: UX/UI de Social

- [x] 4.1 /social: destacada grande arriba, filtros visibles por país y año, grupos por año; verificar en celular
- [x] 4.2 Detalle de newsletter y update: foto y resumen primero, historia con ancho cómodo, botón de PDF, botón de donar y 2 a 3 relacionadas; verificar con una publicación de cada tipo
- [x] 4.3 Revisión en 375 px: sin desplazamiento horizontal, botones de al menos 44 px
- [x] 4.4 Terminado cuando: lint, build y la verificación local pasan y la Bitácora explica el diseño elegido

## 5. Entrega

- [ ] 5.1 Subir la rama `social`, abrir un pull request y esperar la vista previa de Vercel; verificar que la vista previa responde 200 en /en/news

## Workflow follow-up

- Después de que Evelyn apruebe y Rulo revise: pasar a main y archivar el change con `openspec archive seccion-social`.

> Nota (10 dic 2026): Social se renombró a Novedades / News y vive en /news. Ver el change `ajustes-visuales-novedades`. La 0.4 sigue pendiente: necesita a Evelyn.
