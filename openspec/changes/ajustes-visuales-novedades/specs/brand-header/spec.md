## ADDED Requirements

### Requirement: Logo con sus colores originales
La barra superior SHALL mostrar el logo de CareWays con sus colores originales en todas las páginas, también sobre el video de la portada. El logo NUNCA SHALL pintarse de blanco ni con filtros que cambien su color.

#### Scenario: Portada al abrir
- **WHEN** un visitante abre /es o /en y la barra está sobre el video
- **THEN** el logo se ve en navy, azul y amarillo, igual que en el resto del sitio

#### Scenario: Al bajar en la página
- **WHEN** el visitante baja y la barra deja el video
- **THEN** el logo no cambia de color

### Requirement: Barra legible sobre el video
Sobre el video, la barra SHALL conservar el efecto de vidrio y SHALL dar contraste de al menos 4.5 a 1 entre el fondo de la barra y los links del menú.

#### Scenario: Contraste del menú
- **WHEN** se revisa la barra sobre el cuadro más oscuro y el más claro del video
- **THEN** los links y el selector EN / ES se leen sin esfuerzo y pasan el contraste AA

#### Scenario: Celular
- **WHEN** se abre la portada en un celular de 375 px
- **THEN** el logo a color y el botón del menú se ven completos y legibles
