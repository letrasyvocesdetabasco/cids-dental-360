# CIDS · Centro Integral de Salud — Dra. Nancy Álvarez Morales

Sitio web de **CIDS Dental 360** en Villahermosa, Tabasco.

- **Publicado en:** https://letrasyvocesdetabasco.github.io/cids-dental-360/
- **Especialista:** Dra. Nancy Álvarez Morales, Cirujano Dentista, Especialista en Ortodoncia y Ortopedia Dento-Maxilar.
- **Ubicación:** Calle Agapito Domínguez Canabal #165, Col. Guayabal, Villahermosa, Tabasco.

## Estructura

| Ruta | Qué es |
| :--- | :--- |
| `index.html` | Página única. Los iconos van en un `<svg>` al inicio del `<body>`. |
| `css/estilos.css` | Todo el estilo. La paleta sale del logotipo (ver `DESIGN.md`). |
| `js/main.js` | Menú, orientación «¿Qué necesitas hoy?», filtros, formulario y vista previa de WhatsApp. |
| `assets/marca/` | Logotipo original vectorizado: completo, versión para fondo oscuro, isotipo, icono y las cuatro piezas. |
| `assets/images/` | Retrato, mapa, imagen ilustrativa del alineador y tarjeta para compartir. |

Sin dependencias ni proceso de compilación: HTML, CSS y JavaScript puros.

## Reglas del contenido

1. **Nada inventado.** Cada dato sale de los volantes, el Facebook, el Instagram o el borrador de la doctora. Si falta un dato, no se rellena: se pregunta.
2. **El logotipo original manda.** No se sustituye ni se redibuja con otra forma.
3. Las imágenes que no son del consultorio llevan la leyenda «Imagen ilustrativa».

## Vista previa local

```bash
python3 -m http.server 8765
```

Abrir `http://localhost:8765`.

## Publicar

GitHub Pages sirve la rama `main`. Después de `git push`, comprobar que el sitio responda con el cambio (sube el número de `?v=` en `index.html` si se tocó el CSS o el JS).
