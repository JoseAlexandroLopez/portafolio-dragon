// Textos de la sección FLOX. Salen de contenido/flox/flox-portafolio.md.

export const ENLACES_FLOX = {
  web: 'https://floxdeveloper10.github.io/flox-web/',
  tiktok: 'https://www.tiktok.com/@flox_developer',
}

export const FLOX = {
  es: {
    intro:
      'Fundé FLOX en Cusco para acercar la tecnología a negocios turísticos, comercios y productores. Hago páginas web, cartas digitales con QR, apps y sistemas a medida, y automatizaciones por WhatsApp. Visito cada negocio, muestro una demo con sus datos y lo dejo funcionando.',
    visita: 'Visita FLOX',
    verVideos: 'Ver los videos',
    lineas: {
      etiqueta: 'Servicios',
      titulo: 'FLOX tiene tres líneas',
      intro: 'Toca un servicio para ver qué incluye y para quién es.',
      nota: 'Además hago apps y sistemas a medida.',
    },
    videos: {
      etiqueta: 'Videos',
      titulo: 'En video',
      intro:
        'Grabo y edito los videos de FLOX: proyectos, procesos y consejos para negocios.',
    },
    demos: {
      etiqueta: 'Demos',
      titulo: 'Demos de FLOX',
      intro: 'Abre una para ver qué problema resuelve y cómo funciona.',
      todos: 'Ver todos los proyectos',
    },
  },
  en: {
    intro:
      'I founded FLOX in Cusco to bring technology to tourism businesses, shops and producers. I build websites, QR digital menus, custom apps and systems, and WhatsApp automations. I visit each business, show a demo with its own data and leave everything up and running.',
    visita: 'Visit FLOX',
    verVideos: 'Watch the videos',
    lineas: {
      etiqueta: 'Services',
      titulo: 'FLOX has three lines',
      intro: 'Tap a service to see what it includes and who it is for.',
      nota: 'I also build custom apps and systems.',
    },
    videos: {
      etiqueta: 'Videos',
      titulo: 'On video',
      intro:
        'I film and edit the FLOX videos: projects, processes and tips for businesses.',
    },
    demos: {
      etiqueta: 'Demos',
      titulo: 'FLOX demos',
      intro: 'Open one to see the problem it solves and how it works.',
      todos: 'See all projects',
    },
  },
}

// "pronto" marca las líneas que todavía no salen.
export const LINEAS = [
  {
    nombre: 'FLOX Web',
    icono: 'ventana',
    servicios: [
      {
        nombre: { es: 'Página web', en: 'Website' },
        texto: {
          es: 'Web de una página o completa, con galería, mapa, reservas y botón de WhatsApp. Para restaurantes, hostales, agencias y tiendas.',
          en: 'One-page or full website with gallery, map, bookings and a WhatsApp button. For restaurants, hostels, travel agencies and shops.',
        },
      },
      {
        nombre: { es: 'Carta digital con QR', en: 'QR digital menu' },
        texto: {
          es: 'Carta en español e inglés, precios en soles o dólares, foto de cada plato y pedido desde la mesa. El dueño cambia precios desde su celular. Para restaurantes, picanterías y cafeterías.',
          en: 'Menu in Spanish and English, prices in soles or dollars, a photo of every dish and ordering from the table. Owners update prices from their phone. For restaurants, picanterías and cafés.',
        },
      },
      {
        nombre: {
          es: 'Perfil de Google Maps y redes',
          en: 'Google Maps and social media setup',
        },
        texto: {
          es: 'Configuro tu perfil para que los clientes te encuentren. Para cualquier negocio local.',
          en: 'I set up your profile so customers can find you. For any local business.',
        },
      },
      {
        nombre: { es: 'Portafolio profesional', en: 'Professional portfolio' },
        texto: {
          es: 'Perfil con foto, CV en PDF, habilidades, proyectos, testimonios y WhatsApp. Para guías de turismo, profesionales con consulta propia, creativos y estudiantes.',
          en: 'Profile with photo, PDF résumé, skills, projects, testimonials and WhatsApp. For tour guides, independent professionals, creatives and students.',
        },
      },
      {
        nombre: { es: 'Tienda online', en: 'Online store' },
        texto: {
          es: 'Catálogo, carrito, pagos con Yape, Plin, PayPal o tarjeta, seguimiento del pedido y panel con inventario. Para productores y marcas que venden por internet.',
          en: 'Catalog, cart, payments with Yape, Plin, PayPal or card, order tracking and an admin panel with inventory. For producers and brands selling online.',
        },
      },
    ],
  },
  {
    nombre: 'FLOX Auto',
    icono: 'flujo',
    servicios: [
      {
        nombre: {
          es: 'Chatbot de WhatsApp con IA',
          en: 'AI WhatsApp chatbot',
        },
        texto: {
          es: 'Responde a tus clientes las 24 horas y toma reservas. Para restaurantes, hostales y agencias.',
          en: 'Answers your customers 24/7 and takes bookings. For restaurants, hostels and travel agencies.',
        },
      },
      {
        nombre: {
          es: 'Sistema de citas y recordatorios',
          en: 'Appointments and reminders',
        },
        texto: {
          es: 'Tus clientes reservan solos por WhatsApp, reciben un recordatorio y, si alguien cancela, el turno se libera. Para consultorios, barberías y spas.',
          en: 'Customers book on their own via WhatsApp, get a reminder, and cancelled slots free up automatically. For clinics, barbershops and spas.',
        },
      },
      {
        nombre: { es: 'Automatizaciones con N8N', en: 'N8N automations' },
        texto: {
          es: 'Reportes y seguimientos que se hacen solos. Para negocios con tareas que se repiten.',
          en: 'Reports and follow-ups that run on their own. For businesses with repetitive tasks.',
        },
      },
    ],
  },
  {
    nombre: 'FLOX Sense',
    icono: 'sensor',
    pronto: { es: 'Próximamente', en: 'Coming soon' },
    servicios: [
      {
        nombre: { es: 'Sensores IoT', en: 'IoT sensors' },
        texto: {
          es: 'Sensores con ESP32, alertas por WhatsApp y panel web: temperatura de refrigeradoras, nivel de tanques, consumo eléctrico, CO₂ y heladas. Para restaurantes, hoteles, farmacias y productores.',
          en: 'ESP32 sensors with WhatsApp alerts and a web dashboard: fridge temperature, tank levels, power use, CO₂ and frost. For restaurants, hotels, pharmacies and farmers.',
        },
      },
    ],
  },
]

// Estos colores son de FLOX: solo se usan dentro de su tarjeta.
export const MARCA_FLOX = {
  fondo: '#2D1450',
  lema: '#FFC21A',
  paleta: [
    { hex: '#E8185D', nombre: { es: 'Fucsia', en: 'Fuchsia' } },
    { hex: '#2D1450', nombre: { es: 'Morado andino', en: 'Andean purple' } },
    { hex: '#FF6B1A', nombre: { es: 'Naranja', en: 'Orange' } },
    { hex: '#FFC21A', nombre: { es: 'Amarillo inti', en: 'Inti yellow' } },
    { hex: '#00B8A9', nombre: { es: 'Turquesa', en: 'Turquoise' } },
    { hex: '#FFF6EC', nombre: { es: 'Crema', en: 'Cream' } },
  ],
  es: {
    logo: 'Logo de FLOX: una chakana dibujada como placa electrónica y debajo la palabra FLOX',
    lema: 'Tecnología hecha en Cusco',
    paleta: 'Paleta de FLOX',
  },
  en: {
    logo: 'FLOX logo: a chakana drawn as a circuit board above the word FLOX',
    lema: 'Technology made in Cusco',
    paleta: 'FLOX palette',
  },
}
