# Portafolio — Cristopher Valle

Sección **Portafolio / Nuestro Trabajo**, construida como sitio estático (HTML + CSS + JS, sin build ni dependencias). Diseño basado en la referencia [cleverrsites.com/nuestro-trabajo](https://cleverrsites.com/nuestro-trabajo/).

## Cómo verlo

Abre `index.html` en el navegador, o levanta un servidor local para que las rutas relativas se comporten como en producción:

```bash
npx serve .
# o
python -m http.server 8000
```

## Estructura

```
contacto.html               Formulario de contacto (envía por WhatsApp o SMS)
index.html                  Página completa (nav, encabezado, grid, newsletter, footer)
assets/css/style.css        Sistema de diseño completo
assets/js/main.js           Menú, círculo que sigue al mouse, reveals, formulario
assets/img/logo-cv.png      Logo en blanco, fondo transparente (para la barra oscura)
assets/img/logo-cv-color.png  Logo a color, fondo transparente (favicon / fondos claros)
assets/img/logo-cv-original.png  Original tal como lo subiste (fondo blanco)
assets/img/projects/*.jpg   Capturas reales de cada proyecto (1200x760)
```

## Proyectos publicados

| Proyecto | Categoría | Enlace |
|---|---|---|
| Santoyo's Concrete Work | Contratista de concreto | santoyosconcrete.com |
| FitCore HN | Tienda de suplementos deportivos | fitcore-hn.com |
| Maderas de Honduras | Empresa forestal | maderasdehonduras.com |
| Soto's Dog Grooming | Peluquería canina | sotosdoggrooming.com |
| Portafolio Digital — Gladis Morazán | Portafolio académico UPNFM | cristopherval.github.io |

Las capturas se tomaron de los sitios en vivo a 1200×760 y se comprimieron a JPEG (~90 KB c/u).

## Agregar o editar un proyecto

Todo el grid vive en `index.html` dentro de `<ul class="project-grid">`. Duplica un bloque `<li class="project-item reveal">` y cambia:

| Qué | Dónde |
|---|---|
| Imagen | `src` del `<img class="portfolio-image">` |
| Nombre | `<h3>` |
| Categoría | `<p class="label">` |
| Tags | los `<span class="project-tag">` |
| Enlace | el `href` del `<a class="portfolio-link-block">` |

Para una captura nueva, usa **1200×760 px** (se recorta a 270 px de alto con `object-fit: cover`, así que lo importante debe estar en la parte superior).

## Sistema de diseño

Variables CSS en `:root` (`assets/css/style.css`):

| Token | Valor | Uso |
|---|---|---|
| `--black` | `#141414` | Fondo |
| `--white` | `#ffffff` | Texto y bordes de 1px |
| `--accent` | `#1a63e0` | Relleno: círculo "Ver proyecto", cortinilla, fondo de botones en hover |
| `--accent-ink` | `#ffffff` | Texto encima del relleno de acento |
| `--accent-text` | `#6f9dff` | Acento como texto o línea fina sobre el fondo oscuro |
| `--dark-gray` | `#232323` | Botón CTA |
| `--soft-gray` | `#afafaf` | Texto secundario |

El acento sale de tu logo: muestreé el azul del monograma (`#0f54c4`) y lo aclaré a `#1a63e0` para que tenga presencia sobre el negro. `--accent-text` existe porque el azul del logo, usado como texto sobre `#141414`, se queda en ~2.2:1 de contraste (ilegible); la variante clara llega a ~6:1.

**Para recolorear todo el sitio basta cambiar esos tres tokens.** Ningún color de acento está escrito a mano fuera de `:root`.

Tipografía: **Plus Jakarta Sans** (Google Fonts). Títulos en peso 300 con la segunda palabra en 700, igual que la referencia.

## Interacciones

- **Círculo azul "Ver proyecto"** que sigue al cursor sobre cada miniatura (solo en punteros finos; oculto en táctil).
- **Cortinilla** que barre la imagen al entrar el cursor.
- **Botón flotante de WhatsApp** abajo a la derecha: en escritorio se despliega al pasar el cursor y muestra "Quiero más información"; en móvil queda solo el ícono, porque sin hover la etiqueta nunca se abriría.
- **Reveals** al hacer scroll, escalonados por columna.
- Todo respeta `prefers-reduced-motion`.

## Menú lateral: desactivado

El botón hamburguesa y el panel deslizante están **comentados** en `index.html`. Apuntaban a Sobre mí, Testimonios, Servicios SEO y Blog, que todavía no existen, y mostrar enlaces muertos resta credibilidad.

El CSS y el JS siguen completos: el JS comprueba que los elementos existan antes de engancharse, así que no falla con el menú ausente. Para reactivarlo, seguí las instrucciones del comentario que está al inicio del `<body>` en `index.html`.

La franja lateral vertical de 80 px que traía el diseño de referencia también se eliminó: sin hamburguesa ni texto rotado quedaba vacía, y el contenido gana ese ancho en todos los tamaños.

Por la misma razón, la columna "Búsqueda rápida" del footer quedó solo con Portafolio y Contacto.

## Página de contacto

`contacto.html` pide nombre, teléfono y una descripción, y ofrece dos botones a la par: **WhatsApp** y **SMS**.

**El sitio es estático, no hay servidor: el formulario no envía nada por sí solo.** Lo que hace es armar el mensaje con lo que escribió el visitante y abrir la app correspondiente con el texto ya listo; el visitante da "enviar" desde su propio WhatsApp o app de mensajes. El mensaje llega desde el número del visitante, no desde un sistema.

Consecuencias prácticas:

- El botón de **SMS** solo funciona en dispositivos que manejan SMS. En una laptop normalmente no hace nada.
- Si el visitante abandona sin darle enviar en su app, no queda registro en ningún lado.
- Si algún día querés que los mensajes lleguen solos a tu correo o a una base de datos, hace falta un backend o un servicio tipo Formspree.

El número de destino está en un solo lugar: la constante `PHONE` al inicio del bloque 4 de `assets/js/main.js`.

## Verificado

- Sin scroll horizontal a 360, 390, 480, 768, 1024 y 1440 px.
- Las 4 imágenes y el logo cargan correctamente.

## Pendientes

- [ ] Email real y enlaces de Instagram / LinkedIn (el WhatsApp ya es el real: +504 3364-4559)
- [ ] Vista previa tipo mockup para el Portafolio de Gladis, para igualarla a las otras tres
- [ ] Páginas de detalle por proyecto (hoy cada card enlaza al sitio en vivo)
- [ ] Conectar el formulario de newsletter a un backend o servicio (hoy solo valida en el cliente)
- [ ] Secciones restantes: inicio, sobre mí, servicios, testimonios, blog
