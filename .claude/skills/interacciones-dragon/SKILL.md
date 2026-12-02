---
name: "interacciones-dragon"
description: "Cómo construir en React las interacciones del portafolio 'Despierta al dragón': mantener para despertar, columna de scroll, baraja 3D, camino horizontal, videos de FLOX, minijuegos, sello y secretos. Úsala al animar o crear componentes interactivos."
---

# Interacciones · Despierta al dragón

## Librerías
- `motion` (antes Framer Motion): transiciones, `layout`, gestos, `useScroll` y `useSpring`.
- `gsap` + `@gsap/react` (`useGSAP`) + `ScrollTrigger`: el camino horizontal.
- `lenis`: scroll suave. Se apaga con movimiento reducido.
- CSS puro para la cinta de tecnologías y los hovers.

## Reglas
1. Anima solo `transform` y `opacity`.
2. Con `prefers-reduced-motion: reduce`, cambia todo por fundidos de 150 ms y quita pin, Lenis y autoplay.
3. Todo funciona con mouse, toque y teclado, y el foco siempre se ve.
4. Sonido apagado por defecto; solo suena si el usuario lo activa.
5. Carga cada sección con `React.lazy` y las imágenes en WebP o AVIF con `loading="lazy"`. Meta: Lighthouse de 90 o más.
6. Sin letras japonesas: los íconos y textos salen de la skill `marca-sol-naciente`.

## 1. Mantener para despertar (Inicio)
- Mantener el botón circular llena un anillo bermellón en unos 1.2 s. Al soltar antes de tiempo, se vacía. Al completarse, el dragón pasa de la versión fantasma (una tinta al 14 %) al isotipo a color, el anillo se vuelve oro y se desbloquea el secreto 1.
- Usa un hook `usePressHold(ms, onDone)` con eventos de puntero y `requestAnimationFrame`, y que también funcione manteniendo Espacio o Enter.
- Ten cuidado: el `click` que llega después del `pointerup` no debe volver a dormir al dragón en el mismo gesto. Usa una bandera `justWoke`.
- El anillo es un SVG de radio 58 con `stroke-dashoffset = C · (1 − p)`. El `aria-label` cambia según el estado.

## 2. Columna del dragón
- Un `IntersectionObserver` con `rootMargin: '-45% 0px -45% 0px'` marca la sección activa. `useScroll` + `useSpring` rellenan la línea.
- Cada ítem es un `<a>` con su ícono y `aria-label`; el activo lleva `aria-current`. En móvil se convierte en una barra inferior de 8 íconos.

## 3. Sol de técnicas (01)
- Las 6 llamas crecen desde el sol al entrar en pantalla (escala de 0 a 1, con 60 ms de diferencia entre cada una).
- Al seleccionar una, se pinta en oro y la tarjeta cambia con `AnimatePresence`. Las flechas del teclado recorren las áreas.
- El largo de cada llama sale del campo `profundidad` del panel. Nunca lo fijes a mano.

## 4. Baraja de expedientes (02)
- Con `off = i − seleccionado`: `x = off·205px`, `rotateY = −off·24°`, `translateZ = −|off|·110px`, `opacity = 1 − |off|·0.12`, y se oculta si `|off| > 2`.
- El contenedor lleva `perspective: 1400px`. Anima con un resorte (`stiffness 260`, `damping 30`).
- Funciona arrastrando (con un umbral de 60 px), con las flechas o con clic. La portada viaja al detalle con `layoutId`.

## 5. El camino (03) y el libro de sellos (04)
- El camino usa `ScrollTrigger` con `pin` y `scrub: 1` para desplazar el paisaje en horizontal. El dragón "Estás aquí" sigue el sendero con `getPointAtLength()`. Con movimiento reducido, las etapas se muestran como lista.
- Al abrir un sello, este cae (escala de 1.6 a 1 y rotación de −12° a −4° en 220 ms). Los pendientes tienen borde punteado.

## 6. Videos de FLOX (05)
- Las tarjetas verticales (9:16) muestran la miniatura. Al pasar el mouse, reproducen una vista previa en silencio, en bucle y con `playsInline`. Con movimiento reducido no hay vista previa.
- Al hacer clic se abre un visor modal (`<dialog>`) que carga el video o el embed solo en ese momento. Se cierra con Esc, y el foco vuelve a la tarjeta.
- La galería se puede deslizar en móvil y tiene flechas en escritorio.

## 7. Fuera del código (06)
- **Raspa y descubre**: `<canvas>` con `destination-out`. Al llegar al 60 % descubierto se desvanece. Tiene un botón "Mostrar todo".
- **Ajedrez**: mate en una jugada (torre a d8). "Ver respuesta" anima la jugada.
- **Básquet**: arrastra y suelta con gravedad simple, y lleva un contador de encestes.
- **Box**: temporizador de 3 rounds con anillo SVG, pausa y reinicio.

## 8. Contacto · sello al enviar (07)
- Si el envío sale bien, el sello "AL" se estampa (escala de 1.4 a 1 con rebote) y aparece "Mensaje entregado".
- Si falla, la carta se sacude (±6 px, 3 veces) y el texto se queda.

## 9. Los 7 secretos
Se guardan en `localStorage` con la clave `dragon-secretos`. Cada hallazgo muestra un aviso "Secreto 2 de 7".
1. Despertar al dragón.
2. Hacer clic 7 veces en el sol del logo.
3. Escribir el código Konami.
4. Resolver el mate.
5. Encestar 3 veces seguidas.
6. Llegar al final del camino.
7. Sellar un mensaje.

Con los 7 se activa el "Modo leyenda", que pinta la columna en oro.