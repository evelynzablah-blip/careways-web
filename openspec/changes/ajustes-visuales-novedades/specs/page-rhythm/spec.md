## ADDED Requirements

### Requirement: Encabezado compacto en páginas interiores
Quiénes somos, La necesidad, Nuestro equipo y Novedades SHALL usar el mismo encabezado: título corto con la tipografía de títulos de la guía (Newsreader), de 36 px en celular a 48 px en computador, y texto de apoyo de máximo 2 a 3 líneas en computador.

#### Scenario: La necesidad
- **WHEN** un visitante abre /es/the-need
- **THEN** el título es "La necesidad" y el párrafo de la Organización Mundial de la Salud aparece debajo como texto de apoyo, con la misma redacción

#### Scenario: Primera pantalla útil
- **WHEN** se abre cualquiera de esas cuatro páginas en una pantalla de 1280 x 800
- **THEN** el título, el texto de apoyo y el inicio del contenido (primeras tarjetas o primer bloque) se ven sin bajar

### Requirement: Ritmo de espacios consistente
Las páginas interiores SHALL usar una sola escala de espacios: 48 px en celular y 64 px en computador entre secciones, y el contenido SHALL empezar inmediatamente después del encabezado sin un bloque vacío intermedio.

#### Scenario: Nuestro equipo
- **WHEN** un visitante abre /es/team en computador
- **THEN** el espacio entre el texto de apoyo y la primera foto del equipo es de 64 px o menos

#### Scenario: Celular
- **WHEN** se abren las cuatro páginas en 375 px
- **THEN** ningún espacio vacío entre bloques supera 48 px y no hay desplazamiento horizontal
