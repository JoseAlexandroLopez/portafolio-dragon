---
name: "panel-guarida-supabase"
description: "Cómo construir 'La guarida', el panel de administración del portafolio con Supabase: tablas, login solo para Alexandro, formularios bilingües, subida de imágenes y videos de FLOX. Úsala al crear o cambiar el panel o la base de datos."
---

# La guarida · Panel de administración con Supabase

## Arquitectura
- React (Vite o Next.js) + Supabase (Postgres, Auth y Storage), con `@supabase/supabase-js` v2.
- Ruta privada: `/guarida`. El sitio público solo lee filas con `publicado = true`.
- Variables de entorno: `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. **Nunca** pongas la `service_role` en el frontend ni la subas a Git.
- Formularios con `react-hook-form` + `zod`. Imágenes comprimidas con `browser-image-compression`.

## Secciones del panel
Resumen · Proyectos · Habilidades · Trayectoria · Certificados · Arte y fotos · Videos de FLOX · Hobbies · CV · Mensajes · Ajustes.

## Esquema
Cada texto visible tiene sus columnas `_es` y `_en`. Todas las tablas llevan `id uuid default gen_random_uuid()`, `orden int`, `publicado bool default false`, `created_at` y `updated_at`.

```sql
create type area as enum ('web','movil','redes','datos','automatizacion','diseno','emprendimiento','iot');

create table proyectos (
  id uuid primary key default gen_random_uuid(),
  codigo text unique,                 -- 'EXP-05'
  slug text unique not null,
  area area not null,
  titulo_es text not null, titulo_en text,
  resumen_es text, resumen_en text,
  problema_es text, problema_en text,
  solucion_es text, solucion_en text,
  resultado_es text, resultado_en text,
  rol_es text, rol_en text, anio text, estado text,
  stack text[] default '{}',
  demo_url text, repo_url text,
  portada_path text, galeria text[] default '{}',
  destacado bool default false, publicado bool default false,
  orden int default 0,
  created_at timestamptz default now(), updated_at timestamptz default now()
);

create table videos (
  id uuid primary key default gen_random_uuid(),
  titulo_es text not null, titulo_en text,
  plataforma text,                    -- 'TikTok' | 'Instagram' | 'YouTube' | 'Facebook'
  url text not null,
  miniatura_path text, vista_previa_path text,  -- clip corto en mp4 para el hover
  duracion text,
  destacado bool default false, publicado bool default false,
  orden int default 0,
  created_at timestamptz default now()
);
```

El resto de tablas siguen el mismo patrón:
- `habilidades`: área, `titulo_*`, `descripcion_*`, `herramientas text[]`, `profundidad int check (profundidad between 1 and 5)` y `proyecto_id`.
- `trayectoria`: tipo (estudio, trabajo, emprendimiento o investigación), `titulo_*`, organización, `rol_*`, inicio, fin y `descripcion_*`.
- `certificados`: nombre, institución, fecha, `siglas` (el texto del sello, como "CCNA"), `credencial_id`, `url_verificacion` y `archivo_path`.
- `obras`: tipo (pintura, dibujo o foto), `titulo_*`, técnica, año e `imagen_path`.
- `hobbies`, `mensajes` (nombre, correo, interés, mensaje, `leido`) y `ajustes` (una sola fila con `cv_path`, `disponible` y `redes jsonb`).

## Seguridad (RLS)
```sql
create table admins (user_id uuid primary key references auth.users);
create function es_admin() returns bool language sql stable as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
alter table proyectos enable row level security;
create policy "lectura publica" on proyectos for select using (publicado or es_admin());
create policy "admin escribe" on proyectos for all using (es_admin()) with check (es_admin());
alter table mensajes enable row level security;
create policy "enviar mensaje" on mensajes for insert with check (true);
create policy "admin lee mensajes" on mensajes for select using (es_admin());
```
Repite el patrón de `proyectos` en todas las demás tablas (incluida `videos`).

## Autenticación
- Enlace mágico: `supabase.auth.signInWithOtp({ email })`. Solo el usuario de Alexandro está en `admins`.
- Desactiva los registros públicos.
- `/guarida` redirige a `/guarida/entrar` si no hay sesión de administrador.

## Almacenamiento
- Buckets públicos de lectura: `portadas`, `obras`, `certificados`, `videos` (miniaturas y vistas previas) y `cv`. Solo el admin escribe.
- Ruta de los archivos: `{bucket}/{tabla}/{id}/{nombre}.webp`.
- Comprime antes de subir: `imageCompression(file, { maxWidthOrHeight: 1920, maxSizeMB: 0.6, fileType: 'image/webp' })`.
- Las vistas previas de video son clips de 3 a 5 s en mp4, de menos de 1.5 MB. Los videos completos se quedan en la red social y se enlazan con `url`.
- El CV va en `cv/cv.pdf` con `upsert: true`. Los certificados (PDF) van en `certificados/`.

## Formularios
- Pestañas Español | English. El español es obligatorio y el inglés opcional (si falta, se muestra el español).
- Vista previa en vivo con la misma tarjeta del sitio. Interruptores "Destacado" y "Publicado".
- Arrastrar y soltar con miniaturas y progreso. Para reordenar se arrastra y se guarda `orden`.
- `zod` valida URL, fechas y largos de texto.

## Mensajes y n8n
- El formulario de contacto inserta en `mensajes`.
- Un webhook de base de datos llama a un flujo de n8n que avisa a Alexandro por correo o WhatsApp. Es una buena demostración de su habilidad de automatización.

## Antes de terminar
- [ ] RLS activo en todas las tablas, probado con la sesión cerrada.
- [ ] Ninguna clave secreta en el repositorio.
- [ ] Imágenes en WebP y vistas previas de video livianas.
- [ ] El sitio público no muestra borradores.