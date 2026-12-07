# Changelog

Todos los cambios notables de este proyecto se documentarán en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/),
y este proyecto sigue [Semantic Versioning](https://semver.org/lang/es/).

---

## [1.13.0] - 2026-12-07

### Agregado

- Los 21 iconos de Lucide (lucide-static 0.575.0) que el CRM (PlaytopiaFront) dibujaba a mano y la 1.12.0 no traía, para que el CRM deje de tener iconos sueltos (`Icons.tsx`, `pendingIcons.tsx` y los SVG en línea de sus pantallas):
  - `IconLoArchive`, `IconLoArrowUpDown`, `IconLoAtSign`, `IconLoBadgeCheck`, `IconLoCircleArrowRight`, `IconLoClipboard`, `IconLoCloudUpload`, `IconLoEllipsisVertical`, `IconLoEuro`, `IconLoFlaskConical`, `IconLoFunnel`, `IconLoHourglass`, `IconLoLanguages`, `IconLoLayers`, `IconLoLoaderCircle`, `IconLoPencil`, `IconLoPrinter`, `IconLoSquarePen`, `IconLoTag` e `IconLoWarehouse`.
  - El que en lucide-static es un alias: `IconLoCircleHelp` (`circle-question-mark`).

## [1.12.0] - 2026-10-29

### Agregado

- Los tres iconos de la ficha de una clase del prototipo de la app de alumnos (Playtopia Evolution, `DetailSections.tsx`), que el prototipo dibujaba a mano porque Lucide no los tiene:
  - `IconWhistle`: el silbato del título «Esta sesión» (trazo).
  - `IconCourtTop`: la pista vista desde arriba, la de la cajita de la pista (trazo). No sustituye a `IconCourt`, que es otro dibujo (relleno y en perspectiva).
  - `IconLevelBars`: las cuatro barras de nivel de «Nivel del grupo» (relleno).

## [1.11.0] - 2026-10-14

### Agregado

- Los 48 iconos de Lucide (lucide-static 0.575.0) que usan las pantallas del prototipo de la app de alumnos (Playtopia Evolution) y que la 1.10.0 no traía, con el nombre de lucide-react que usa el prototipo:
  - `IconLoBan`, `IconLoBanknote`, `IconLoBookmark`, `IconLoBookmarkCheck`, `IconLoCake`, `IconLoCalendarClock`, `IconLoCalendarPlus`, `IconLoCircleDot`, `IconLoCoins`, `IconLoCreditCard`, `IconLoEye`, `IconLoEyeOff`, `IconLoGauge`, `IconLoGift`, `IconLoGraduationCap`, `IconLoImageOff`, `IconLoInfo`, `IconLoLayoutGrid`, `IconLoLifeBuoy`, `IconLoMaximize2`, `IconLoMedal`, `IconLoMegaphone`, `IconLoMenu`, `IconLoMinus`, `IconLoMoon`, `IconLoNewspaper`, `IconLoPin`, `IconLoReceipt`, `IconLoRefreshCw`, `IconLoRepeat`, `IconLoRotateCcw`, `IconLoSchool`, `IconLoScrollText`, `IconLoSettings2`, `IconLoShare2`, `IconLoShieldAlert`, `IconLoShieldCheck`, `IconLoSignal`, `IconLoSun`, `IconLoSwords`, `IconLoThumbsUp`, `IconLoTicket`, `IconLoUserPlus` e `IconLoWallet`.
  - Los que en lucide-static son un alias: `IconLoAlertCircle` (`circle-alert`), `IconLoBarChart3` (`chart-column`), `IconLoFileCheck2` (`file-check-corner`) e `IconLoXCircle` (`circle-x`).
  - Fuera queda `Instagram`, que el prototipo usa en Contacto: es un logo de marca de Meta y Lucide lo da por obsoleto.
- `npm run add:lucide -- <Nombre> …` (`scripts/add-lucide-icons.mjs`): copia los SVG de Lucide a partir de sus nombres de lucide-react, resolviendo los alias, que hasta ahora se buscaban a mano en cada versión. La regla vive en `scripts/lib/lucide.mjs`, con sus tests.
- `lucide-static` 0.575.0 como `devDependency` fijada: la versión de la que salen los `icon-lo-*` queda escrita en el repositorio.

## [1.10.0] - 2026-10-04

### Agregado

- Los 4 iconos de Lucide (lucide-static 0.575.0) que usan las pantallas del prototipo final de Playtopia Pro y que la 1.9.0 no traía: `IconLoBarChart2` (`chart-no-axes-column`; `bar-chart-2` es su nombre en lucide-react, el que usa el prototipo), `IconLoCalendarOff`, `IconLoCopy` e `IconLoLogOut`.
- `IconLoFrown` e `IconLoSmile` (lucide-static 0.575.0), para la valoración de la clase del prototipo («Floja», «Bien»; «Genial» es `IconLoFlame`, que ya estaba), con sus SVG tal como vienen de Lucide.

### Corregido

- El generador perdía el trazo de los SVG que lo traen en el `<svg>` raíz, como los de Lucide: la raíz del componente va con `fill="none"` y sin trazo, así que el icono salía vacío. Ahora lo reparte a cada forma que no tenga el suyo (`stroke`, `stroke-width`, `stroke-linecap`, `stroke-linejoin`), como ya hacía con el relleno. Ningún icono publicado lo tenía en la raíz: no cambia ninguno.
- Un test de integridad comprueba que cada forma de cada componente generado, React y React Native, tiene trazo o relleno.
  - Los que solo usan los componentes genéricos de shadcn del prototipo (`Circle`, `Minus`, `MoreHorizontal`, `GripVertical`, `PanelLeft`) siguen fuera, como en la 1.9.0.

---

## [1.9.0] - 2026-09-26

### Agregado

- 2 iconos de biometría de Lucide (lucide-static 0.575.0) para Playtopia Pro: `IconLoScanFace` (`scan-face`) e `IconLoFingerprint` (`fingerprint-pattern`; `fingerprint` es su alias en Lucide).
- Los 24 iconos del prototipo de Playtopia Pro que faltaban (lucide-static 0.575.0), para no tener que publicar una versión por cada pantalla: los 22 que usan sus pantallas y que la 1.8.0 no traía, más `IconLoChevronDown` e `IconLoChevronUp` para desplegables y secciones plegables.
  - `IconLoActivity`, `IconLoArrowLeft`, `IconLoArrowRightLeft`, `IconLoBriefcase`, `IconLoBuilding2`, `IconLoCalendar`, `IconLoCamera`, `IconLoCompass`, `IconLoHistory`, `IconLoLibrary`, `IconLoMail`, `IconLoMap`, `IconLoPhone`, `IconLoSend`, `IconLoSquare`, `IconLoTrendingDown`, `IconLoUndo2`, `IconLoWaves`, `IconLoChevronDown` e `IconLoChevronUp`.
  - Con el nombre de lucide-react que usa el prototipo, aunque en lucide-static sea un alias: `IconLoAlertTriangle` (`triangle-alert`), `IconLoCheckCircle2` (`circle-check`), `IconLoFileEdit` (`file-pen`) e `IconLoWand2` (`wand-sparkles`).
  - Los que solo usan los componentes genéricos de shadcn del prototipo (`Circle`, `Minus`, `MoreHorizontal`, `GripVertical`, `PanelLeft`) no se añaden: la app nativa tiene los suyos.

---

## [1.8.0] - 2026-09-26

### Agregado

- 45 iconos de trazo fino de Lucide (lucide-static 0.575.0) para Playtopia Pro, con el prefijo `lo` para distinguirlos: ficheros `icon-lo-*.svg` y componentes `IconLo*` (p. ej. `IconLoHome`, `IconLoCalendarDays`, `IconLoTrash2`). No sustituyen a ningún icono existente.
- `THIRD_PARTY_NOTICES.md` con el aviso de licencia ISC de Lucide, incluido en el paquete.
- Test que falla si un SVG trae un color fijo en lugar de `currentColor` (con una lista de excepciones justificadas).
- Test que comprueba que `main`, `module`, `types` y cada ruta de `exports` existen en `dist`.
- Prop `strokeWidth` en los iconos de un solo grosor: el generador sube el `stroke-width` común de las formas al `<svg>` raíz como valor por defecto. Aplica a los 45 `IconLo*`, `IconHome`, `IconOvalClose` e `IconSchedule`; el aspecto por defecto no cambia.

### Corregido

- `exports`, `main` y `module` apuntaban a ficheros inexistentes (`index.cjs`) o al formato equivocado: `import` ahora resuelve `index.mjs` (ESM), `require` resuelve `index.js` (CommonJS) y `types` va primero.
- `IconHome` tenía el trazo fijo en `#222`: ahora usa `currentColor` y cambia con la prop `color`.

### Cambiado

- La regla de nombres (`scripts/lib/naming.mjs`) y las rutas (`scripts/lib/paths.mjs`) se definen una sola vez y las comparten el generador, `fix-svg-fills` y los tests.
- El onboarding documenta `fix-svg-fills.mjs` (arreglo retroactivo, fuera del build) y `generate-logo-base64.mjs`.

## [1.0.0] - 2026-04-03

### Agregado

- Estructura inicial del proyecto.
- Soporte para React (web/Next.js) y React Native (Expo).
- Script de generación automática de componentes desde SVG.
- Optimización de SVGs con SVGO.
- Build con tsup (ESM + CJS + tipos).
- Tests con Vitest + Testing Library.
- Tests de integridad automáticos.
- Icono de ejemplo: `IconHome`.
