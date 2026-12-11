## ADDED Requirements

### Requirement: Tarjetas con portada
Cada tarjeta de misión y de update SHALL mostrar portada, título, fecha, país y resumen.

#### Scenario: Tarjeta completa
- **WHEN** una misión publicada tiene portada
- **THEN** su tarjeta en /social muestra la portada, el título, la fecha, el país y el resumen

### Requirement: Imagen por defecto
Cuando una publicación no tenga portada, el sitio SHALL mostrar una imagen de CareWays por defecto, tanto en la tarjeta como al compartir el link.

#### Scenario: Sin portada
- **WHEN** un newsletter no tiene portada
- **THEN** su tarjeta muestra la imagen de CareWays y nunca un espacio vacío

### Requirement: Descripción de imágenes
Toda portada SHALL tener texto alternativo. Si la fuente no permite describirla, SHALL usarse el título de la publicación.

#### Scenario: Lector de pantalla
- **WHEN** una persona usa un lector de pantalla en /social
- **THEN** cada portada se anuncia con su descripción

### Requirement: Imágenes rápidas en el celular
Las portadas SHALL servirse en el tamaño adecuado a cada pantalla y en formato moderno, y solo la portada destacada SHALL cargarse con prioridad.

#### Scenario: Celular con datos lentos
- **WHEN** /social se abre en un celular
- **THEN** las imágenes que no están en pantalla se cargan al acercarse y ninguna descarga el original de tamaño completo

### Requirement: Vista previa al compartir
Al compartir el link de una publicación (WhatsApp, Facebook, LinkedIn, correo), la vista previa SHALL mostrar la portada, el título y el resumen.

#### Scenario: Compartir un newsletter
- **WHEN** se pega el link de un newsletter en WhatsApp
- **THEN** aparece su portada, su título y su resumen

#### Scenario: Compartir /social
- **WHEN** se comparte el link de /social
- **THEN** aparece la imagen de CareWays con el título y la descripción de la sección
