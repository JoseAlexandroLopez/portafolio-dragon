// Textos y opciones de la página Contacto.

export const CONTACTO = {
  es: {
    intro:
      'Cuéntame tu idea: una web, una automatización o algo que se conecte al mundo real. Lo conversamos.',
    enlaces: 'Mis enlaces',
    desde: ['Desde', 'Cusco, Perú'],
    nuevaPestana: '(se abre en otra pestaña)',
  },
  en: {
    intro:
      'Tell me your idea: a website, an automation or something that connects to the real world. Let’s talk about it.',
    enlaces: 'My links',
    desde: ['From', 'Cusco, Peru'],
    nuevaPestana: '(opens in a new tab)',
  },
}

// La clave es la de "redes" en la tabla ajustes. Salen en este orden.
export const CANALES = {
  correo: { es: 'Correo', en: 'Email' },
  linkedin: { es: 'LinkedIn', en: 'LinkedIn' },
  whatsapp: { es: 'WhatsApp', en: 'WhatsApp' },
  github: { es: 'GitHub', en: 'GitHub' },
  flox: { es: 'FLOX', en: 'FLOX' },
}

// Opciones de "Quiero". En la tabla mensajes siempre se guarda el texto en español.
export const INTERESES = {
  web: { es: 'Una web', en: 'A website' },
  automatizar: { es: 'Automatizar algo', en: 'To automate something' },
  iot: { es: 'Un proyecto IoT', en: 'An IoT project' },
  contratar: { es: 'Contratarte', en: 'To hire you' },
}
