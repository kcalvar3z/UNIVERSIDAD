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

Rediseñada por el equipo en diciembre de 2026. Sustituye por completo a
la anterior (tote de doble asa y bolso estructurado con bandolera): no
recuperar nada de aquella.

| Modelo | Tipo | Precio | Se lleva | Color |
|--------|------|--------|----------|-------|
| Arnoia | Mediano, de nudo, tipo saco | 380 € | Hombro o muñeca | Vino |
| Ulla | De ocasión, sobre plegado | 495 € | Mano o bajo el brazo | Negro |

- Arnoia (producto tractor): el asa se anuda sobre el propio cuerpo,
  blando y redondeado; del nudo caen flecos largos del mismo material.
- Ulla: sobre o clutch blando y acolchado.
- Común: cierre de cremallera; tirador de metal plateado con el
  monograma OX, sin níquel.
- **Sin medidas**: no hay medidas nuevas y no se inventan.
- **Interior pendiente**: el equipo valora un forro de biomaterial y
  quiere ver antes qué usa la competencia (p. ej., Qosmic). Mientras,
  la web mantiene el texto anterior (forro de algodón).

Fichas completas en `index.html` y en `REQUISITOS.md` §7.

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

Muestras de color de los bolsos (una por modelo): Vino `#7E2A44`
(Arnoia) y Negro `#1C1A1B` (Ulla). Arena y piedra son solo colores de
fondo y de líneas de la web, no colores de bolso.

- Títulos y precios: **Cormorant Garamond** (500; precios 600 en vino).
- Texto, botones y menú: **Rubik** (300/400, 17 px, interlineado 1,6).
- Logo en cabecera: 30 px de alto en móvil, 38 px en PC.

## Imágenes

Todas generadas con IA (se indica en el pie). Las de la colección
nueva salen de la carpeta de fotos del equipo en Google Drive
(diciembre de 2026); los originales usados están en
`material-marca/nuevas/` (fuera de git). En `img/`: JPG de calidad 80,
sin metadatos, 1600 px de ancho como máximo y menos de 300 KB.

| Archivo en `img/` | Original en `nuevas/` | Uso |
|-------------------|-----------------------|-----|
| `arnoia-vino-paseo.jpg` | `arnoia-paseo.jpg` | Portada |
| `arnoia-vino-frente.jpg` | `arnoia-frente.jpg` | Ficha Arnoia |
| `arnoia-vino-tres-cuartos.jpg` | `arnoia-tres-cuartos.jpg` | Galería Arnoia |
| `arnoia-vino-nudo.jpg` | `arnoia-nudo.jpg` | Galería Arnoia |
| `arnoia-vino-tirador.jpg` | `arnoia-tirador.jpg` | Galería Arnoia |
| `arnoia-vino-hombro.jpg` | `arnoia-hombro.jpg` | Galería Arnoia |
| `arnoia-vino-brazo.jpg` | `arnoia-brazo-captura-ig.jpg` | Galería Arnoia |
| `arnoia-vino-taller.jpg` | `arnoia-taller.jpg` | Galería Arnoia |
| `ulla-negro-frente.jpg` | `ulla-frente.jpg` | Ficha Ulla |
| `ulla-negro-perfil.jpg` | `ulla-perfil.jpg` | Galería Ulla |
| `ulla-negro-solapa.jpg` | `ulla-solapa.jpg` | Galería Ulla |
| `ulla-negro-bajo-brazo.jpg` | `ulla-bajo-brazo.jpg` | Galería Ulla |
| `ulla-negro-mano.jpg` | `ulla-mano-captura-ig.jpg` | Galería Ulla |
| `ulla-negro-taller.jpg` | `ulla-taller.jpg` | Galería Ulla |
| `ulla-negro-celebracion.jpg` | `ulla-celebracion.jpg` | Banda de ocasión |
| `material-orujo.jpg` | `orujo-manos.jpg` | Sección material |
| `material-rollo.jpg` | `rollo-biomaterial.jpg` | «Cómo se hace» |
| `orujo-fondo.jpg` | `../orujo-fondo.png` | Fondo portada (PC) y contacto |
| `compartir-coleccion.jpg` | logo + portada | Vista previa al compartir |
| `logo-vino.png`, `logo-crema.png` | logos del autor | Cabecera y pie |

Tamaños: 1200 × 1500 las de las fichas (salvo `ulla-negro-mano.jpg`,
931 × 1164, que no se amplía), 1080 × 1350 la portada, 1024 × 1280 la
banda, 1440 × 1080 las del material, 1254 × 1254 el fondo de orujo y
1200 × 630 la vista previa.

`orujo-fondo.jpg` (1254 × 1254) va bajo una capa uva: al 82 % en la
portada y al 85 % en Contacto, para que todo el texto cumpla el
contraste AA (medido sobre las zonas más claras del orujo).

En el móvil, la frase de la banda de ocasión va **debajo** de la foto
(no encima): en esta foto el Ulla está abajo y el texto lo tapaba.

Reglas para elegir fotos:

- **Capturas de Instagram**: solo como inspiración de estilo, recortadas
  sin interfaz ni nombres de usuario, y nunca como opiniones de
  clientas ni como pruebas reales. Las dos de la galería son recortes
  así.
- No usar fotos con la marca mal escrita («OruXO», «oruXo»): la tienda,
  la oficina y el bodegón con el cartel de «mercados exteriores».
- No usar etiquetas con porcentajes de composición, certificaciones o
  símbolos de reciclaje (chocan con las reglas del material).
- En la carpeta hay **dos diseños del tirador OX**: letras O y X
  colgantes (el que se usa) y placa rectangular con OX calado. El equipo
  debe elegir uno. Además, en las fotos de la web la X del Arnoia tiene
  remates (serifa) y la del Ulla es de palo recto: si el tirador es el
  mismo en los dos, conviene regenerar una de las dos series de detalle.

Al cambiar una imagen, usar un nombre nuevo (así ningún móvil enseña la
versión antigua guardada en caché) y cambiar la ruta en `index.html`.

### Galería de las fichas

Cada ficha tiene una lista de fotos en `index.html` (una línea por foto,
con archivo, color, pie del visor y texto alternativo). Las que no
existen en `img/` se ocultan solas, así que se pueden ir añadiendo poco
a poco sin tocar el código.

- Formato: JPG 4:5 (1200 × 1500; nunca ampliar una foto pequeña),
  menos de 300 KB.
- Miniatura opcional en `img/mini/` (240 × 300, mismo nombre); si no
  está, se usa la foto grande.
- Cada bolso tiene un solo color, así que todas sus fotos llevan ese
  color (`Vino` en el Arnoia, `Negro` en el Ulla).
- Si un color no tuviera fotos, su botón mostraría «Pronto, fotos en …».

Galería del Arnoia (7, en este orden): `arnoia-vino-frente` (también la
foto grande de la ficha), `-tres-cuartos`, `-nudo`, `-tirador`,
`-hombro`, `-brazo` y `-taller`.

Galería del Ulla (6, en este orden): `ulla-negro-frente` (también la
foto grande de la ficha), `-perfil`, `-solapa`, `-bajo-brazo`, `-mano` y
`-taller`.

Cada bolso tiene su propio detalle del tirador (`arnoia-vino-tirador` y
`ulla-negro-solapa`); la foto común del tirador sobre una cinta vino
ya no se usa. Las cuatro primeras del Ulla y las cinco primeras del
Arnoia las generó el autor aparte (no están en la carpeta de Drive). En
`arnoia-vino-tres-cuartos` los dientes de la cremallera salían dorados:
se pasan a plateado al optimizarla (el original de `nuevas/` queda sin
tocar).

Las fotos que ya salen en otras partes de la web (la portada y la banda
de ocasión) **no van en las galerías**.

## Formulario y pie (decisiones del autor)

- El formulario de la lista de espera es **de demostración**: no envía
  ni guarda datos (ni Formspree ni mailto) y no lleva casilla de
  consentimiento. Al pulsar el botón muestra «OruXo es un proyecto
  académico: esta lista no recoge datos.» No conectarlo sin que el autor
  lo pida. Solo pide correo y modelo: no hay campo de color, porque cada
  modelo tiene un único color.
- El pie es el texto de `REQUISITOS.md` §12, con los cuatro nombres del
  equipo (visto bueno de todos confirmado por el autor).
- Contacto: el Instagram del proyecto es `@oruxostudio` (no `@oruxo`) y
  lleva enlace a <https://www.instagram.com/oruxostudio/>, que se abre
  en una pestaña nueva. No hay TikTok: no ponerlo. `hola@oruxo.es` se
  muestra **solo como texto, sin enlace**, porque el dominio puede ser
  de otra persona. No sugerir crear más cuentas.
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
