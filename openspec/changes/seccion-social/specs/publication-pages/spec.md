## ADDED Requirements

### Requirement: Foto y resumen primero
La página de cada newsletter y de cada update SHALL mostrar arriba la portada, el título, la fecha, el país o países y el resumen corto, antes de la historia completa.

#### Scenario: Abrir un update
- **WHEN** el visitante abre un update desde /social
- **THEN** lo primero que ve es la foto, el título, la fecha y el resumen

### Requirement: Lectura cómoda
La historia completa SHALL mostrarse en una columna de ancho cómodo para leer (unos 65 a 75 caracteres por línea en computador) y SHALL ocupar el ancho de la pantalla en el celular sin desbordarse.

#### Scenario: Celular
- **WHEN** la página se abre en un celular de 375 px de ancho
- **THEN** no hay desplazamiento horizontal y las fotos del texto se ajustan al ancho

### Requirement: Descargar el PDF
Cuando la publicación tenga PDF, la página SHALL mostrar un botón visible para descargarlo.

#### Scenario: Newsletter con PDF
- **WHEN** el newsletter tiene PDF
- **THEN** se ve un botón "Download PDF" que abre el archivo guardado en el almacenamiento del sitio

#### Scenario: Sin PDF
- **WHEN** la publicación no tiene PDF
- **THEN** no aparece ningún botón de PDF

### Requirement: Donar y relacionadas al final
Al final de cada publicación SHALL haber un botón para donar y SHALL mostrarse dos o tres publicaciones relacionadas, priorizando las del mismo país y luego las más cercanas en fecha.

#### Scenario: Final de la página
- **WHEN** el visitante llega al final de un newsletter de Guatemala
- **THEN** ve el botón de donar y hasta tres publicaciones relacionadas, primero las de Guatemala

### Requirement: Artículos profesionales como tarjeta
Cada artículo profesional SHALL mostrarse como una tarjeta con título, autores, revista o medio y año. Si tiene link, la tarjeta SHALL abrirlo en una pestaña nueva.

#### Scenario: Artículo con link
- **WHEN** el visitante toca un artículo con link
- **THEN** se abre la publicación original en una pestaña nueva

#### Scenario: Artículo sin link
- **WHEN** el artículo no tiene link
- **THEN** la tarjeta muestra la cita completa y no es un enlace
