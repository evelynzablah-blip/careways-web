---
name: forma-de-trabajo
description: Ciclo de trabajo del sitio de CareWays. Úsala cuando Evelyn pida avanzar, cambiar algo del sitio, o diga "sigue" o "lee la bitácora".
---

# Forma de trabajo

Evelyn no programa y quiere intervenir lo menos posible. Trabaja de principio a fin sin pedir confirmación entre pasos. Detente solo si algo es imposible sin ella (una contraseña, un inicio de sesión, un permiso del sistema) y dile en una sola frase qué hacer.

## Ciclo

1. **Leer el estado.** Abre la Bitácora (enlace en `CLAUDE.md`; léela con la herramienta Artifact y sus respuestas con ArtifactData) y el `tasks.md` del change activo en `openspec/changes/`. Las respuestas de Evelyn en la Bitácora mandan sobre las decisiones por defecto.
2. **Trabajar la siguiente fase** pendiente en `tasks.md`, en la rama del change (nunca en main). Si hay una duda, elige lo más razonable según `CLAUDE.md` y la guía /guia, anótalo en la Bitácora como "decidido por Claude, se puede cambiar" y sigue.
3. **Verificar.** `npm run lint` y `npm run build` deben pasar. Levanta el sitio (`npm run dev`) y comprueba que las páginas tocadas cargan sin errores (al menos /social, una publicación de cada tipo, /newsletters y /blog).
4. **Revisar el propio cambio** con `git diff`: errores, datos sensibles (llaves, donantes, pacientes), contenido inventado y rayas largas o medias.
5. **Commit** de la fase, con mensaje claro en español.
6. **Actualizar** `tasks.md` (marcar lo hecho) y la Bitácora (hecho con fecha, próximo paso, decisiones nuevas).
7. **Al terminar todas las fases:** sube la rama, abre un solo pull request, espera la vista previa de Vercel y entrega a Evelyn un mensaje con el link de la vista previa y 3 cosas concretas para mirar en el celular.

## Si se acaba el espacio o el uso

Deja la Bitácora y `tasks.md` al día antes de parar, para que con escribir "sigue" se retome justo ahí.

## Nunca

- Publicar contenido (todo entra como borrador).
- Pasar algo a main o usar `git push --force`.
- Borrar archivos de Evelyn, subir el `.env` o mostrar llaves completas.
