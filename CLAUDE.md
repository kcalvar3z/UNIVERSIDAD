# CLAUDE.md — Contexto para trabajos universitarios

## Misión de este repositorio

Ahora mismo, el objetivo principal es la **web de OruXo**
(`docs/oruxo/`): la web estática de una marca ficticia de bolsos de
Allariz para un trabajo de la universidad. Se publica con GitHub Pages
y se abrirá desde un QR durante la presentación. Sus reglas concretas
están en `docs/oruxo/CLAUDE.md`.

Además, el repositorio contiene la web personal (`docs/`) y sirve de
espacio general para otros trabajos de la carrera, incluido el TFG.

## Quién soy y para qué uso esto

- Estudiante del Doble Grado en Derecho y Administración y Dirección de
  Empresas (Universidade da Coruña), último curso.
- TFG orientado a fiscalidad y tributación: no deflactación del IRPF en
  España, comparado con marcos internacionales (UE) y autonómicos.
- Este archivo evita tener que repetir contexto, criterios y fuentes en
  cada sesión nueva. Léelo siempre al empezar a trabajar en algo de este
  repositorio.

---

## 1. Principios generales para cualquier trabajo académico

### Rigor y fuentes

- Nunca inventes datos, cifras, normativa, autores o citas. Si falta un
  dato, dilo explícitamente en vez de rellenarlo o aproximarlo sin avisar.
- Prioriza fuentes primarias y oficiales sobre blogs o divulgación
  genérica: normativa oficial, organismos públicos, papers revisados por
  pares, informes de instituciones reconocidas.
- Si hay varias cifras o estimaciones distintas sobre lo mismo, preséntalas
  todas con su fuente — no elijas una sin decir que existían otras.
- Distingue siempre entre hecho verificado, estimación/proyección y
  opinión o interpretación propia.

### Estructura y estilo

- Idioma por defecto: español, salvo que el trabajo sea en otro idioma.
- Formato de citas: [completar: APA / Chicago / normas específicas de la
  facultad].
- Sin relleno: cada párrafo aporta algo nuevo, no repite lo mismo con
  otras palabras para alargar.
- Nunca reproducir texto de una fuente literalmente sin comillas y cita.
  Parafrasear de verdad (reescritura propia), no cambiar solo un par de
  palabras.

### Flujo de trabajo

- Para trabajos largos (TFG, trabajos >2.000 palabras): primero outline
  aprobado por mí → desarrollo por secciones → revisión final. No
  redactar todo de golpe salvo que lo pida explícitamente.
- Antes de dar por bueno un dato numérico relevante, contrástalo con al
  menos una fuente adicional si es razonable hacerlo.
- Señala siempre los supuestos que estés asumiendo (periodo temporal,
  ámbito geográfico, fuente de una serie de datos, etc.).

### Honestidad académica

- No generes contenido pensado para hacer pasar por propio un trabajo
  ajeno sin citar.
- En ejercicios o dudas de examen, ayuda a entender el razonamiento, no
  solo a dar la respuesta final — salvo que pida explícitamente solo la
  solución.

---

## 2. Sección especial: Fiscalidad y Tributación (contexto TFG)

Este es mi tema de mayor interés y el de mi TFG, así que aplícale un
nivel de exigencia superior al resto de trabajos.

### Fuentes prioritarias

- **Normativa**: BOE, Ley 35/2006 del IRPF y su reglamento, normativa
  autonómica (Xunta de Galicia y otras CCAA), normativa UE cuando aplique.
- **Datos**: AEAT (estadísticas de declarantes IRPF), INE (series de
  IPC), Banco de España (informes anuales y boletines económicos),
  Ministerio de Hacienda.
- **Análisis y estimaciones**: REAF-CGE (Registro de Economistas
  Asesores Fiscales), Fedea, AIReF, Funcas, OCDE (para comparativa
  internacional).
- **Internacional**: BMF (Austria y Alemania), Bundestag, Eurostat,
  Comisión Europea.

### Convenciones de terminología (para no perder rigor sin darte cuenta)

- Distinguir siempre tramo/tarifa **estatal** vs **autonómico**. Nunca
  tratar "el IRPF español" como un bloque único sin esa distinción.
- "Deflactar" ≠ "bajar impuestos": es ajustar los umbrales a la
  inflación para neutralizar la progresividad en frío (fiscal drag /
  kalte Progression), no una rebaja fiscal directa.
- Especificar siempre el ejercicio fiscal y la comunidad autónoma de
  cualquier tramo o tipo citado — cambian cada año y por CCAA.
- Diferenciar tipo marginal, tipo medio/efectivo y cuota íntegra en
  cualquier cálculo, para no confundir conceptos en el TFG.

### Enfoque y tono

- Mantener el análisis técnico-económico, evitando encuadres
  partidistas: al criticar la no deflactación, incluir también el
  argumento del coste recaudatorio que supondría ajustarla, para que el
  análisis sea equilibrado y defendible ante un tribunal académico o un
  público profesional.
- En comparativas internacionales, señalar las diferencias estructurales
  relevantes (p. ej. Alemania y Austria no tienen tramos autonómicos
  como España) para no comparar sistemas distintos sin avisarlo.
- Contrastar cualquier cálculo propio (backtests, estimaciones) contra
  benchmarks ya publicados — Banco de España, REAF-CGE, Fedea — y decir
  explícitamente si el orden de magnitud coincide o no.

### Metodología para cálculos y backtests

- No estimar impacto agregado en recaudación sin datos de distribución
  de renta (AEAT). Si no se dispone, marcarlo como pendiente en vez de
  asumir una distribución sin decirlo.
- Los cálculos individuales (ahorro/coste por nivel de renta) sí pueden
  hacerse de forma determinista con tramos vigentes + serie de IPC.
- Documentar siempre la fuente y fecha de cada serie de datos usada, para
  que el cálculo sea reproducible dentro del TFG.

---

## 3. Este repositorio: carpetas, herramientas y reglas

### Mapa de carpetas

```
/
├── CLAUDE.md   # este archivo: contexto general
├── README.md
├── docs/       # publicado con GitHub Pages (repo público)
│   ├── ...     # web personal; tiene su propio CLAUDE.md
│   └── oruxo/  # web de OruXo (trabajo); tiene su propio CLAUDE.md
├── .venv/      # entorno Python con markitdown (no se sube a git)
└── ...         # una carpeta por asignatura o trabajo, según haga falta
```

Cada proyecto grande puede tener su propio `CLAUDE.md` dentro de su
carpeta con las reglas específicas (Claude Code lo carga automáticamente
al trabajar ahí). Las reglas de este archivo se aplican siempre.

### Explicaciones y código

- Soy estudiante de Derecho y ADE, no programador: explica el código y las
  decisiones técnicas de forma sencilla, y comenta el código de manera que
  alguien sin formación técnica entienda qué hace cada parte.
- Mantén las cosas simples: sin frameworks ni pasos de compilación salvo
  que sea imprescindible y lo hayamos hablado.

### Git

- Trabajo solo, sin ramas: commits directos a `main` con mensajes claros.
- **Enséñame siempre el diff antes de hacer commit.** Nunca hagas commit
  ni push sin que yo lo confirme.
- **Cuidado con repositorios anidados**: si se clona alguna herramienta
  dentro de este repo (p. ej. `markitdown/` con su propio `.git`), avísame
  antes de hacer `git add .` — quedaría registrado como un enlace roto en
  vez de como archivos. Prefiere instalar herramientas con `pip`/`npm`.

### Privacidad

- Nunca subas el CV, fotos ni ningún dato personal a servicios externos.
- Los datos personales que aparecen en la web (`docs/`) son los únicos que
  he decidido hacer públicos.

### Herramienta: MarkItDown (leer PDF, DOCX, PPTX)

El entorno `.venv` tiene instalado `markitdown` (`pip install
"markitdown[all]"`). Úsalo para convertir PDF/DOCX/PPTX a Markdown antes
de leer o analizar un documento: gasta muchos menos tokens que leer el
binario directamente.

```bash
source .venv/bin/activate
markitdown archivo.pdf -o archivo.md
```

### Archivos Markdown

Sigue las reglas de `markdownlint` del proyecto: un solo `# H1` por
documento, sin saltarse niveles de encabezado, líneas de 80 caracteres
como máximo.

---

## 4. Pendiente de completar

- [ ] Normas de citación exigidas por la facultad
- [ ] Tutor/a del TFG y sus preferencias de formato, si las tiene
- [ ] Calendario/fechas límite del TFG
- [ ] Estructura de índice ya acordada con el tutor, si existe
