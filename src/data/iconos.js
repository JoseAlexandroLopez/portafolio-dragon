// Íconos del portafolio: trazo de 2 px, viewBox 0 0 24 24, sin relleno.
// Cada valor es el contenido interno del <svg>. Se usan con el componente <Icono nombre="..." />.
export const ICONOS = {
  ojo: '<path d="M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z"></path><path d="M12 8.5c1.2 1.2 1.2 5.8 0 7c-1.2-1.2-1.2-5.8 0-7z"></path>', // Inicio
  sol: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"></path>', // Habilidades
  carpeta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>', // Proyectos
  montana: '<path d="M3 20 9 10l4 6 3-4 5 8z"></path>', // Trayectoria
  medalla: '<circle cx="12" cy="9" r="5"></circle><path d="M8.5 13.5 7 21l5-3 5 3-1.5-7.5"></path>', // Certificados
  play: '<circle cx="12" cy="12" r="9"></circle><path d="M10 8.5v7l6-3.5z"></path>', // FLOX
  mando: '<rect x="2" y="7" width="20" height="10" rx="5"></rect><path d="M7 10v4M5 12h4M15.5 11h.01M18 13h.01"></path>', // Fuera del código
  carta: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path>', // Contacto
  pincel: '<path d="m18.5 3.5 2 2L11 15l-2-2z"></path><path d="M9 13c-2 0-4 1.5-4 4 0 1.5-1 2.5-2 3 3 0 6-1 6-4"></path>', // Pintura
  torre: '<path d="M6 21h12M8 17h8M9 17l-1-7h8l-1 7M7 10V5h2.5v2h1.75V5h1.5v2h1.75V5H17v5"></path>', // Ajedrez
  balon: '<circle cx="12" cy="12" r="9"></circle><path d="M12 3v18M3 12h18M5.6 5.6c2.6 2.6 2.6 10.2 0 12.8M18.4 5.6c-2.6 2.6-2.6 10.2 0 12.8"></path>', // Básquet
  guante: '<path d="M7 10V7a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v6a5 5 0 0 1-5 5H9a2 2 0 0 1-2-2z"></path><path d="M7 12H5.5A1.5 1.5 0 0 1 4 10.5 1.5 1.5 0 0 1 5.5 9H7M8 21h8"></path>', // Box
  persona: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1.5-4.5 4.5-6.5 8-6.5s6.5 2 8 6.5"></path>', // Quién soy
  camara: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"></path><circle cx="12" cy="13.5" r="3.5"></circle>', // Fotos (panel)
  tablero: '<rect x="3" y="3" width="7" height="9" rx="1"></rect><rect x="14" y="3" width="7" height="5" rx="1"></rect><rect x="14" y="12" width="7" height="9" rx="1"></rect><rect x="3" y="16" width="7" height="5" rx="1"></rect>', // Resumen (panel)
  cuadro: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="m21 16-5-5-8 8"></path>', // Arte (panel)
  documento: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path><path d="M14 3v5h5M9 13h6M9 17h4"></path>', // CV (panel)
  controles: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"></path><circle cx="16" cy="6" r="2"></circle><circle cx="10" cy="12" r="2"></circle><circle cx="18" cy="18" r="2"></circle>', // Ajustes (panel)
  anterior: '<path d="M19 12H5M11 6l-6 6 6 6"></path>', // Flecha (mesa de fotos)
  siguiente: '<path d="M5 12h14M13 6l6 6-6 6"></path>', // Flecha (mesa de fotos)
  abajo: '<path d="M12 5v14M6 13l6 6 6-6"></path>', // Flecha (Inicio)
  pausa: '<circle cx="12" cy="12" r="9"></circle><path d="M10 9v6M14 9v6"></path>', // Cinta de tecnologías
  ventana: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"></path>', // FLOX Web
  flujo: '<circle cx="6" cy="6" r="2.5"></circle><circle cx="6" cy="18" r="2.5"></circle><circle cx="18" cy="12" r="2.5"></circle><path d="M6 8.5v7M8.5 6H11a4 4 0 0 1 4 4v.5M8.5 18H11a4 4 0 0 0 4-4v-.5"></path>', // FLOX Auto
  sensor: '<circle cx="12" cy="12" r="2"></circle><path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a9.9 9.9 0 0 0 0 14M19 5a9.9 9.9 0 0 1 0 14"></path>', // FLOX Sense
  desplegar: '<path d="m6 9 6 6 6-6"></path>', // Servicios de FLOX
  cerrar: '<path d="M6 6l12 12M18 6 6 18"></path>', // Visor de video
  asa: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"></path>', // Arrastrar (panel)
  subir: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path>', // Subir imágenes (panel)
};
