# DESIGN.md — CIDS Dental 360

## Dirección Estética
**Clínica Boutique Editorial**: cálida, luminosa, humana y con autoridad médica verificable. Combina la pureza clínica de una base porcelana con campos de color comprometidos inspirados en el uniforme real de la Dra. Nancy Álvarez (teal botánico profundo y ciruela editorial).

## Paleta Semántica
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--surface-porcelain` | `#FBF9F5` | Fondo base principal |
| `--surface-paper` | `#FFFFFF` | Superficies elevadas limpias y campos de formulario |
| `--surface-linen` | `#F2EDE6` | Bandas editoriales suaves y contenedores secundarios |
| `--teal-deep` | `#0B4B49` | Bloques de autoridad médica (Protocolo sistémico, Footer) |
| `--teal-vivid` | `#0F6B68` | Acciones primarias e indicadores activos |
| `--teal-mist` | `#E5F2F0` | Fondos suaves de apoyo en temas preventivos |
| `--plum-deep` | `#442359` | Sección destacada Ortodoncia & Invisalign |
| `--plum-vivid` | `#5B3275` | Acentos secundarios de especialidad |
| `--plum-mist` | `#F3EDF7` | Resaltes suaves de especialidad |
| `--ink-primary` | `#171A1C` | Texto principal sobre fondos claros |
| `--ink-secondary` | `#434A4F` | Texto secundario sobre fondos claros |
| `--ink-on-teal` | `#F8F6F1` / `#CFE6E4` | Texto de alto contraste sobre `--teal-deep` |
| `--ink-on-plum` | `#F8F6F1` / `#E6D9F0` | Texto de alto contraste sobre `--plum-deep` |

## Tipografía
- **Display / Editorial:** `Source Serif 4` (`opsz`, pesos `400`, `500`, `600`, `700`, normal e itálica)
- **Cuerpo / UI:** `Onest` (`400`, `500`, `600`, `700`)
- Medida máxima de lectura: `65ch`; cifras tabulares con `font-variant-numeric: tabular-nums`.

## Reglas de Composición y Accesibilidad
- Sin cintillos ("eyebrows") sobre encabezados `h1`–`h3`.
- Separación por ritmo tipográfico, filetes divisorios de `1px` y campos de color completos (evitando cuadrículas repetitivas de tarjetas idénticas).
- Navegación con pestañas (`role="tablist"`) con indicador de forma (`border-block-end: 3px`) además de color, y contenido oculto buscable con `hidden="until-found"`.
- Acordeón FAQ nativo con `<details>` y modal de privacidad nativo con `<dialog>.showModal()`.
- Todos los controles interactivos cumplen área mínima de `48px` (`52px` en pantallas táctiles `pointer: coarse`) y `:focus-visible` de alto contraste.
