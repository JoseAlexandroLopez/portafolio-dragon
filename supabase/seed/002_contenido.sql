-- ============================================================
-- Portafolio "Despierta al dragón" · Contenido inicial
-- Se ejecuta en el SQL Editor de Supabase, después de 001_esquema.sql.
--
-- * Todo entra con publicado = false: revísalo en /guarida y publícalo ahí.
-- * [FALTA] marca un dato que no existe en las fuentes. Complétalo o bórralo.
-- * Se puede ejecutar dos veces: lo que ya existe no se toca ni se repite.
-- * Enlaces, fechas y niveles no aceptan [FALTA]: si no hay dato, van vacíos.
--
-- Fuentes:
--   [S] skill marca-sol-naciente   [M] mockup "Expedientes" y "Habilidades"
--   [F] contenido/flox/flox-portafolio.md
-- ============================================================

begin;

-- ------------------------------------------------------------
-- 1. Proyectos (12)
-- ------------------------------------------------------------
insert into public.proyectos (
  id, codigo, slug, tipo, area, orden, anio, estado,
  titulo_es, titulo_en,
  resumen_es, resumen_en,
  problema_es, problema_en,
  solucion_es, solucion_en,
  resultado_es, resultado_en,
  rol_es, rol_en,
  stack, demo_url, repo_url, destacado, publicado
) values
-- [S] [M] [F] No se nombra al consultorio: falta su permiso.
(
  'a1000000-0000-4000-8000-000000000001', 'EXP-01', 'mensajeria-citas-n8n', 'universidad', 'automatizacion', 1, '2026', 'investigacion',
  'Mensajería inteligente para agendar citas', 'Smart messaging to book appointments',
  'Investigación universitaria en grupo, con n8n, para un consultorio médico de Cusco.',
  'University team research, using n8n, for a medical practice in Cusco.',
  '[FALTA: problema medido en el consultorio]', '[FALTA: problem measured at the practice]',
  'Flujos en n8n que responden, agendan y confirman citas por mensaje.',
  'n8n flows that answer, book and confirm appointments by message.',
  '[FALTA: resultado de las pruebas]', '[FALTA: test results]',
  'Investigador y desarrollador', 'Researcher and developer',
  array['n8n', '[FALTA: API de mensajería]', '[FALTA: base de datos]'], null, null, false, false
),
-- [S] [M] La base de datos no tiene el área "marketing": va en diseño.
(
  'a1000000-0000-4000-8000-000000000002', 'EXP-02', 'campanas-peru-mysterious', 'real', 'diseno', 2, '2024', 'terminado',
  'Campañas digitales Peru Mysterious', 'Peru Mysterious digital campaigns',
  'Piezas gráficas, videos y campañas en Facebook Ads y Google Ads.',
  'Graphic pieces, videos and campaigns on Facebook Ads and Google Ads.',
  'La marca necesitaba más alcance, interacción y visibilidad en redes.',
  'The brand needed more reach, engagement and visibility on social media.',
  'Creé piezas gráficas y videos promocionales, y manejé campañas en Facebook Ads y Google Ads.',
  'I created graphic pieces and promotional videos, and ran campaigns on Facebook Ads and Google Ads.',
  '[FALTA: alcance o interacción lograda]', '[FALTA: reach or engagement achieved]',
  'Community manager', 'Community manager',
  array['Facebook Ads', 'Google Ads', 'Illustrator', 'Photoshop', 'Premiere'], null, null, false, false
),
-- [S] [M]
(
  'a1000000-0000-4000-8000-000000000003', 'EXP-03', 'web-peru-misterios', 'real', 'web', 3, '2025', 'terminado',
  'Web Perú Misterios', 'Perú Misterios website',
  'Web de promoción turística y cultural del Perú.',
  'Website promoting tourism and culture in Peru.',
  'La marca necesitaba una web que mostrara su identidad y promocionara el turismo y la cultura del Perú.',
  'The brand needed a website that showed its identity and promoted tourism and culture in Peru.',
  'Diseñé la interfaz, la estructura de secciones y componentes reutilizables, con estilos responsivos y accesibles.',
  'I designed the interface, the section structure and reusable components, with responsive and accessible styles.',
  '[FALTA: resultado o métrica del sitio]', '[FALTA: result or site metric]',
  'Desarrollador web', 'Web developer',
  array['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'], null, null, false, false
),
-- [S] [M]
(
  'a1000000-0000-4000-8000-000000000004', 'EXP-04', 'travelia', 'real', 'movil', 4, '2025', 'en_desarrollo',
  'Travelia', 'Travelia',
  'App de información turística.',
  'Tourist information app.',
  '[FALTA: qué problema resuelve Travelia]', '[FALTA: problem Travelia solves]',
  'Diseñé la estructura de la app e implementé sus funciones principales, con control de versiones y documentación.',
  'I designed the app structure and built its main features, with version control and documentation.',
  '[FALTA: avance o resultado]', '[FALTA: progress or result]',
  'Desarrollador móvil', 'Mobile developer',
  array['Git', 'GitHub', '[FALTA: tecnología móvil]'], null, null, false, false
),
-- [S] [F] Los sensores van como "próximamente": aún no hay prototipo.
(
  'a1000000-0000-4000-8000-000000000005', 'EXP-05', 'flox', 'real', 'emprendimiento', 5, '2026', 'en_marcha',
  'FLOX', 'FLOX',
  'Mi emprendimiento en Cusco que ayuda a negocios a vender más y perder menos.',
  'My tech venture in Cusco that helps businesses sell more and lose less.',
  'Los negocios turísticos, comercios y productores necesitan acercarse a la tecnología.',
  'Tourism businesses, shops and producers need an easier way into technology.',
  'Hago páginas web, cartas digitales con QR, apps y sistemas a medida, y automatizaciones por WhatsApp. Próximamente, sensores IoT.',
  'I build websites, QR digital menus, custom apps and systems, and WhatsApp automations. IoT sensors are coming soon.',
  'La web de FLOX está publicada y la uso en visitas y anuncios.',
  'The FLOX website is live and used in sales visits and ads.',
  'Fundador', 'Founder',
  array['React', 'Vite', 'Framer Motion', 'GitHub Actions', 'GitHub Pages', 'Claude Code'],
  'https://floxdeveloper10.github.io/flox-web/', null, false, false
),
-- [S] [M]
(
  'a1000000-0000-4000-8000-000000000006', 'EXP-06', 'qr-mecanico', 'universidad', 'iot', 6, '2026', 'idea',
  'QR mecánico', 'Mechanical QR',
  'Idea de tesis: un dispositivo que se mueve y forma códigos QR cambiantes.',
  'Thesis idea: a device that moves to form changing QR codes.',
  '[FALTA: qué problema resuelve el QR mecánico]', '[FALTA: problem the mechanical QR solves]',
  'Un mecanismo que reordenaría piezas físicas para formar códigos QR que cambian.',
  'A mechanism that would rearrange physical pieces to form changing QR codes.',
  '[FALTA: avances del prototipo]', '[FALTA: prototype progress]',
  'Autor', 'Author',
  array['Arduino', 'Mecánica', '[FALTA: software de control]'], null, null, false, false
),
-- [M] Resultado comprobado: los archivos están en public/marca.
(
  'a1000000-0000-4000-8000-000000000007', 'EXP-07', 'marca-sol-naciente', 'real', 'diseno', 7, '2026', 'terminado',
  'Marca Sol naciente', 'Rising Sun brand',
  'Mi identidad visual: dragón tribal, sistema de logos y kit para la web.',
  'My visual identity: tribal dragon, logo system and web kit.',
  'Necesitaba una identidad propia que uniera lo técnico con lo que me gusta.',
  'I needed my own identity, one that joined the technical side with what I enjoy.',
  'Un dragón tribal frente a un sol bermellón, con isotipo, imagotipos y versiones para la web.',
  'A tribal dragon in front of a vermilion sun, with a symbol, combined logos and web versions.',
  'Isotipo, imagotipos y kit listos para el portafolio.',
  'Symbol, combined logos and kit ready for the portfolio.',
  'Diseñador', 'Designer',
  array['Illustrator', 'SVG', 'Diseño vectorial'], null, null, false, false
),
-- [F] Publicable: tiene permiso de Kuski Agroindustria.
(
  'a1000000-0000-4000-8000-000000000008', 'EXP-08', 'kuski-digital', 'real', 'web', 8, '[FALTA: año]', 'en_desarrollo',
  'Kuski Digital', 'Kuski Digital',
  'Tienda online de productos andinos para Kuski Agroindustria.',
  'Online store for Andean products, made for Kuski Agroindustria.',
  '[FALTA: qué problema tenía Kuski Agroindustria]', '[FALTA: problem Kuski Agroindustria had]',
  'Una tienda con catálogo, 3 monedas, inglés, pagos, seguimiento, panel, inventario y roles.',
  'A store with catalog, 3 currencies, English, payments, tracking, admin panel, inventory and roles.',
  'Web publicada y casi completa, con un video que muestra cómo funciona. [FALTA: resultado para el negocio]',
  'Site live and nearly complete, with a video showing how it works. [FALTA: business result]',
  'Fundador de FLOX', 'Founder of FLOX',
  array['Vercel', 'Claude Code', '[FALTA: resto del stack]'],
  'https://kuski-digital.vercel.app/', null, false, false
),
-- [F] Demo con negocio ficticio. Sin enlace: el archivo no lo tiene.
(
  'a1000000-0000-4000-8000-000000000009', 'EXP-09', 'pukllay', 'demo', 'web', 9, '[FALTA: año]', null,
  'Pukllay: reservas de canchas', 'Pukllay: sports pitch bookings',
  'Demo de reservas de canchas, con una cancha ficticia (Complejo Inti).',
  'Pitch-booking demo, using a fictional venue (Complejo Inti).',
  '[FALTA: problema que resuelve]', '[FALTA: problem it solves]',
  'Reservas desde un link, adelanto por Yape, recordatorio por WhatsApp y pago dividido entre el equipo. Tiene vista de jugador y de dueño.',
  'Bookings from a link, Yape deposit, WhatsApp reminder and split payment among teammates. It has player and owner views.',
  'Demo funcional. Se la estoy mostrando a un cliente potencial.',
  'Working demo. I am showing it to a prospective client.',
  'Fundador de FLOX', 'Founder of FLOX',
  array['[FALTA: tecnologías]'], null, null, false, false
),
-- [F] Demo con negocio ficticio. Sin enlace: el archivo no lo tiene.
(
  'a1000000-0000-4000-8000-000000000010', 'EXP-10', 'yupay', 'demo', 'web', 10, '[FALTA: año]', 'terminado',
  'Yupay: ventas e inventario', 'Yupay: sales and inventory',
  'Demo de ventas e inventario, con una tienda ficticia (Minimarket Doña Rosa).',
  'Sales and inventory demo, using a fictional shop (Minimarket Doña Rosa).',
  '[FALTA: problema que resuelve]', '[FALTA: problem it solves]',
  'Registra cada venta, avisa cuando algo se acaba o se vence, controla los fiados y da un reporte diario.',
  'Logs every sale, alerts you when stock runs low or expires, tracks customer credit and gives a daily report.',
  'Demo lista.', 'Demo ready.',
  'Fundador de FLOX', 'Founder of FLOX',
  array['[FALTA: tecnologías]'], null, null, false, false
),
-- [F] Demo con negocio ficticio, dentro de la web de FLOX.
(
  'a1000000-0000-4000-8000-000000000011', 'EXP-11', 'pumafit', 'demo', 'movil', 11, '[FALTA: año]', null,
  'PumaFit: app para gimnasios', 'PumaFit: gym app',
  'App de ejemplo para gimnasios, con un gimnasio ficticio.',
  'Sample gym app, using a fictional gym.',
  '[FALTA: problema que resuelve]', '[FALTA: problem it solves]',
  'Ingreso con QR, reservas de clases, rutinas, progreso y renovación del plan por WhatsApp.',
  'QR check-in, class bookings, workouts, progress tracking and plan renewals via WhatsApp.',
  'Demo en la web de FLOX y base de 4 videos.',
  'Demo on the FLOX site and basis for 4 videos.',
  'Fundador de FLOX', 'Founder of FLOX',
  array['[FALTA: tecnologías]'],
  'https://floxdeveloper10.github.io/flox-web/', null, false, false
),
-- [F] Demo con negocio ficticio, dentro de la web de FLOX.
(
  'a1000000-0000-4000-8000-000000000012', 'EXP-12', 'carta-digital', 'demo', 'web', 12, '[FALTA: año]', 'en_marcha',
  'Carta digital con QR', 'QR digital menu',
  'Demo de carta con QR, con un restaurante ficticio (Picantería Qhapaq).',
  'QR menu demo, using a fictional restaurant (Picantería Qhapaq).',
  '[FALTA: problema que resuelve]', '[FALTA: problem it solves]',
  'Carta en español e inglés, con categorías, precios en soles o dólares y pedido.',
  'Menu in Spanish and English, with categories, prices in soles or dollars, and ordering.',
  'Demo en vivo y base de los anuncios y videos de la carta.',
  'Live demo and basis for the menu ads and videos.',
  'Fundador de FLOX', 'Founder of FLOX',
  array['React'],
  'https://floxdeveloper10.github.io/flox-web/', null, false, false
)
on conflict do nothing;

-- ------------------------------------------------------------
-- 2. Habilidades (11)
-- ------------------------------------------------------------
-- Niveles de la skill: experto = 5 y avanzado = 4. Las de "También" no
-- tienen nivel: quedan vacías y el panel te lo pedirá al guardar.
-- El inglés (competente) no está: no pertenece a ningún área técnica.
insert into public.habilidades (
  id, area, orden, profundidad, titulo_es, titulo_en,
  descripcion_es, descripcion_en, herramientas, proyecto_id, publicado
)
select
  v.id::uuid, v.area::public.area, v.orden, v.profundidad, v.titulo_es, v.titulo_en,
  v.descripcion_es, v.descripcion_en, v.herramientas, p.id, false
from (values
  ('a2000000-0000-4000-8000-000000000001', 'diseno', 1, 5, 'Diseño UI/UX', 'UI/UX design',
    'Diseño interfaces claras.', 'I design clear interfaces.',
    array['Diseño UI/UX'], 'web-peru-misterios'),
  ('a2000000-0000-4000-8000-000000000002', 'movil', 2, 5, 'Apps móviles', 'Mobile apps',
    'Diseño la estructura de la app, implemento sus funciones principales y las documento.',
    'I design the app structure, build its main features and document them.',
    array['[FALTA: herramientas]'], 'travelia'),
  ('a2000000-0000-4000-8000-000000000003', 'datos', 3, 5, 'AnyLogic', 'AnyLogic',
    'Modelo y simulo procesos para decidir con evidencia.',
    'I model and simulate processes to make evidence-based decisions.',
    array['AnyLogic'], null),
  ('a2000000-0000-4000-8000-000000000004', 'web', 4, 5, 'GitHub', 'GitHub',
    'Llevo el control de versiones de mis proyectos.', 'I keep my projects under version control.',
    array['Git', 'GitHub'], 'web-peru-misterios'),
  ('a2000000-0000-4000-8000-000000000005', 'web', 5, 4, 'HTML, CSS y JavaScript', 'HTML, CSS and JavaScript',
    'Construyo interfaces con código limpio, responsivo y accesible.',
    'I build interfaces with clean, responsive and accessible code.',
    array['HTML', 'CSS', 'JavaScript'], 'web-peru-misterios'),
  ('a2000000-0000-4000-8000-000000000006', 'datos', 6, 4, 'SQL Server', 'SQL Server',
    'Consulto y ordeno datos.', 'I query and organize data.',
    array['SQL Server'], null),
  ('a2000000-0000-4000-8000-000000000007', 'diseno', 7, 4, 'Adobe', 'Adobe',
    'Diseño piezas gráficas y edito videos.', 'I design graphic pieces and edit videos.',
    array['Illustrator', 'Photoshop', 'Premiere'], 'campanas-peru-mysterious'),
  ('a2000000-0000-4000-8000-000000000008', 'redes', 8, null, 'Cisco Packet Tracer', 'Cisco Packet Tracer',
    'Diseño redes y configuro switching, routing y redes inalámbricas.',
    'I design networks and configure switching, routing and wireless.',
    array['Cisco Packet Tracer'], null),
  ('a2000000-0000-4000-8000-000000000009', 'automatizacion', 9, null, 'n8n', 'n8n',
    'Creo flujos que trabajan solos.', 'I create flows that run on their own.',
    array['n8n'], 'mensajeria-citas-n8n'),
  ('a2000000-0000-4000-8000-000000000010', 'iot', 10, null, 'Arduino', 'Arduino',
    'Llevo el software al mundo físico con sensores.', 'I bring software into the physical world with sensors.',
    array['Arduino'], null),
  ('a2000000-0000-4000-8000-000000000011', 'web', 11, null, 'React', 'React',
    '[FALTA: descripción]', '[FALTA: description]',
    array['React'], 'flox')
) as v (
  id, area, orden, profundidad, titulo_es, titulo_en,
  descripcion_es, descripcion_en, herramientas, proyecto_slug
)
left join public.proyectos p on p.slug = v.proyecto_slug
on conflict do nothing;

-- ------------------------------------------------------------
-- 3. Trayectoria (6)
-- ------------------------------------------------------------
-- fin = null significa "hasta hoy".
insert into public.trayectoria (
  id, tipo, orden, titulo_es, titulo_en, organizacion, inicio, fin,
  descripcion_es, descripcion_en, publicado
) values
('a3000000-0000-4000-8000-000000000001', 'estudio', 1,
  'Ingeniería de Sistemas e Informática', 'Systems and Computer Engineering',
  'Universidad Continental', '2022', '2026',
  '[FALTA: descripción]', '[FALTA: description]', false),
('a3000000-0000-4000-8000-000000000002', 'trabajo', 2,
  'Community manager', 'Community manager',
  'Peru Mysterious', '2024-08', '2024-12',
  'Piezas gráficas, videos y campañas en Facebook Ads y Google Ads.',
  'Graphic pieces, videos and campaigns on Facebook Ads and Google Ads.', false),
('a3000000-0000-4000-8000-000000000003', 'trabajo', 3,
  'Desarrollador web', 'Web developer',
  'Peru Mysterious', '2025-08', '2025-12',
  'Desarrollé la web "Perú Misterios".',
  'I developed the "Perú Misterios" website.', false),
('a3000000-0000-4000-8000-000000000004', 'trabajo', 4,
  'Desarrollador móvil', 'Mobile developer',
  'Travelia', '2025-11', null,
  'App de información turística.',
  'Tourist information app.', false),
-- Sin fecha: las fuentes no la dan.
('a3000000-0000-4000-8000-000000000005', 'investigacion', 5,
  'Mensajería con n8n para agendar citas', 'n8n messaging to book appointments',
  '[FALTA: organización]', null, null,
  'Investigación universitaria en grupo: un sistema de mensajería con n8n para agendar citas.',
  'University team research: an n8n messaging system to book appointments.', false),
-- [F] dice octubre de 2026 y pide confirmar la fecha exacta.
('a3000000-0000-4000-8000-000000000006', 'emprendimiento', 6,
  'Fundador de FLOX', 'Founder of FLOX',
  'FLOX', '2026-10', null,
  'Webs, cartas digitales con QR, apps y sistemas a medida, automatizaciones y videos para negocios.',
  'Websites, QR digital menus, custom apps and systems, automations and videos for businesses.', false)
on conflict do nothing;

-- ------------------------------------------------------------
-- 4. Certificados (3)
-- ------------------------------------------------------------
-- El PDF y el enlace para verificar se agregan en el panel.
insert into public.certificados (
  id, orden, nombre_es, nombre_en, institucion, fecha, siglas, credencial_id, publicado
) values
('a4000000-0000-4000-8000-000000000001', 1,
  'CCNA: Fundamentos de Conmutación, Enrutamiento y Redes Inalámbricas',
  'CCNA: Switching, Routing and Wireless Essentials',
  'Cisco Networking Academy · Universidad Continental', '2026-03-10', 'CCNA', '[FALTA]', false),
('a4000000-0000-4000-8000-000000000002', 2,
  'VII Congreso Internacional de Ingeniería y Arquitectura (participante)',
  '7th International Congress of Engineering and Architecture (participant)',
  'Universidad Continental', '2026-11', 'VII', '[FALTA]', false),
('a4000000-0000-4000-8000-000000000003', 3,
  'Ofimática', 'Office software',
  'CCAIJO', '2021', 'OFI', '[FALTA]', false)
on conflict do nothing;

-- ------------------------------------------------------------
-- 5. Videos de FLOX (3 destacados)
-- ------------------------------------------------------------
-- El archivo no dice qué título va con cada enlace. Las portadas se suben en el panel.
insert into public.videos (
  id, orden, titulo_es, titulo_en, plataforma, url, destacado, publicado
) values
('a5000000-0000-4000-8000-000000000001', 1,
  '[FALTA: título del video 1]', '[FALTA: title of video 1]', 'tiktok',
  'https://www.tiktok.com/@flox_developer/video/7709301856257740039', true, false),
('a5000000-0000-4000-8000-000000000002', 2,
  '[FALTA: título del video 2]', '[FALTA: title of video 2]', 'tiktok',
  'https://www.tiktok.com/@flox_developer/video/7705118093625904392', true, false),
('a5000000-0000-4000-8000-000000000003', 3,
  '[FALTA: título del video 3]', '[FALTA: title of video 3]', 'tiktok',
  'https://www.tiktok.com/@flox_developer/video/7704323013512006930', true, false)
on conflict do nothing;

commit;

-- ------------------------------------------------------------
-- Revisión: cuántas filas de este archivo hay y cuántas están publicadas.
-- La primera vez debe decir 12, 11, 6, 3 y 3, con 0 publicadas.
-- ------------------------------------------------------------
select 'proyectos' as tabla, count(*) as filas, count(*) filter (where publicado) as publicadas
  from public.proyectos where id::text like 'a1000000-%'
union all
select 'habilidades', count(*), count(*) filter (where publicado)
  from public.habilidades where id::text like 'a2000000-%'
union all
select 'trayectoria', count(*), count(*) filter (where publicado)
  from public.trayectoria where id::text like 'a3000000-%'
union all
select 'certificados', count(*), count(*) filter (where publicado)
  from public.certificados where id::text like 'a4000000-%'
union all
select 'videos', count(*), count(*) filter (where publicado)
  from public.videos where id::text like 'a5000000-%';
