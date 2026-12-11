# Tasks

## 1. Logo a color en la portada

- [x] 1.1 En `components/site/Header.tsx` quitar `brightness-0 invert` del logo sobre el video; verificar en /es que el logo se ve a color
- [x] 1.2 Cambiar el vidrio sobre el video a claro (`bg-white/75`, `backdrop-blur-md`, borde `white/40`) y los links y el selector EN / ES a navy; verificar contraste AA sobre el cuadro más claro y el más oscuro del video
- [x] 1.3 Revisar la transición al bajar (sin saltos de color) y el menú del celular; verificar en 1280 px y 375 px con capturas
- [x] 1.4 (No hizo falta: el vidrio claro pasa el contraste) Si el vidrio claro no convence, dejar lista la alternativa B (barra oscura con el logo en pastilla blanca) y anotarla en la Bitácora como decisión para Evelyn

## 2. Encabezados compactos y ritmo

- [x] 2.1 Rediseñar `PageHeader` en `components/site/ui.tsx`: título `cw-display` 36 a 48 px, texto de apoyo `max-w-2xl`, espacio `pt-10 pb-8 md:pt-14 md:pb-10`, prop opcional `media` para foto
- [x] 2.2 Ajustar `Section` a `py-12 md:py-16` y la primera sección tras el encabezado a `pt-0`; revisar que la portada y /guia no cambien de forma no deseada
- [x] 2.3 La necesidad: H1 "La necesidad" / "The need" y el párrafo de la OMS como texto de apoyo, sin cambiar la redacción (textos en `messages/*.json`)
- [x] 2.4 Quiénes somos: llevar su encabezado propio al mismo estilo y escala; verificar que la foto y los botones siguen alineados
- [x] 2.5 Nuestro equipo: quitar el bloque vacío entre el encabezado y las fotos; verificar que las primeras fotos se ven en 1280 x 800 sin bajar
- [x] 2.6 Medir en las cuatro páginas, en 1280 px y 375 px, que ningún espacio vacío supera la escala; guardar capturas antes y después

## 3. Social pasa a Novedades / News

- [x] 3.1 Mover `app/[locale]/social` a `app/[locale]/news` y actualizar todos los links internos (menú, pie, migas de pan, tarjetas, "volver a")
- [x] 3.2 Cambiar textos en `messages/es.json` ("Novedades") y `messages/en.json` ("News"): menú, título, metadatos y migas de pan; las sub entradas Misiones, Updates y Artículos no cambian
- [x] 3.3 Redirección permanente de `/social`, `/en/social` y `/es/social` a `/news` conservando los filtros; verificar con `curl -I`
- [x] 3.4 Actualizar `openspec/changes/seccion-social` donde dice Social y /social para que el plan anterior no contradiga este

## 4. Filtros sutiles

- [x] 4.1 Pestañas de tipo como texto con subrayado aqua en la activa y conteo pequeño en gris, con `aria-current`
- [x] 4.2 País y año como chips pequeños (`h-8`, 13 px, fondo suave, sin borde; activo en navy) en una fila con etiqueta discreta
- [x] 4.3 En celular, cada fila se desliza de lado sin cortar chips y sin desplazamiento de la página
- [x] 4.4 Enlace "Limpiar filtros" visible solo con filtros activos
- [x] 4.5 Verificar que todo el bloque mide 140 px o menos en computador y que se usa con teclado (Tab y Enter)

## 5. Cabecera de Novedades con foto

- [x] 5.1 Buscar la foto más grande disponible: primero versiones en alta resolución en Supabase `media/`, luego la galería (`surgery-team-camera.jpg`, 500 px); anotar en la Bitácora cuál se usó
- [x] 5.2 Cabecera en dos columnas en computador (texto y foto en tarjeta redondeada, máximo 480 px) y foto horizontal de 200 px de alto arriba en celular
- [x] 5.3 Texto alternativo en español y en inglés en `messages/*.json`, describiendo la foto sin nombres de pacientes
- [x] 5.4 Verificar que la foto no se ve pixelada en 1280 px y que se carga con `priority` y `sizes` correctos

## 6. Verificación y entrega

- [x] 6.1 `npm run lint` y `npm run build` pasan
- [x] 6.2 Revisión local en 1280 px y 375 px de: portada, /about, /the-need, /team, /news con cada pestaña y filtro, un newsletter, un update, /newsletters, /blog y la redirección de /social
- [ ] 6.3 Un commit por grupo (1 a 5) en la rama `social`, sin rayas largas ni medias en los mensajes
- [ ] 6.4 Actualizar la Bitácora: hecho, decisiones (vidrio claro, ruta /news, foto elegida) y próximo paso
- [ ] 6.5 Terminado cuando: todo lo anterior pasa y Evelyn ve los cambios en la vista previa de Vercel
