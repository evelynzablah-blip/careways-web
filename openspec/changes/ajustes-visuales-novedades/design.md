## Context

El sitio usa la guía "Profundidad clínica" (/guia): Newsreader para títulos (`cw-display`), Public Sans para texto, navy `#0b1f3a` y primario `#1f406f`, aqua `#85f0d4`, amarillo solo para Donar. La barra superior es una píldora de vidrio; sobre el video de la portada hoy usa `bg-white/[0.06]` y pinta el logo de blanco con `brightness-0 invert`.

`PageHeader` (components/site/ui.tsx) usa Public Sans extra negrita, `text-5xl`, `py-20`, y luego cada `Section` agrega `py-20`. Resultado: entre el título y el contenido quedan casi 300 px vacíos. La necesidad pone un párrafo de 40 palabras como H1.

Las fotos de la galería (`public/images/site/*`) miden 500 x 500 px. Sirven para una foto en tarjeta, no para un fondo a todo lo ancho.

## Goals / Non-Goals

**Goals:** logo a color legible; encabezados compactos y con la tipografía de la guía; ritmo de espacios uniforme; Novedades con nombre nuevo, filtros sutiles y foto en la cabecera; todo perfecto en celular.

**Non-Goals:** rediseñar la portada completa, cambiar contenido o textos de las páginas, cambiar colores de marca.

## Decisions

1. **Logo a color sobre el video.** Sobre la portada la barra pasa a vidrio claro (`bg-white/75`, `backdrop-blur-md`, borde `white/40`) con links en navy. Así el logo original (navy, azul y amarillo) tiene contraste AA. Alternativa descartada: logo a color sobre vidrio oscuro (navy sobre video oscuro no se lee). Alternativa B, por si Evelyn prefiere la barra oscura: logo a color dentro de una pastilla blanca pequeña.
2. **PageHeader compacto.** Título con `cw-display`, `text-[2.25rem] md:text-[3rem]`, `leading-[1.1]`, ancho máximo 20 a 24 caracteres por línea en títulos cortos y `max-w-2xl` para el texto de apoyo. Espacio `pt-10 pb-8 md:pt-14 md:pb-10`. Prop nueva `media` para una foto opcional a la derecha.
3. **La necesidad.** H1 corto ("La necesidad" / "The need") y el párrafo de la OMS como texto de apoyo en tamaño `text-xl`. No se cambia la redacción.
4. **Escala de espacios.** `Section` usa `py-12 md:py-16` por defecto, y la primera sección después del encabezado usa `pt-0`. Una sola escala evita los saltos de 80 y 160 px.
5. **Nombre y ruta.** Etiqueta "Novedades" en español y "News" en inglés; ruta `/news` para ambos idiomas (el sitio usa las mismas rutas en los dos idiomas). `/social` y `/es/social` redirigen con 308 a `/news` conservando `?type`, `country` y `year`. Las sub entradas del menú no cambian: Misiones, Updates y Artículos (los nombres no se traducen, regla de CLAUDE.md).
6. **Filtros sutiles.** Pestañas como texto con subrayado aqua en la activa y conteo en gris pequeño. País y año en una sola fila de chips pequeños (`h-8 text-[13px]`, fondo `surface-container`, sin borde; activo en navy con texto blanco). En celular la fila se desliza de lado en vez de ocupar varias líneas. Se agrega "Limpiar filtros" cuando hay alguno activo.
7. **Foto en la cabecera de Novedades.** Cabecera en dos columnas: texto a la izquierda y la foto en tarjeta redondeada a la derecha (máximo 480 px), así la foto de 500 px se ve nítida. Primera opción: `surgery-team-camera.jpg` (la foto principal de la galería). Si hay una versión más grande en Supabase (`media/social/...`), se usa esa. En celular la foto va arriba, más baja (alto 200 px, recorte centrado).

## Risks / Trade-offs

- Vidrio claro sobre el video cambia el aspecto de la portada → se prueba con capturas en 1280 px y 375 px antes de decidir; la alternativa B queda lista.
- Fotos de 500 px se ven suaves en pantallas retina → se limita el tamaño a 480 px y se anota en la Bitácora pedir originales en alta resolución.
- Cambiar la ruta a `/news` → como Social nunca se publicó, no hay links externos rotos; la redirección cubre los links internos viejos.
