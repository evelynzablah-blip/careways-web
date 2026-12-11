## ADDED Requirements

### Requirement: Todo entra como borrador
Todo contenido subido por scripts SHALL entrar con estado borrador. Solo una persona con acceso a /admin SHALL poder publicarlo.

#### Scenario: Subida inicial
- **WHEN** se corre el script de contenido
- **THEN** las filas nuevas quedan en borrador y no aparecen en el sitio público

### Requirement: Sin duplicados
El script de contenido SHALL poder correrse varias veces sin crear duplicados ni sobrescribir cambios hechos en /admin. Antes de subir, SHALL comparar cada publicación con la base por dirección, título, fecha y país.

#### Scenario: Segunda corrida
- **WHEN** el script se corre dos veces seguidas
- **THEN** la segunda vez no crea filas ni archivos nuevos y lo informa

#### Scenario: Newsletter que ya existe
- **WHEN** un newsletter de 2018 ya está en la base
- **THEN** el script lo salta y lo reporta como repetido

### Requirement: Archivos en el almacenamiento
Los PDFs SHALL guardarse en el bucket `documents` y las imágenes en el bucket `media` de Supabase. El repositorio MUST NOT contener PDFs ni fotos de publicaciones.

#### Scenario: Revisión del repositorio
- **WHEN** se revisa el pull request
- **THEN** no hay archivos PDF ni fotos de publicaciones en el código

### Requirement: Datos fieles a la fuente
Título, fecha, país, resumen y puntos clave SHALL salir de la fuente. Lo que la fuente no dice SHALL quedar vacío y anotado para revisión. Las columnas en español SHALL quedar vacías cuando la fuente está en inglés.

#### Scenario: Fecha desconocida
- **WHEN** un PDF no tiene fecha impresa
- **THEN** se usa la mejor evidencia disponible, se marca con una nota de fecha y queda en la lista para que Evelyn revise

### Requirement: Artículos profesionales en /admin
El panel /admin SHALL permitir ver, editar, publicar y despublicar artículos profesionales (título, autores, revista o medio, año, link y país).

#### Scenario: Publicar un artículo
- **WHEN** Evelyn abre un artículo en borrador en /admin y pulsa Publicar
- **THEN** el artículo aparece en la pestaña Artículos de /social
