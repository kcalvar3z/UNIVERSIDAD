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
| Arnoia | Bolso mediano tipo tote | 380 € | 38 × 30 × 14 cm | Vino, Arena, Piedra |
| Ulla | Bolso de ocasión de solapa | 495 € | 26 × 18 × 9 cm | Vino, Arena |

Fichas completas (asa, cierre, interior, herrajes, cuidados) en
`index.html` y en `REQUISITOS.md` §7.

### Preventa (solo lista de espera en la web; sin pagos)

- Lista de espera desde septiembre de 2027.
- Preventa para la lista: 15 de octubre de 2027, entrega antes del
  10 de diciembre.
- Lanzamiento público: 4 de noviembre de 2027.
- Primera serie: 300 bolsos (215 Arnoia, 85 Ulla).
- **Sin descuentos** (la estrategia del pitch no los usa). Ventajas:
  acceso anticipado, envío y devolución gratuitos, regalo con mensaje.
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

```
docs/oruxo/
├── index.html          # toda la web (una sola página)
├── css/style.css       # todos los estilos
├── js/main.js          # botón «Reservar» + aviso del formulario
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
| `--oro` | `#C8A46A` | Detalles sobre fondos oscuros, **nunca** texto sobre crema |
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
| `compartir.jpg` (1200 × 630) | logo + portada | Vista previa al compartir |
| `logo-vino.png`, `logo-crema.png` | logos del autor | Cabecera y pie |

`coleccion.png` **no se usa**: sus Arnoia no coinciden con el modelo de
la ficha. Si se regenera con el modelo correcto, puede ir como banda de
colección.

Para sustituir una imagen: mismo nombre y misma proporción, o cambiar
la ruta en `index.html`.

## Formulario y pie (decisiones del autor)

- El formulario de la lista de espera es **de demostración**: no envía
  ni guarda datos (ni Formspree ni mailto) y no lleva casilla de
  consentimiento. Al pulsar el botón muestra «OruXo es un proyecto
  académico: esta lista no recoge datos.» No conectarlo sin que el autor
  lo pida.
- El pie no nombra a los miembros del equipo, solo «plan de marketing
  elaborado en grupo» y la autoría de la web y el pitch.

## Pendiente del autor

- **Redes y correo** (`#contacto`): ahora `@oruxo` y `hola@oruxo.es`
  son marcadores.

## Vista previa y publicación

```bash
cd docs && python3 -m http.server 8000
# abrir el puerto 8000 y entrar en /oruxo/
```

GitHub Pages ya publica `docs/` desde `main`. URL del QR:
<https://kcalvar3z.github.io/UNIVERSIDAD/oruxo/>

QR: uva negra `#2A1720` sobre crema `#F5EFE6`, sin logo en el centro,
margen de cuatro módulos. Probar con iPhone, Android, proyector y PDF.
