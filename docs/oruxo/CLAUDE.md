# OruXo — Web de marca (trabajo universitario)

## Qué es este proyecto

Web estática de **OruXo**, marca **ficticia** de bolsos creada para la
asignatura de Dirección Comercial (ADE, UDC, curso 2026/27). Debe
parecer una marca real, pero el pie deja claro que es académica.

- Se abrirá sobre todo **desde el móvil**, con un QR en la diapositiva 2
  del pitch. El móvil manda sobre el escritorio.
- Todo en **castellano**. Web, QR y diapositivas cuentan lo mismo: mismo
  lema, paleta, tipografías y fotos.
- Las reglas generales (git, privacidad, Markdown) están en el
  `CLAUDE.md` de la raíz.
- `docs/CLAUDE.md` describe la **web personal**, no esta. Su diseño no
  se aplica a OruXo.
- La fuente de verdad de las decisiones de marca es
  `material-marca/REQUISITOS.md` (original del autor, fuera de git).
  Este archivo resume lo que ya está aplicado.

## Marca

- Grafía: **OruXo** (O y X mayúsculas). Nunca «Oruxo», «ORUXO», «OruXO».
- Lema: **«Nace del orujo. Se diseña en Allariz.»** (el del pitch).
  «La uva, en otra forma.» es solo el título de la sección del material.
- Material: biomaterial de orujo de uva de Vegea (Italia). Diseño en
  Allariz; confección en un taller de Padrón.

### Colección 1 (precios con IVA)

| Modelo | Tipo | Precio | Medidas (an × al × fo) | Colores |
|--------|------|--------|------------------------|---------|
| Arnoia | Mediano, tipo tote | 380 € | 38 × 30 × 14 cm | Vino, Arena, Piedra |
| Ulla | Bolso de ocasión de solapa | 495 € | 26 × 18 × 9 cm | Vino, Arena |

Fichas completas (asa, cierre, interior, herrajes, cuidados) en
`index.html` y en `REQUISITOS.md` §7.

### Preventa (solo lista de espera en la web; sin pagos)

- Lista de espera desde septiembre de 2027.
- Preventa para la lista: 15 de octubre de 2027, entrega antes del
  10 de diciembre.
- Lanzamiento público: 4 de noviembre de 2027.
- Primera serie: 300 bolsos (215 Arnoia, 85 Ulla).
- **Sin descuentos** (la estrategia del pitch no los usa). Ventajas de
  la lista: acceso anticipado y regalo con mensaje. El envío y la
  devolución gratuitos son para todas las clientas (ver más abajo).
- No llamarlo «edición limitada»: la serie se puede reponer.

### Texto del material: reglas

- No dar porcentajes de composición (las fuentes no coinciden).
- Decir que lleva recubrimiento de poliuretano sobre soporte textil: no
  es 100 % natural.
- No usar «vegano», «ecológico» ni «sostenible» como reclamo genérico.
- No usar el logo ni fotos de Vegea; no decir que el material es gallego.

Fuentes del texto:

- Hendriksz, V. (2026, 16 de junio). Vegea at 10. *FashionUnited*.
  <https://fashionunited.com/news/fashion/vegea-at-10-how-a-garage-experiment-became-a-pioneering-bio-materials-company/2026061672986>
- Alternative Leathers. (s. f.). *Vegea® grape leather*.
  <https://alternativeleathers.com/products/vegea-grape-leather>
- Vegea. (2026, 9 de abril). *Vegea marks 10 years and expands
  production of GrapeSkin*.
  <https://vegeacompany.com/vegea-marks-10-years-and-expands-production-of-grapeskin/>

## Estructura de archivos

```text
docs/oruxo/
├── index.html          # toda la web (una sola página)
├── css/style.css       # todos los estilos
├── css/efectos.css     # animaciones al hacer scroll (solo con JS)
├── js/main.js          # botón «Reservar» + aviso del formulario
├── js/efectos.js       # activa las animaciones y la cabecera que se esconde
├── css/galeria.css     # galería de las fichas y visor a pantalla completa
├── js/galeria.js       # miniaturas, botones de color, visor y zoom
├── img/                # imágenes ya optimizadas (las que usa la web)
├── material-marca/     # originales del autor: NO se suben a git
└── CLAUDE.md           # este archivo
```

Sin frameworks ni compilación. El código lleva comentarios en castellano
para alguien sin formación técnica.

## Sistema de diseño (igual que el pitch)

| Variable | Hex | Uso |
|----------|-----|-----|
| `--crema` | `#F5EFE6` | Fondo general |
| `--arena` | `#EAE0D2` | Bandas y fichas alternas |
| `--piedra` | `#CDBFAF` | Líneas, bordes y separadores |
| `--vino` | `#7E2A44` | Acento, precios, botones y enlaces |
| `--oro` | `#C8A46A` | Detalles sobre fondos oscuros; **nunca** sobre crema |
| `--tinta` | `#4D3B40` | Texto secundario |
| `--uva` | `#2A1720` | Texto principal, bandas oscuras y pie |

Muestras de color de los bolsos: Vino `#7E2A44`, Arena `#D8C6AE`,
Piedra `#B8B0A5`.

- Títulos y precios: **Cormorant Garamond** (500; precios 600 en vino).
- Texto, botones y menú: **Rubik** (300/400, 17 px, interlineado 1,6).
- Logo en cabecera: 30 px de alto en móvil, 38 px en PC.

## Imágenes

Todas generadas con IA (se indica en el pie). Optimizadas desde
`material-marca/` a JPG de calidad 80, menos de 300 KB.

| Archivo en `img/` | Original | Uso |
|-------------------|----------|-----|
| `portada.jpg` (4:5) | `arnoia-uso-pueblo.jpg` | Portada |
| `arnoia.jpg` (4:5) | `arnoia-producto-vino.jpg` | Ficha Arnoia |
| `ulla.jpg` (4:5) | `ulla-producto-vino.jpg` | Ficha Ulla |
| `ocasion.jpg` (4:5) | `ulla-uso-vinedo.jpg` | Banda «ocasiones» |
| `material.jpg` (4:3) | `material-detalle.jpg` | Sección material |
| `proceso.jpg` (4:3) | `del-orujo-al-bolso.jpg` | «Cómo se hace» |
| `orujo-fondo.jpg` (1:1) | `orujo-fondo.png` | Fondo portada (PC) y contacto |
| `compartir.jpg` (1200 × 630) | logo + portada | Vista previa al compartir |
| `logo-vino.png`, `logo-crema.png` | logos del autor | Cabecera y pie |

`orujo-fondo.jpg` (1254 × 1254) va bajo una capa uva: al 82 % en la
portada y al 85 % en Contacto, para que todo el texto cumpla el
contraste AA (medido sobre las zonas más claras del orujo).

`coleccion.png` **no se usa**: sus Arnoia no coinciden con el modelo de
la ficha. Si se regenera con el modelo correcto, puede ir como banda de
colección.

Para sustituir una imagen: mismo nombre y misma proporción, o cambiar
la ruta en `index.html`.

### Galería de las fichas

Cada ficha tiene una lista de fotos en `index.html` (una línea por foto,
con archivo, color, pie del visor y texto alternativo). Las que no
existen en `img/` se ocultan solas, así que se pueden ir añadiendo poco
a poco sin tocar el código.

- Formato: JPG 4:5 (1080 × 1350 o 1120 × 1400; máximo 1600 px de
  alto), menos de 300 KB.
- Miniatura opcional en `img/mini/` (240 × 300, mismo nombre); si no
  está, se usa la foto grande.
- `img/ulla-vino-cierre.jpg` es un recorte 4:5 de `material-detalle.jpg`
  para la galería; `material.jpg` (4:3) sigue en la sección del
  material.
- Si un color aún no tiene fotos, su botón muestra «Pronto, fotos en …».

Fotos de la galería del Arnoia ya añadidas (originales PNG en
`material-marca/` con el mismo nombre; en `img/` a 1120 × 1400):
`arnoia-vino-uso`, `arnoia-arena-uso`, `arnoia-vino-lateral`,
`arnoia-vino-interior`, `arnoia-vino-detalle` y `arnoia-arena-frente`
(JPG; en `img/` se le limpió una línea vino en el borde izquierdo).

Fotos de la galería del Ulla ya añadidas: `ulla-vino-lateral` (PNG,
1120 × 1400) y `ulla-arena-frente` (PNG cuadrado recortado a 4:5,
1003 × 1254, sin ampliar). El detalle del cierre es `ulla-vino-cierre`
(el recorte 4:5 de `material.jpg`).

Las fotos que ya salen en otras partes de la web (`portada.jpg`, la del
pueblo, y `ocasion.jpg`, la de la boda) **no van en las galerías**.

Fotos previstas que **aún faltan** (el autor las irá pasando):
`arnoia-piedra-frente` (enviada por el chat, falta el archivo),
`ulla-vino-abierto`, `ulla-arena-uso`.

## Formulario y pie (decisiones del autor)

- El formulario de la lista de espera es **de demostración**: no envía
  ni guarda datos (ni Formspree ni mailto) y no lleva casilla de
  consentimiento. Al pulsar el botón muestra «OruXo es un proyecto
  académico: esta lista no recoge datos.» No conectarlo sin que el autor
  lo pida.
- El pie es el texto de `REQUISITOS.md` §12, con los cuatro nombres del
  equipo (visto bueno de todos confirmado por el autor).
- Contacto: `@oruxo` y `hola@oruxo.es` se muestran **solo como texto, sin
  enlaces**, porque esas cuentas y ese dominio pueden ser de otra persona.
  El autor no va a crear cuentas: no volver a sugerirlo.
- «Envío y devolución gratuitos» es para todas las clientas, no una
  ventaja de la lista de espera: no ponerlo en esa lista.
- «Reservar» lleva a `#formulario` y deja el modelo elegido en el
  desplegable (`js/main.js`, solo enlaces `a[data-modelo]`: las galerías
  también usan `data-modelo`).

## Vista previa y publicación

```bash
cd docs/oruxo && python3 -m http.server 8001
# abrir el puerto 8001 (el 8000 se usa para la web personal)
```

GitHub Pages ya publica `docs/` desde `main`. URL del QR:
<https://kcalvar3z.github.io/UNIVERSIDAD/oruxo/>

QR: uva negra `#2A1720` sobre crema `#F5EFE6`, sin logo en el centro,
margen de cuatro módulos. Probar con iPhone, Android, proyector y PDF.
