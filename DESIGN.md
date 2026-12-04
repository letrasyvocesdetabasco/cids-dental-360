# DESIGN.md — CIDS Dental 360

## Punto de partida: el logotipo
Todo el sistema visual sale del logotipo original de CIDS: una cabeza formada por cuatro piezas de rompecabezas (medicina, nutrición y psicología, odontología, rehabilitación) y la palabra CIDS en letra alta y condensada. El logotipo se vectorizó a partir del archivo de la clienta, sin cambiar su forma.

## Paleta (medida en el logotipo)
| Color | Valor | Uso |
| :--- | :--- | :--- |
| Morado | `#6944EB` | Acentos de titulares, botón principal, secciones destacadas |
| Turquesa | `#2EC9C6` | Enlaces, iconos, acentos (texto en `#0E9291` / `#0B7474` por contraste) |
| Amarillo | `#FBD705` | Subrayados, puntos, detalles |
| Naranja | `#FD9309` | Detalles y cuarta categoría |
| Tinta | `#111C2B` | Texto |
| Verde WhatsApp | `#128C4A` | Solo acciones que abren WhatsApp |

Las cuatro categorías de procedimientos usan los cuatro colores del logotipo. La franja de cuatro colores aparece arriba de la página y antes de cada rótulo de sección.

## Tipografía
- **Plus Jakarta Sans** (400–800): texto y titulares.
- **Instrument Serif** cursiva: la palabra con énfasis de cada titular, como la letra manuscrita de sus volantes.
- **Bebas Neue**: cifras, por su parecido con la palabra CIDS del logotipo.

## Motivos
- Piezas del rompecabezas flotando junto al retrato y en el centro de «Vida360».
- Aros concéntricos por el «360».
- Tarjetas con sombra suave y esquinas de 20 a 28 px.

## Reglas
- En celular, la primera pantalla muestra logotipo, lema, botón de WhatsApp y el retrato.
- Ningún elemento tapa la cara del retrato.
- Movimiento discreto y desactivado con `prefers-reduced-motion`.
- Controles de al menos 44 px y foco visible.
