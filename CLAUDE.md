# CareWays web: reglas para Claude

Sitio de CareWays Collaborative (Next.js + Supabase, publicado en Vercel). Diseño: página /guia.

## Cómo hablarle a Evelyn
- Evelyn no programa. Resúmenes en español sencillo, diciendo dónde pasó cada cosa: en su computadora, en GitHub, en Vercel o en Supabase.
- Nunca uses rayas largas ni medias en ningún texto (código, contenido, commits, mensajes). Usa coma, punto o dos puntos.

## Flujo de trabajo
- Trabajo en ramas con pull request y vista previa de Vercel. Nada pasa a main sin aprobación de Evelyn y revisión de Rulo.
- Antes de subir: `npm run lint` y `npm run build` deben pasar.
- Planes en OpenSpec (`openspec/`). Estado en la Bitácora. Ciclo de trabajo en la skill `forma-de-trabajo`.

## Seguridad (repositorio público)
- Nunca secretos, llaves, datos de donantes o pacientes en el código.
- PDFs e imágenes van al almacenamiento de Supabase (buckets `documents` y `media`), no al repositorio.
- El `.env` nunca se sube y las llaves nunca se muestran completas.
- La llave de servicio (`SUPABASE_SERVICE_ROLE_KEY`) nunca lleva el prefijo `NEXT_PUBLIC_`.

## Contenido
- Contenido nuevo entra como borrador; Evelyn publica desde /admin.
- No inventar datos: lo que no está en la fuente queda vacío y se anota.
- No traducir automáticamente: las columnas en español quedan vacías y el sitio muestra el inglés. Los nombres no se traducen ("Newsletter" no es "Boletín informativo").

## Archivos de Evelyn
- No crear archivos ni carpetas en las carpetas personales de Evelyn ni reorganizarlas.
- Scripts de ayuda en `scripts/` del proyecto; los temporales se borran al terminar.
- Node está en `~/.local/node/bin` (agregarlo al PATH si `node` no aparece).
