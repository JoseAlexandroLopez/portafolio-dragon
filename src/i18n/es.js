// Todos los textos fijos del sitio, en español. Cada clave tiene su par en en.js.
// Los del panel (La guarida) no están aquí: solo se usa en español.
// Lo que falta va entre corchetes.

export const es = {
  comunes: {
    cargando: 'Cargando…',
    pestana: '(se abre en otra pestaña)',
    hoy: 'hoy',
    saltar: 'Saltar al contenido',
    secciones: 'Secciones',
  },

  falta: {
    titulo: '[título]',
    tituloVideo: '[título del video]',
    nombre: '[nombre]',
    portada: '[portada]',
    foto: '[foto]',
    pie: '[pie de foto]',
    obra: '[obra]',
    cuadro: '[tu cuadro]',
  },

  encabezado: {
    inicio: 'Alexandro López, ir al inicio',
    idioma: 'Idioma',
    cv: 'Descargar CV',
  },

  // "pestana" es el título de la pestaña y "descripcion", la meta description.
  secciones: {
    inicio: {
      nombre: 'Inicio',
      titulo: 'Despierta al dragón',
      pestana: 'Alexandro López · Ingeniero de Sistemas',
      descripcion:
        'Portafolio de Alexandro López, ingeniero de Sistemas e Informática en Cusco, Perú. Desarrollo web y móvil, diseño UI/UX y automatizaciones.',
    },
    sobreMi: {
      nombre: 'Quién está detrás del dragón',
      titulo: 'Hola, soy Alexandro.',
    },
    habilidades: {
      nombre: 'Habilidades',
      titulo: 'Mi sol de técnicas',
      pestana: 'Habilidades · Alexandro López',
      descripcion:
        'Las áreas que domina Alexandro López, qué tan hondo llega en cada una, sus herramientas y los proyectos donde las aplicó.',
    },
    proyectos: {
      nombre: 'Proyectos',
      titulo: 'Expedientes',
      pestana: 'Proyectos · Alexandro López',
      descripcion:
        'Los proyectos de Alexandro López, contados como expedientes: el problema, cómo lo enfrentó y qué cambió.',
    },
    trayectoria: {
      nombre: 'Trayectoria',
      titulo: 'El camino hasta aquí',
      pestana: 'Trayectoria · Alexandro López',
      descripcion:
        'Los estudios, trabajos y emprendimientos de Alexandro López, y los certificados que reunió en el camino.',
    },
    certificados: {
      nombre: 'Certificados',
      titulo: 'Mi libro de sellos',
    },
    flox: {
      nombre: 'FLOX',
      titulo: 'FLOX · Vende más y pierde menos',
      pestana: 'FLOX · Alexandro López',
      descripcion:
        'FLOX, el emprendimiento de Alexandro López en Cusco: páginas web, cartas digitales con QR, apps a medida y automatizaciones por WhatsApp.',
    },
    fueraDelCodigo: {
      nombre: 'Fuera del código',
      titulo: 'Lo que hago cuando cierro la laptop',
      pestana: 'Fuera del código · Alexandro López',
      descripcion:
        'Los hobbies de Alexandro López en minijuegos: pintura, ajedrez, básquet y box. También su galería de arte.',
    },
    contacto: {
      nombre: 'Contacto',
      titulo: '¿Construimos algo juntos?',
      pestana: 'Contacto · Alexandro López',
      descripcion:
        'Escríbele una carta a Alexandro López: una web, una automatización o un proyecto IoT. El dragón la entrega.',
    },
  },

  estados: {
    error: {
      titulo: 'El dragón perdió la señal',
      texto: 'No pude cargar esta parte. Revisa tu conexión e inténtalo otra vez.',
      reintentar: 'Reintentar',
    },
    vacio: {
      otra: 'El dragón todavía está llenando esta escama.',
      proyectos: 'El dragón todavía está sellando estos expedientes.',
      habilidades: 'Este sol todavía no sale. El dragón puso mal la alarma.',
      trayectoria: 'El dragón salió a explorar el camino. Ya vuelve con el mapa.',
      certificados:
        'Al dragón se le secó la tinta de los sellos. Ya está trayendo más.',
      fotos: 'El dragón parpadeó y salió movido. Pronto habrá otra foto.',
      obras: 'Pintura fresca: el dragón todavía está dando los últimos trazos.',
      videos: 'El dragón sigue editando. Dice que solo falta un corte más.',
      hobbies: 'El dragón salió a jugar y se llevó todos los juegos.',
    },
  },

  noEncontrada: {
    etiqueta: 'Sin señal',
    titulo: 'Te perdiste en la montaña',
    descripcion: 'Esta página no existe en el portafolio de Alexandro López.',
    parrafo: 'Aquí no hay página, solo un dragón durmiendo. Mejor no lo despiertes.',
    boton: 'Volver al inicio',
  },

  secretos: {
    secreto: (n, total) => `Secreto ${n} de ${total}`,
    llevas: (n) => `Llevas ${n}`,
    titulos: { leyenda: 'Modo leyenda', reinicio: 'Secretos en cero' },
    // Lo que dice cada aviso. El número es el de SECRETOS (data/secretos.js).
    mensajes: {
      1: 'Despertaste al dragón. Pide un café antes de escupir fuego.',
      2: 'Siete toques al sol. Ya te toca ponerte bloqueador.',
      3: 'Código Konami aceptado. No hay 30 vidas, pero sí mi respeto.',
      4: 'Jaque mate. El rey pide revancha y un abogado.',
      5: 'Tres seguidas. El aro ya te saluda por tu nombre.',
      6: 'Llegaste al final del camino. Tus rodillas piden descanso.',
      7: 'Carta sellada. El dragón prometió no quemarla.',
      leyenda:
        'La columna ya es de oro y el dragón pide aumento. En el Inicio puedes reiniciar los secretos.',
      reinicio: 'El dragón se volvió a dormir y no recuerda nada.',
    },
    tarjeta: {
      rotulo: 'Secretos',
      pregunta: (total) => `¿Encontraste los ${total}?`,
      llevas: (n, total) => `Llevas ${n} de ${total}`,
      leyenda: 'Modo leyenda',
      todos: (total) => `Los ${total} son tuyos`,
      reiniciar: 'Reiniciar secretos',
    },
  },

  inicio: {
    // La última palabra del título va en bermellón.
    hero: {
      titulo: 'Despierto ideas y las convierto en',
      destacado: 'sistemas.',
      parrafo:
        'Soy Alexandro López, ingeniero de Sistemas e Informática en Cusco. Diseño interfaces, desarrollo webs y apps móviles, y conecto todo con datos, redes y automatización.',
      expedientes: 'Ver expedientes',
      conoceme: 'Conóceme',
      hablemos: 'Hablemos',
      ahora: 'Ahora',
      chips: [
        'Desarrollando Travelia, app móvil',
        'Fundador de FLOX',
        'Certificado CCNA · Cisco',
      ],
    },
    escena: {
      despierto: 'El dragón despierto delante del sol bermellón',
      dormido: 'El dragón dormido, apenas visible',
      soyYo: 'Este soy yo',
    },
    boton: {
      dormido: {
        texto: 'Mantén',
        pista: 'para despertar',
        etiqueta: 'Mantén para despertar al dragón que está detrás de mí',
      },
      despierto: {
        texto: 'Despierto',
        pista: 'toca para dormirlo',
        etiqueta: 'Despierto: toca para dormirlo otra vez',
      },
    },
    retrato: {
      alt: 'Retrato de Alexandro López',
      foto: '[Tu foto]',
      pista: 'recortada, sin fondo, de pecho para arriba',
    },
    cinta: {
      pausar: 'Pausar la cinta',
      mover: 'Mover la cinta',
      tecnologias: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'UI/UX',
        'Apps móviles',
        'SQL Server',
        'Cisco CCNA',
        'AnyLogic',
        'n8n',
        'Arduino',
        'Adobe',
      ],
    },
    recorrido: {
      etiqueta: 'El recorrido',
      titulo: 'Recorre al dragón, escama por escama.',
      escamas: {
        habilidades: 'Mi sol de técnicas',
        proyectos: 'Expedientes resueltos',
        trayectoria: 'El camino hasta aquí',
        certificados: 'Mi libro de sellos',
        flox: 'Mi emprendimiento en video',
        fueraDelCodigo: 'Pintura, ajedrez, básquet y box',
        contacto: 'Sella tu mensaje',
      },
    },
  },

  // \u00a0 y \u2060 son invisibles: evitan cortes de línea en "Continental ·" y "2022–2026".
  sobreMi: {
    bio: [
      'Soy de Cusco y acabo de egresar de Ingeniería de Sistemas e Informática en la Universidad Continental. Me gusta entender cómo funcionan las cosas y después construirlas: una web, una app, una red o un sensor con Arduino.',
      'Fuera de la pantalla entreno box tres veces por semana, juego ajedrez y básquet, pinto, y grabo y edito los videos de FLOX.',
    ],
    datos: [
      { nombre: 'Base', valor: 'Cusco, Perú' },
      { nombre: 'Estudios', valor: 'U. Continental\u00a0· 2022\u2060–\u20602026' },
      { nombre: 'Idiomas', valor: 'Español e inglés' },
      { nombre: 'Ahora', valor: 'Travelia y FLOX' },
    ],
    curioso: {
      nombre: 'Dato curioso',
      valor: '[Algo de ti que nadie adivinaría]',
    },
  },

  fotos: {
    mesa: 'Mis fotos',
    foto: 'Foto',
    de: 'de',
    toca: 'Desliza o toca la foto para pasar a la siguiente',
    pasar: 'Pasar a la siguiente',
    anterior: 'Foto anterior',
    siguiente: 'Foto siguiente',
  },

  habilidades: {
    intro:
      'Cada llama es un área de la Ingeniería de Sistemas e Informática. Su largo muestra qué tan hondo la domino. Toca una para ver herramientas y proyectos.',
    areas: 'Áreas',
    nivelLlama: (n) => `nivel ${n} de 5`,
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    nivel: (n) => `Nivel ${n} de 5`,
    herramientas: 'Herramientas',
    proyecto: 'Lo apliqué en',
  },

  proyectos: {
    intro:
      'Cada proyecto es un caso resuelto: el problema, cómo lo enfrenté y qué cambió. Gira la baraja para abrir otro expediente.',
    filtrar: 'Filtrar por área',
    todos: 'Todos',
    baraja: 'Baraja de expedientes',
    abrir: 'Abrir expediente',
    expediente: 'Expediente',
    de: 'de',
    anterior: 'Expediente anterior',
    siguiente: 'Expediente siguiente',
    rol: 'Rol',
    demo: 'Ver demo',
    codigo: 'Ver código',
    problema: 'Problema',
    solucion: 'Solución',
    resultado: 'Resultado',
    stack: 'Stack',
    portada: (titulo) => `Portada de ${titulo}`,
    galeria: 'Galería',
    imagen: (titulo, n, total) => `${titulo}, imagen ${n} de ${total}`,
    ampliar: (texto) => `Ver en grande: ${texto} (se abre en otra pestaña)`,
    volver: 'Todos los expedientes',
    noEsta: 'Este expediente no existe',
    noEstaTexto: 'O el dragón todavía lo guarda bajo llave. Mira los que ya abrí.',
  },

  trayectoria: {
    intro:
      'Baja y el dragón avanza por las montañas: cada sol se enciende cuando llega. También puedes usar las flechas.',
    camino: 'Camino de etapas',
    anterior: 'Etapa anterior',
    siguiente: 'Etapa siguiente',
    etapa: (n, total) => `Etapa ${n} de ${total}`,
    aqui: 'Estás aquí',
    // Última parada del camino: lo que sigue.
    meta: { rotulo: 'Próximo', titulo: '[Tu siguiente meta]' },
  },

  certificados: {
    reunidos: (n) => `Sellos reunidos: ${n}`,
    toca: 'Toca uno para abrirlo',
    sellos: 'Sellos',
    pendiente: 'Sello pendiente',
    sello: 'Sello',
    institucion: 'Institución',
    fecha: 'Fecha',
    credencial: 'ID de la credencial',
    pdf: 'Ver certificado (PDF)',
    verificar: 'Verificar',
  },

  // Salen de contenido/flox/flox-portafolio.md.
  flox: {
    intro:
      'Fundé FLOX en Cusco para acercar la tecnología a negocios turísticos, comercios y productores. Hago páginas web, cartas digitales con QR, apps y sistemas a medida, y automatizaciones por WhatsApp. Visito cada negocio, muestro una demo con sus datos y lo dejo funcionando.',
    visita: 'Visita FLOX',
    verVideos: 'Ver los videos',
    tarjeta: {
      logo: 'Logo de FLOX: una chakana dibujada como placa electrónica y debajo la palabra FLOX',
      lema: 'Tecnología hecha en Cusco',
      paleta: 'Paleta de FLOX',
      colores: {
        fucsia: 'Fucsia',
        morado: 'Morado andino',
        naranja: 'Naranja',
        amarillo: 'Amarillo inti',
        turquesa: 'Turquesa',
        crema: 'Crema',
      },
    },
    lineas: {
      etiqueta: 'Servicios',
      titulo: 'FLOX tiene tres líneas',
      intro: 'Toca un servicio para ver qué incluye y para quién es.',
      nota: 'Además hago apps y sistemas a medida.',
      pronto: 'Próximamente',
      // La clave es la de LINEAS (data/flox.js).
      servicios: {
        web: [
          {
            nombre: 'Página web',
            texto:
              'Web de una página o completa, con galería, mapa, reservas y botón de WhatsApp. Para restaurantes, hostales, agencias y tiendas.',
          },
          {
            nombre: 'Carta digital con QR',
            texto:
              'Carta en español e inglés, precios en soles o dólares, foto de cada plato y pedido desde la mesa. El dueño cambia precios desde su celular. Para restaurantes, picanterías y cafeterías.',
          },
          {
            nombre: 'Perfil de Google Maps y redes',
            texto:
              'Configuro tu perfil para que los clientes te encuentren. Para cualquier negocio local.',
          },
          {
            nombre: 'Portafolio profesional',
            texto:
              'Perfil con foto, CV en PDF, habilidades, proyectos, testimonios y WhatsApp. Para guías de turismo, profesionales con consulta propia, creativos y estudiantes.',
          },
          {
            nombre: 'Tienda online',
            texto:
              'Catálogo, carrito, pagos con Yape, Plin, PayPal o tarjeta, seguimiento del pedido y panel con inventario. Para productores y marcas que venden por internet.',
          },
        ],
        auto: [
          {
            nombre: 'Chatbot de WhatsApp con IA',
            texto:
              'Responde a tus clientes las 24 horas y toma reservas. Para restaurantes, hostales y agencias.',
          },
          {
            nombre: 'Sistema de citas y recordatorios',
            texto:
              'Tus clientes reservan solos por WhatsApp, reciben un recordatorio y, si alguien cancela, el turno se libera. Para consultorios, barberías y spas.',
          },
          {
            nombre: 'Automatizaciones con N8N',
            texto:
              'Reportes y seguimientos que se hacen solos. Para negocios con tareas que se repiten.',
          },
        ],
        sense: [
          {
            nombre: 'Sensores IoT',
            texto:
              'Sensores con ESP32, alertas por WhatsApp y panel web: temperatura de refrigeradoras, nivel de tanques, consumo eléctrico, CO₂ y heladas. Para restaurantes, hoteles, farmacias y productores.',
          },
        ],
      },
    },
    videos: {
      etiqueta: 'Videos',
      titulo: 'En video',
      intro:
        'Grabo y edito los videos de FLOX: proyectos, procesos y consejos para negocios.',
      reproducir: 'Reproducir video: ',
      nueva: ' (se abre en TikTok, en otra pestaña)',
      anterior: 'Videos anteriores',
      siguiente: 'Videos siguientes',
      cerrar: 'Cerrar video',
      cargando: 'Cargando el video de TikTok…',
      reproductor: (titulo) => `Reproductor de TikTok: ${titulo}`,
      enTikTok: 'Ver en TikTok',
    },
    demos: {
      etiqueta: 'Demos',
      titulo: 'Demos de FLOX',
      intro: 'Abre una para ver qué problema resuelve y cómo funciona.',
      todos: 'Ver todos los proyectos',
      anterior: 'Demos anteriores',
      siguiente: 'Demos siguientes',
    },
  },

  hobbies: {
    intro:
      'Pinto y dibujo, juego ajedrez, encesto y entreno box tres veces por semana. Cada hobby es un minijuego: pruébalos.',
    videos: 'También edito videos: míralos en FLOX',
    secretos: (n, total) => `Secretos encontrados: ${n} de ${total}`,
    momentos: {
      intro: 'Otros momentos lejos del teclado.',
      anterior: 'Fotos anteriores',
      siguiente: 'Fotos siguientes',
    },
    galeria: {
      etiqueta: 'Arte',
      titulo: 'Mi galería',
      intro: 'Toca una obra para verla entera.',
      ver: 'Ver obra: ',
      cerrar: 'Cerrar obra',
    },
    // La clave es el ícono del juego (data/hobbies.js).
    juegos: {
      pincel: {
        nombre: 'Pintura y dibujo',
        titulo: 'Raspa para descubrir',
        reto: 'Pasa el pincel sobre la tinta y aparece una de mis pinturas. Debajo hay una galería con todas.',
      },
      torre: {
        nombre: 'Ajedrez',
        titulo: 'Mate en una jugada',
        texto: 'Pienso varias jugadas adelante, en el tablero y en el código.',
        reto: 'Juegan las rojas: ¿cuál es el mate?',
      },
      balon: {
        nombre: 'Básquet',
        titulo: 'Encesta uno',
        reto: 'Jala el balón hacia atrás y suéltalo. El ángulo importa, como en todo.',
      },
      guante: {
        nombre: 'Box',
        titulo: 'Tres rounds por semana',
        texto:
          'Entreno box tres veces por semana. La disciplina del ring vuelve conmigo al código.',
      },
    },
    raspa: {
      pista: 'Raspa aquí',
      mostrar: 'Mostrar todo',
      otro: 'Otro cuadro',
      tapar: 'Volver a tapar',
      aparecio: 'Apareció',
    },
    ajedrez: {
      tablero: 'Tablero de ajedrez. Muévete con las flechas y elige con Enter.',
      piezas: {
        rojas: {
          rey: 'rey rojo',
          torre: 'torre roja',
          caballo: 'caballo rojo',
          peon: 'peón rojo',
        },
        negras: {
          rey: 'rey negro',
          torre: 'torre negra',
          caballo: 'caballo negro',
          peon: 'peón negro',
        },
      },
      vacia: 'vacía',
      posible: 'jugada posible',
      pista: 'Toca una pieza roja y después la casilla a donde va.',
      fallo: 'Todavía no es mate. Prueba otra jugada.',
      mate: 'Jaque mate: la torre llega a d8 y los peones encierran a su propio rey.',
      ver: 'Ver respuesta',
      otraVez: 'Jugar otra vez',
    },
    basquet: {
      cancha: 'Cancha de básquet con un balón y un aro',
      angulo: 'Ángulo',
      fuerza: 'Fuerza',
      lanzar: 'Lanzar',
      marcador: (n, racha, mejor) =>
        `Encestes: ${n} · Racha: ${racha} · Mejor racha: ${mejor}`,
      canasta: 'Canasta. El aro se mueve: apunta otra vez.',
      fallo: 'Casi. Cambia el ángulo o la fuerza.',
    },
    box: {
      reloj: (n) => `Tiempo del round ${n}`,
      round: (n, total) => `Round ${n} de ${total}`,
      iniciar: (n) => `Iniciar round ${n}`,
      pausar: 'Pausar',
      seguir: 'Continuar',
      reiniciar: 'Reiniciar',
      termino: (n, total) => `Terminó el round ${n} de ${total}. Respira.`,
      listo: 'Tres rounds completos. Buen trabajo.',
    },
  },

  contacto: {
    intro:
      'Cuéntame tu idea: una web, una automatización o algo que se conecte al mundo real. Lo conversamos.',
    enlaces: 'Mis enlaces',
    desde: ['Desde', 'Cusco, Perú'],
    flox: 'Sitio web y redes',
    carta: {
      carta: 'Escríbeme una carta',
      saludo: 'Querido Alexandro:',
      nombre: ['Tu nombre', 'Miguel'],
      correo: ['Tu correo', 'miguel@correo.com'],
      quiero: 'Quiero (opcional)',
      mensaje: ['Tu mensaje', 'Hola Alexandro, tengo una idea para…'],
      trampa: 'No llenes esta casilla',
      nota: 'Al sellarlo, el dragón entrega tu mensaje.',
      sellar: 'Sellar',
      yEnviar: 'y enviar',
      enviando: 'Enviando…',
      fallo:
        'No pude entregar tu mensaje. Tu texto sigue aquí: revisa tu conexión y séllalo otra vez.',
      errores: {
        falta: {
          nombre: 'Escribe tu nombre.',
          correo: 'Escribe tu correo, para poder responderte.',
          mensaje: 'Escribe tu mensaje.',
        },
        formato: 'Revisa el correo. Debe verse así: nombre@dominio.com',
        largo: (n) => `Usa ${n} caracteres como máximo.`,
      },
    },
    entregada: {
      titulo: 'Mensaje entregado',
      texto: (nombre, correo) =>
        `Gracias, ${nombre}. El dragón ya lo trajo. Te respondo a ${correo}.`,
      otra: 'Escribir otra carta',
    },
  },

  // La clave es lo que se guarda en Supabase.
  opciones: {
    areas: {
      web: 'Web',
      movil: 'Móvil',
      redes: 'Redes',
      datos: 'Datos',
      automatizacion: 'Automatización',
      diseno: 'Diseño',
      emprendimiento: 'Emprendimiento',
      iot: 'IoT',
    },
    tiposProyecto: { real: 'Real', demo: 'Demo', universidad: 'Universidad' },
    estadosProyecto: {
      idea: 'Idea',
      investigacion: 'Investigación',
      en_desarrollo: 'En desarrollo',
      en_marcha: 'En marcha',
      terminado: 'Terminado',
    },
    tiposTrayectoria: {
      estudio: 'Estudio',
      trabajo: 'Trabajo',
      emprendimiento: 'Emprendimiento',
      investigacion: 'Investigación',
    },
    tiposObra: { pintura: 'Pintura', dibujo: 'Dibujo', foto: 'Foto' },
    // Los enlaces de contacto salen en este orden.
    canales: {
      correo: 'Correo',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      github: 'GitHub',
      flox: 'FLOX',
    },
    // Opciones de "Quiero". En la tabla mensajes se guarda el texto en español.
    intereses: {
      web: 'Una web',
      automatizar: 'Automatizar algo',
      iot: 'Un proyecto IoT',
      contratar: 'Contratarte',
    },
  },
}
