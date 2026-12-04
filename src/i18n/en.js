// Textos fijos en inglés. Las claves son las mismas de es.js.

export const en = {
  comunes: {
    cargando: 'Loading…',
    pestana: '(opens in a new tab)',
    hoy: 'today',
    saltar: 'Skip to content',
    secciones: 'Sections',
  },

  falta: {
    titulo: '[title]',
    tituloVideo: '[video title]',
    nombre: '[name]',
    portada: '[cover]',
    foto: '[photo]',
    pie: '[caption]',
    obra: '[artwork]',
    cuadro: '[your painting]',
  },

  encabezado: {
    inicio: 'Alexandro López, go to home',
    idioma: 'Language',
    cv: 'Download CV',
  },

  secciones: {
    inicio: {
      nombre: 'Home',
      titulo: 'Wake the dragon',
      pestana: 'Alexandro López · Systems Engineer',
      descripcion:
        'Portfolio of Alexandro López, a Systems and Computer engineer in Cusco, Peru. Web and mobile development, UI/UX design and automation.',
    },
    sobreMi: {
      nombre: 'Who’s behind the dragon',
      titulo: 'Hi, I’m Alexandro.',
    },
    habilidades: {
      nombre: 'Skills',
      titulo: 'My sun of skills',
      pestana: 'Skills · Alexandro López',
      descripcion:
        'The areas Alexandro López works in, how deep he goes in each one, his tools and the projects where he used them.',
    },
    proyectos: {
      nombre: 'Projects',
      titulo: 'Case files',
      pestana: 'Projects · Alexandro López',
      descripcion:
        'Projects by Alexandro López, told as case files: the problem, how he faced it and what changed.',
    },
    trayectoria: {
      nombre: 'Career',
      titulo: 'The road so far',
      pestana: 'Career · Alexandro López',
      descripcion:
        'The studies, jobs and ventures of Alexandro López, and the certificates he collected along the way.',
    },
    certificados: {
      nombre: 'Certificates',
      titulo: 'My book of seals',
    },
    flox: {
      nombre: 'FLOX',
      titulo: 'FLOX · Sell more, lose less',
      pestana: 'FLOX · Alexandro López',
      descripcion:
        'FLOX, the venture of Alexandro López in Cusco: websites, QR digital menus, custom apps and WhatsApp automations.',
    },
    fueraDelCodigo: {
      nombre: 'Beyond the code',
      titulo: 'What I do when I close the laptop',
      pestana: 'Beyond the code · Alexandro López',
      descripcion:
        'The hobbies of Alexandro López as mini-games: painting, chess, basketball and boxing. Plus his art gallery.',
    },
    contacto: {
      nombre: 'Contact',
      titulo: 'Shall we build something together?',
      pestana: 'Contact · Alexandro López',
      descripcion:
        'Write a letter to Alexandro López: a website, an automation or an IoT project. The dragon delivers it.',
    },
  },

  estados: {
    error: {
      titulo: 'The dragon lost its signal',
      texto: 'I couldn’t load this part. Check your connection and try again.',
      reintentar: 'Try again',
    },
    vacio: {
      otra: 'The dragon is still filling in this scale.',
      proyectos: 'The dragon is still stamping these case files.',
      habilidades: 'This sun hasn’t risen yet. The dragon set the wrong alarm.',
      trayectoria: 'The dragon is out exploring the path. Back soon with the map.',
      certificados: 'The dragon ran out of ink for the seals. More is on the way.',
      fotos: 'The dragon blinked and came out blurry. Another photo is coming.',
      obras: 'Wet paint: the dragon is still adding the last strokes.',
      videos: 'The dragon is still editing. Just one more cut, it says.',
      hobbies: 'The dragon went out to play and took all the games.',
    },
  },

  noEncontrada: {
    etiqueta: 'No signal',
    titulo: 'You got lost in the mountains',
    descripcion: 'This page doesn’t exist in the portfolio of Alexandro López.',
    parrafo: 'There’s no page here, just a sleeping dragon. Better not wake it.',
    boton: 'Back to home',
  },

  secretos: {
    secreto: (n, total) => `Secret ${n} of ${total}`,
    llevas: (n) => `You have ${n}`,
    titulos: { leyenda: 'Legend mode', reinicio: 'Secrets back to zero' },
    mensajes: {
      1: 'You woke the dragon. It wants coffee before breathing fire.',
      2: 'Seven taps on the sun. Time for some sunscreen.',
      3: 'Konami code accepted. No 30 lives, but you have my respect.',
      4: 'Checkmate. The king wants a rematch and a lawyer.',
      5: 'Three in a row. The hoop now knows your name.',
      6: 'You reached the end of the path. Your knees want a break.',
      7: 'Letter sealed. The dragon promised not to burn it.',
      leyenda:
        'The column is now gold and the dragon wants a raise. You can reset the secrets on the Home page.',
      reinicio: 'The dragon went back to sleep and remembers nothing.',
    },
    tarjeta: {
      rotulo: 'Secrets',
      pregunta: (total) => `Did you find all ${total}?`,
      llevas: (n, total) => `You have ${n} of ${total}`,
      leyenda: 'Legend mode',
      todos: (total) => `All ${total} are yours`,
      reiniciar: 'Reset secrets',
    },
  },

  inicio: {
    hero: {
      titulo: 'I wake ideas up and turn them into',
      destacado: 'systems.',
      parrafo:
        'I’m Alexandro López, a Systems and Computer engineer in Cusco. I design interfaces, build websites and mobile apps, and connect it all with data, networks and automation.',
      expedientes: 'See case files',
      conoceme: 'Meet me',
      hablemos: 'Let’s talk',
      ahora: 'Now',
      chips: [
        'Building Travelia, a mobile app',
        'Founder of FLOX',
        'CCNA certificate · Cisco',
      ],
    },
    escena: {
      despierto: 'The dragon awake in front of the vermilion sun',
      dormido: 'The dragon asleep, barely visible',
      soyYo: 'This is me',
    },
    boton: {
      dormido: {
        texto: 'Hold',
        pista: 'to wake it',
        etiqueta: 'Hold to wake it: the dragon behind me',
      },
      despierto: {
        texto: 'Awake',
        pista: 'tap to let it sleep',
        etiqueta: 'Awake: tap to let it sleep again',
      },
    },
    retrato: {
      alt: 'Portrait of Alexandro López',
      foto: '[Your photo]',
      pista: 'cut out, no background, chest up',
    },
    cinta: {
      pausar: 'Pause the ticker',
      mover: 'Play the ticker',
      tecnologias: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'UI/UX',
        'Mobile apps',
        'SQL Server',
        'Cisco CCNA',
        'AnyLogic',
        'n8n',
        'Arduino',
        'Adobe',
      ],
    },
    recorrido: {
      etiqueta: 'The tour',
      titulo: 'Explore the dragon, scale by scale.',
      escamas: {
        habilidades: 'My sun of skills',
        proyectos: 'Solved case files',
        trayectoria: 'The road so far',
        certificados: 'My book of seals',
        flox: 'My venture on video',
        fueraDelCodigo: 'Painting, chess, basketball and boxing',
        contacto: 'Seal your message',
      },
    },
  },

  sobreMi: {
    bio: [
      'I’m from Cusco and I just finished Systems and Computer Engineering at Universidad Continental. I like to understand how things work and then build them: a website, an app, a network or an Arduino sensor.',
      'Away from the screen I box three times a week, play chess and basketball, paint, and film and edit the FLOX videos.',
    ],
    datos: [
      { nombre: 'Base', valor: 'Cusco, Peru' },
      { nombre: 'Education', valor: 'U. Continental\u00a0· 2022\u2060–\u20602026' },
      { nombre: 'Languages', valor: 'Spanish and English' },
      { nombre: 'Now', valor: 'Travelia and FLOX' },
    ],
    curioso: {
      nombre: 'Fun fact',
      valor: '[Something nobody would guess about you]',
    },
  },

  fotos: {
    mesa: 'My photos',
    foto: 'Photo',
    de: 'of',
    toca: 'Swipe or tap the photo to see the next one',
    pasar: 'Go to the next one',
    anterior: 'Previous photo',
    siguiente: 'Next photo',
  },

  habilidades: {
    intro:
      'Each flame is an area of Systems and Computer Engineering. Its length shows how deep I go. Tap one to see tools and projects.',
    areas: 'Areas',
    nivelLlama: (n) => `level ${n} of 5`,
    anterior: 'Previous',
    siguiente: 'Next',
    nivel: (n) => `Level ${n} of 5`,
    herramientas: 'Tools',
    proyecto: 'I used it in',
  },

  proyectos: {
    intro:
      'Each project is a solved case: the problem, how I faced it and what changed. Spin the deck to open another case file.',
    filtrar: 'Filter by area',
    todos: 'All',
    baraja: 'Deck of case files',
    abrir: 'Open case file',
    expediente: 'Case file',
    de: 'of',
    anterior: 'Previous case file',
    siguiente: 'Next case file',
    rol: 'Role',
    demo: 'View demo',
    codigo: 'View code',
    problema: 'Problem',
    solucion: 'Solution',
    resultado: 'Result',
    stack: 'Stack',
    portada: (titulo) => `Cover of ${titulo}`,
    galeria: 'Gallery',
    imagen: (titulo, n, total) => `${titulo}, image ${n} of ${total}`,
    ampliar: (texto) => `View full size: ${texto} (opens in a new tab)`,
    volver: 'All case files',
    noEsta: 'This case file doesn’t exist',
    noEstaTexto: 'Or the dragon still keeps it locked up. Check out the ones I’ve opened.',
  },

  trayectoria: {
    intro:
      'Scroll down and the dragon walks through the mountains: each sun lights up when it arrives. You can use the arrows too.',
    camino: 'Path of stages',
    anterior: 'Previous stage',
    siguiente: 'Next stage',
    etapa: (n, total) => `Stage ${n} of ${total}`,
    aqui: 'You are here',
    meta: { rotulo: 'Next', titulo: '[Your next goal]' },
  },

  certificados: {
    reunidos: (n) => `Seals collected: ${n}`,
    toca: 'Tap one to open it',
    sellos: 'Seals',
    pendiente: 'Pending seal',
    sello: 'Seal',
    institucion: 'Institution',
    fecha: 'Date',
    credencial: 'Credential ID',
    pdf: 'View certificate (PDF)',
    verificar: 'Verify',
  },

  flox: {
    intro:
      'I founded FLOX in Cusco to bring technology to tourism businesses, shops and producers. I build websites, QR digital menus, custom apps and systems, and WhatsApp automations. I visit each business, show a demo with its own data and leave everything up and running.',
    visita: 'Visit FLOX',
    verVideos: 'Watch the videos',
    tarjeta: {
      logo: 'FLOX logo: a chakana drawn as a circuit board above the word FLOX',
      lema: 'Technology made in Cusco',
      paleta: 'FLOX palette',
      colores: {
        fucsia: 'Fuchsia',
        morado: 'Andean purple',
        naranja: 'Orange',
        amarillo: 'Inti yellow',
        turquesa: 'Turquoise',
        crema: 'Cream',
      },
    },
    lineas: {
      etiqueta: 'Services',
      titulo: 'FLOX has three lines',
      intro: 'Tap a service to see what it includes and who it’s for.',
      nota: 'I also build custom apps and systems.',
      pronto: 'Coming soon',
      servicios: {
        web: [
          {
            nombre: 'Website',
            texto:
              'One-page or full website with gallery, map, bookings and a WhatsApp button. For restaurants, hostels, travel agencies and shops.',
          },
          {
            nombre: 'QR digital menu',
            texto:
              'Menu in Spanish and English, prices in soles or dollars, a photo of every dish and ordering from the table. Owners update prices from their phone. For restaurants, picanterías and cafés.',
          },
          {
            nombre: 'Google Maps and social media setup',
            texto:
              'I set up your profile so customers can find you. For any local business.',
          },
          {
            nombre: 'Professional portfolio',
            texto:
              'Profile with photo, PDF résumé, skills, projects, testimonials and WhatsApp. For tour guides, independent professionals, creatives and students.',
          },
          {
            nombre: 'Online store',
            texto:
              'Catalog, cart, payments with Yape, Plin, PayPal or card, order tracking and an admin panel with inventory. For producers and brands selling online.',
          },
        ],
        auto: [
          {
            nombre: 'AI WhatsApp chatbot',
            texto:
              'Answers your customers 24/7 and takes bookings. For restaurants, hostels and travel agencies.',
          },
          {
            nombre: 'Appointments and reminders',
            texto:
              'Customers book on their own via WhatsApp, get a reminder, and cancelled slots free up automatically. For clinics, barbershops and spas.',
          },
          {
            nombre: 'N8N automations',
            texto:
              'Reports and follow-ups that run on their own. For businesses with repetitive tasks.',
          },
        ],
        sense: [
          {
            nombre: 'IoT sensors',
            texto:
              'ESP32 sensors with WhatsApp alerts and a web dashboard: fridge temperature, tank levels, power use, CO₂ and frost. For restaurants, hotels, pharmacies and farmers.',
          },
        ],
      },
    },
    videos: {
      etiqueta: 'Videos',
      titulo: 'On video',
      intro:
        'I film and edit the FLOX videos: projects, processes and tips for businesses.',
      reproducir: 'Play video: ',
      nueva: ' (opens on TikTok, in a new tab)',
      anterior: 'Previous videos',
      siguiente: 'Next videos',
      cerrar: 'Close video',
      cargando: 'Loading the TikTok video…',
      reproductor: (titulo) => `TikTok player: ${titulo}`,
      enTikTok: 'Watch on TikTok',
    },
    demos: {
      etiqueta: 'Demos',
      titulo: 'FLOX demos',
      intro: 'Open one to see the problem it solves and how it works.',
      todos: 'See all projects',
      anterior: 'Previous demos',
      siguiente: 'Next demos',
    },
  },

  hobbies: {
    intro:
      'I paint and draw, play chess, shoot hoops and box three times a week. Each hobby is a mini-game: give them a try.',
    videos: 'I also edit videos: watch them in FLOX',
    secretos: (n, total) => `Secrets found: ${n} of ${total}`,
    momentos: {
      intro: 'Other moments away from the keyboard.',
      anterior: 'Previous photos',
      siguiente: 'Next photos',
    },
    galeria: {
      etiqueta: 'Art',
      titulo: 'My gallery',
      intro: 'Tap an artwork to see it in full.',
      ver: 'View artwork: ',
      cerrar: 'Close artwork',
    },
    juegos: {
      pincel: {
        nombre: 'Painting and drawing',
        titulo: 'Scratch to reveal',
        reto: 'Brush over the ink and one of my paintings appears. There’s a gallery with all of them below.',
      },
      torre: {
        nombre: 'Chess',
        titulo: 'Mate in one',
        texto: 'I think several moves ahead, on the board and in code.',
        reto: 'Red to move: where’s the mate?',
      },
      balon: {
        nombre: 'Basketball',
        titulo: 'Make a shot',
        reto: 'Pull the ball back and let go. The angle matters, as in everything.',
      },
      guante: {
        nombre: 'Boxing',
        titulo: 'Three rounds a week',
        texto:
          'I train boxing three times a week. The discipline of the ring comes back to the code with me.',
      },
    },
    raspa: {
      pista: 'Scratch here',
      mostrar: 'Reveal all',
      otro: 'Another painting',
      tapar: 'Cover it again',
      aparecio: 'Revealed',
    },
    ajedrez: {
      tablero: 'Chess board. Move with the arrow keys and choose with Enter.',
      piezas: {
        rojas: {
          rey: 'red king',
          torre: 'red rook',
          caballo: 'red knight',
          peon: 'red pawn',
        },
        negras: {
          rey: 'black king',
          torre: 'black rook',
          caballo: 'black knight',
          peon: 'black pawn',
        },
      },
      vacia: 'empty',
      posible: 'possible move',
      pista: 'Tap a red piece and then the square it goes to.',
      fallo: 'Not mate yet. Try another move.',
      mate: 'Checkmate: the rook reaches d8 and the pawns trap their own king.',
      ver: 'Show the answer',
      otraVez: 'Play again',
    },
    basquet: {
      cancha: 'Basketball court with a ball and a hoop',
      angulo: 'Angle',
      fuerza: 'Power',
      lanzar: 'Shoot',
      marcador: (n, racha, mejor) =>
        `Baskets: ${n} · Streak: ${racha} · Best streak: ${mejor}`,
      canasta: 'Basket. The hoop moves: aim again.',
      fallo: 'So close. Change the angle or the power.',
    },
    box: {
      reloj: (n) => `Time of round ${n}`,
      round: (n, total) => `Round ${n} of ${total}`,
      iniciar: (n) => `Start round ${n}`,
      pausar: 'Pause',
      seguir: 'Resume',
      reiniciar: 'Restart',
      termino: (n, total) => `Round ${n} of ${total} is over. Breathe.`,
      listo: 'Three rounds done. Good job.',
    },
  },

  contacto: {
    intro:
      'Tell me your idea: a website, an automation or something that connects to the real world. Let’s talk about it.',
    enlaces: 'My links',
    desde: ['From', 'Cusco, Peru'],
    flox: 'Website and social media',
    carta: {
      carta: 'Write me a letter',
      saludo: 'Dear Alexandro,',
      nombre: ['Your name', 'María Quispe'],
      correo: ['Your email', 'maria@email.com'],
      quiero: 'I want (optional)',
      mensaje: ['Your message', 'Hi Alexandro, I have an idea for…'],
      trampa: 'Leave this box empty',
      nota: 'Once you seal it, the dragon delivers your message.',
      sellar: 'Seal',
      yEnviar: 'and send',
      enviando: 'Sending…',
      fallo:
        'I couldn’t deliver your message. Your text is still here: check your connection and seal it again.',
      errores: {
        falta: {
          nombre: 'Type your name.',
          correo: 'Type your email, so I can write back.',
          mensaje: 'Type your message.',
        },
        formato: 'Check the email. It should look like this: name@domain.com',
        largo: (n) => `Use ${n} characters at most.`,
      },
    },
    entregada: {
      titulo: 'Message delivered',
      texto: (nombre, correo) =>
        `Thank you, ${nombre}. The dragon already brought it. I’ll write back to ${correo}.`,
      otra: 'Write another letter',
    },
  },

  opciones: {
    areas: {
      web: 'Web',
      movil: 'Mobile',
      redes: 'Networks',
      datos: 'Data',
      automatizacion: 'Automation',
      diseno: 'Design',
      emprendimiento: 'Venture',
      iot: 'IoT',
    },
    tiposProyecto: { real: 'Real', demo: 'Demo', universidad: 'University' },
    estadosProyecto: {
      idea: 'Idea',
      investigacion: 'Research',
      en_desarrollo: 'In development',
      en_marcha: 'Running',
      terminado: 'Finished',
    },
    tiposTrayectoria: {
      estudio: 'Studies',
      trabajo: 'Work',
      emprendimiento: 'Venture',
      investigacion: 'Research',
    },
    tiposObra: { pintura: 'Painting', dibujo: 'Drawing', foto: 'Photo' },
    canales: {
      correo: 'Email',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      github: 'GitHub',
      flox: 'FLOX',
    },
    intereses: {
      web: 'A website',
      automatizar: 'To automate something',
      iot: 'An IoT project',
      contratar: 'To hire you',
    },
  },
}
