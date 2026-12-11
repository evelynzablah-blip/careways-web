## Why

Evelyn revisó el sitio local (8 dic 2026) y pidió ajustes para que la primera impresión se vea más cuidada y fiel a la marca:

- En la portada, el logo se ve blanco sobre la barra de vidrio y pierde sus colores.
- En Quiénes somos, La necesidad y Nuestro equipo, el título ocupa demasiado espacio y hay demasiado blanco entre bloques: no se cumple el ritmo de la guía /guia.
- La sección Social debe llamarse Novedades (News en inglés).
- Los filtros de Novedades se ven pesados (botones grandes con borde); deben ser sutiles y refinados.
- La cabecera de Novedades es solo texto; debe incluir una foto real de CareWays.

## What Changes

- Barra superior sobre el video de la portada: el logo conserva sus colores originales y el vidrio se aclara lo justo para que el logo y los links se lean bien.
- Encabezado de páginas interiores (`PageHeader`) más compacto: tipografía de la guía (Newsreader), tamaño menor, menos espacio arriba y abajo, y el párrafo largo de La necesidad pasa a ser texto de apoyo, no título.
- Escala de espacios única entre secciones para Quiénes somos, La necesidad, Nuestro equipo y Novedades.
- **BREAKING (solo nombre y ruta, aún no publicado):** Social pasa a llamarse Novedades / News y vive en `/news`. `/social` redirige a `/news`.
- Filtros de Novedades rediseñados: pestañas tipo subrayado, país y año como menús compactos o chips pequeños sin borde grueso.
- Cabecera de Novedades con una foto de la galería, con texto alternativo en español e inglés.

## Capabilities

### New Capabilities
- `brand-header`: logo a color y legibilidad de la barra sobre el video.
- `page-rhythm`: encabezado compacto y espacios consistentes en páginas interiores.
- `news-hub`: nombre Novedades / News, ruta `/news`, filtros sutiles y cabecera con foto.

### Modified Capabilities
- Ninguna en `openspec/specs` (la sección Social aún no se ha archivado; este cambio se apoya en `seccion-social`).

## Impact

- Código: `components/site/Header.tsx`, `components/site/ui.tsx` (PageHeader, Section), `app/[locale]/about`, `the-need`, `team`, `social` (pasa a `news`), `next.config` o `middleware` para la redirección, `messages/en.json`, `messages/es.json`, `components/site/Footer.tsx`.
- Sin cambios en Supabase ni en el contenido.
- Se trabaja en la misma rama `social` y entra en el mismo PR, porque Social todavía no está en producción.
