---
name: "marca-sol-naciente"
description: "Reglas de marca del portafolio de Alexandro López (dragón Sol naciente): colores, tipografías, logos, íconos, tono y datos reales. Úsala al crear o cambiar pantallas, componentes o textos del portafolio."
---

# Marca Sol naciente · Portafolio de Alexandro López

## Esencia
- Concepto: **"Despierta al dragón"**. La visita es un recorrido por el cuerpo de un dragón tribal frente a un sol bermellón.
- Estilo: dragón tribal occidental, sol bermellón y paleta de tinta y papel. Lúdico y con humor, pero el foco son las **habilidades de Ingeniería de Sistemas e Informática**.
- **Prohibido usar letras japonesas** (kanji o katakana) en cualquier parte del sitio, porque confunden. Para marcar secciones se usan los íconos y números de esta guía.
- Los hobbies van en su propia sección, "Fuera del código".
- Idiomas: español (principal) e inglés, con selector ES/EN visible.

## Colores
```css
:root {
  --sumi: #141210;  --sumi-2: #1E1B18;  --sumi-3: #2A2622;  --linea: #3A332D;
  --washi: #F2EBDD; --washi-2: #F7F2E7;
  --bermellon: #E2452B; --bermellon-osc: #C23A22; --oro: #DDA846;
  --piedra: #6B645B; --niebla: #A39B8E;
}
```
- La mayor parte del sitio va sobre sumi. Proyectos, certificados y las tarjetas de hobbies van sobre washi, como si fuera papel.
- Contraste (ya medido): washi sobre sumi 15.8:1, oro sobre sumi 8.7:1 y niebla sobre sumi 6.8:1.
- El bermellón sobre washi (3.5:1) solo sirve para elementos grandes. Para texto pequeño sobre washi usa `--bermellon-osc`.
- Los botones bermellón llevan texto sumi, nunca blanco.
- La sección de FLOX puede mostrar la paleta propia de FLOX (morado `#2D1450`, fucsia `#E8185D`, naranja `#FF6B1A`, amarillo `#FFC21A`, turquesa `#00B8A9`), pero solo dentro de la tarjeta de FLOX.

## Tipografías (Google Fonts)
- **Chakra Petch** 500/600/700: títulos, botones, etiquetas (en MAYÚSCULAS con `letter-spacing: 0.2em–0.3em`) y números.
- **Zen Kaku Gothic New** 400/500/700: texto de lectura.
- Escala: H1 64–82 px, H2 44–56 px, cuerpo 16–20 px con `line-height` 1.6, etiquetas 12–14 px.

## Logos (kit de marca)
- Encabezado: `imagotipo-horizontal-oscuro.svg` o `-claro.svg`, con el símbolo a la izquierda y 40–46 px de alto.
- Hero: `isotipo-oscuro.svg` o `isotipo-claro.svg`. Por debajo de 32 px, el favicon recortado en la cabeza.
- Espacio libre alrededor: 1/6 de la altura del isotipo. Mínimos: isotipo 32 px e imagotipo 160 px de ancho.
- Nunca estirar, rotar, recolorear, agregar sombras ni cambiar la tipografía del nombre.

## Secciones e íconos
Íconos de trazo de 2 px, con `stroke-linecap: round`, dibujados en SVG. Nunca emojis.
| Nº | Sección | Ícono | Mecánica |
|---|---|---|---|
| — | Inicio | ojo de dragón | Mantener presionado para despertar al dragón |
| 01 | Habilidades | sol | Sol de técnicas (una llama por área) |
| 02 | Proyectos | carpeta | Expedientes en una baraja 3D |
| 03 | Trayectoria | montaña | Camino por montañas andinas |
| 04 | Certificados | medalla | Libro de sellos |
| 05 | FLOX | play | Emprendimiento y galería de videos |
| 06 | Fuera del código | mando | Minijuegos de hobbies |
| 07 | Contacto | carta | Carta que se sella al enviar |

La etiqueta superior de cada sección es ícono + `01 · HABILIDADES`, en Chakra Petch 14 px, oro sobre sumi o bermellón oscuro sobre washi.

## Patrones de interfaz
- **Columna del dragón**: es la navegación. Una línea vertical a la izquierda con un rombo y un ícono por sección: la activa en bermellón, las visitadas en washi y las pendientes en contorno. En móvil se vuelve una barra inferior.
- **Escamas**: tarjetas con una esquina cortada usando `clip-path: polygon(0 0, 100% 0, 100% 72%, 86% 100%, 0 100%)`.
- **Sellos**: cuadrados bermellón o sumi con siglas en Chakra Petch (CCNA, VII, AL), un borde interior washi y una leve rotación.
- **Códigos de proyecto**: `EXP-01`, `EXP-02`…
- **Botones**: el primario es bermellón con texto sumi; el secundario lleva borde de 1 px. Alto mínimo de 44 px.
- **Radios**: 8 px en controles, 10–14 px en tarjetas y 16–20 px en paneles.
- **Sin sombras ni degradados decorativos.** Los placeholders de imagen usan rayas: `repeating-linear-gradient(135deg, #2A2622 0 10px, #1E1B18 10px 20px)`.
- **Datos que faltan**: entre corchetes, como `[título del video]`. Nunca inventes cifras.

## Tono
- Español cercano, en primera persona y con frases cortas: "Despierto ideas y las convierto en sistemas."
- Humor ligero en microinteracciones y secretos, nunca en el contenido profesional. Cada texto tiene su versión en inglés.

## Datos reales
- **Alexandro López** (Jose Alexandro López Mamani), ingeniero de Sistemas e Informática. Universidad Continental, 2022–2026. Cusco, Perú.
- **Experiencia**:
  - Desarrollador móvil en **Travelia** (nov. 2025–hoy): app de información turística.
  - Desarrollador web en **Peru Mysterious** (ago.–dic. 2025): web "Perú Misterios".
  - Community manager en **Peru Mysterious** (ago.–dic. 2024): piezas gráficas, videos y campañas en Facebook Ads y Google Ads.
  - Fundador de **FLOX**: webs, cartas digitales, automatizaciones, sensores IoT y videos.
  - Investigación de mensajería con n8n para agendar citas. Idea de tesis: QR mecánico.
- **Habilidades (según su CV)**:
  - Experto: Diseño UI/UX, apps móviles, AnyLogic y GitHub.
  - Avanzado: HTML/CSS/JS, SQL Server y Adobe (Illustrator, Photoshop, Premiere).
  - También: Cisco Packet Tracer, n8n, Arduino y React.
  - Inglés: competente.
- **Certificados**:
  - CCNA: Fundamentos de Conmutación, Enrutamiento y Redes Inalámbricas (Cisco Networking Academy · Universidad Continental, 10 mar. 2026).
  - VII Congreso Internacional de Ingeniería y Arquitectura (Universidad Continental, nov. 2026, participante).
  - Ofimática (CCAIJO, 2021).
- **Enlaces**: josealexandrolopez2004@gmail.com · linkedin.com/in/jose-alexandro-lopez-mamani-a50956359 · github.com/JoseAlexandroLopez · sites.google.com/view/flox-maker/flox.
- **Hobbies**: pintura y dibujo, ajedrez, básquet, box (3 veces por semana) y edición de videos.
- No publiques en el sitio su dirección, fecha de nacimiento ni otros datos personales del CV.

## Antes de terminar
- [ ] No hay ni una letra japonesa.
- [ ] Solo se usan los tokens de color y las dos tipografías.
- [ ] Contraste ≥ 4.5:1, foco visible (`outline: 2px solid var(--oro)`) y `prefers-reduced-motion` respetado.
- [ ] Funciona a 390 px de ancho y los textos están en ES y EN.