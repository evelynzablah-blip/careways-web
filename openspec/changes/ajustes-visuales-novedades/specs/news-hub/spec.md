## ADDED Requirements

### Requirement: Sección Novedades
La sección que antes se llamaba Social SHALL llamarse "Novedades" en español y "News" en inglés, en el menú, el pie de página, el título de la página, las migas de pan y los metadatos. La sección SHALL vivir en la ruta /news.

#### Scenario: Menú
- **WHEN** un visitante abre el sitio en español
- **THEN** el menú muestra Inicio, Quiénes somos, La necesidad, Nuestro equipo, Novedades y Contacto, y Novedades lleva a /es/news

#### Scenario: Inglés
- **WHEN** el visitante cambia a inglés
- **THEN** la entrada dice News y lleva a /en/news

### Requirement: Ruta anterior redirige
Las rutas /social, /en/social y /es/social SHALL redirigir de forma permanente a la ruta /news equivalente, conservando los filtros de la dirección.

#### Scenario: Link viejo con filtro
- **WHEN** alguien abre /es/social?type=missions&country=GT
- **THEN** llega a /es/news?type=missions&country=GT

### Requirement: Filtros sutiles
Los filtros de Novedades SHALL verse ligeros: pestañas de tipo con subrayado en la activa, y país y año como chips pequeños sin borde grueso, en una sola fila que en celular se desliza de lado. SHALL existir un enlace "Limpiar filtros" cuando hay un filtro activo. Los filtros SHALL seguir funcionando con teclado y SHALL marcar el activo para lectores de pantalla.

#### Scenario: Altura de los filtros
- **WHEN** se abre /es/news en computador
- **THEN** pestañas, país y año juntos ocupan como máximo 140 px de alto

#### Scenario: Limpiar
- **WHEN** el visitante tiene un país y un año elegidos y pulsa "Limpiar filtros"
- **THEN** vuelve a ver todas las publicaciones del tipo elegido

### Requirement: Cabecera con foto
La cabecera de Novedades SHALL incluir una foto real de CareWays de la galería del sitio, con texto alternativo en español y en inglés, sin pixelarse.

#### Scenario: Computador
- **WHEN** se abre /es/news en 1280 px
- **THEN** la foto aparece junto al título y no se muestra más grande que su tamaño original

#### Scenario: Celular
- **WHEN** se abre en 375 px
- **THEN** la foto aparece arriba o abajo del título, recortada en forma horizontal, y los filtros quedan visibles al bajar un poco
