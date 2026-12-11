## ADDED Requirements

### Requirement: Entrada Social en el menú
El menú principal SHALL mostrar, en este orden: Home, About, Necesidad, Equipo, Social y Contacto. Social SHALL llevar a /social.

#### Scenario: Menú en computador
- **WHEN** un visitante abre cualquier página en una pantalla ancha
- **THEN** ve las seis entradas en ese orden y Social lleva a /social

#### Scenario: Pestañas al pasar el mouse
- **WHEN** el visitante pasa el mouse o el foco del teclado sobre Social
- **THEN** aparecen Misiones, Updates y Artículos sin necesidad de hacer clic

#### Scenario: Menú en el celular
- **WHEN** el visitante abre el menú en el celular
- **THEN** ve Social con Misiones, Updates y Artículos ya visibles debajo, sin otro menú que desplegar

### Requirement: Páginas fuera del menú siguen funcionando
Las rutas /newsletters, /blog, sus páginas de detalle, /what-we-do y /how-we-do-it SHALL seguir respondiendo y SHALL estar enlazadas desde el pie de página.

#### Scenario: Link antiguo
- **WHEN** alguien abre /en/newsletters/issue-1 o /en/blog
- **THEN** la página carga sin error

### Requirement: Pestañas de Social
La página /social SHALL mostrar pestañas visibles Todo, Misiones, Updates y Artículos, y cada pestaña SHALL tener su propia dirección para poder compartirla.

#### Scenario: Elegir una pestaña
- **WHEN** el visitante toca Updates
- **THEN** solo ve updates e historias, y la dirección de la página indica la pestaña

### Requirement: Lo más reciente arriba
/social SHALL mostrar primero, en grande, la publicación más reciente de la vista actual, y después el resto agrupado por año, del más nuevo al más antiguo.

#### Scenario: Orden por año
- **WHEN** hay publicaciones de 2026, 2025 y 2018
- **THEN** la más reciente aparece destacada arriba y debajo hay títulos de año 2026, 2025 y 2018 en ese orden

### Requirement: Filtros visibles
/social SHALL ofrecer filtros visibles (sin menús que desplegar) por país y por año, combinables con la pestaña elegida.

#### Scenario: Filtrar por país
- **WHEN** el visitante elige Guatemala en la pestaña Misiones
- **THEN** solo ve misiones con Guatemala y puede quitar el filtro con un toque

#### Scenario: Sin resultados
- **WHEN** la combinación de filtros no tiene publicaciones
- **THEN** la página lo dice con un mensaje claro y un enlace para quitar los filtros

### Requirement: Solo contenido publicado
/social SHALL mostrar solo publicaciones con estado publicado. Los borradores MUST NOT aparecer en el sitio público.

#### Scenario: Borrador
- **WHEN** una publicación está en borrador
- **THEN** no aparece en /social, /newsletters ni /blog
