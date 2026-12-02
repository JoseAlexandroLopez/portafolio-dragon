-- ============================================================
-- Portafolio "Despierta al dragón" · Esquema inicial
-- Se ejecuta UNA sola vez, en un proyecto de Supabase vacío.
-- Todo va en una transacción: si algo falla, no se guarda nada.
--
-- Fechas en texto: '2021', '2026-11' o '2026-03-10', para no
-- inventar el día o el mes cuando no se conocen.
-- ============================================================

begin;

-- ------------------------------------------------------------
-- 1. Administrador
-- ------------------------------------------------------------
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- "security definer" permite que la función consulte admins aunque
-- nadie tenga permiso de leer esa tabla. Sin eso, siempre daría false.
create function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

-- Actualiza updated_at en cada cambio.
create function public.marcar_actualizado()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------
-- 2. Tablas de contenido
-- ------------------------------------------------------------
create type public.area as enum (
  'web', 'movil', 'redes', 'datos', 'automatizacion', 'diseno', 'emprendimiento', 'iot'
);

create table public.proyectos (
  id uuid primary key default gen_random_uuid(),
  codigo text unique,                          -- 'EXP-05'
  slug text unique not null,
  -- Sin valor por defecto: hay que elegirlo siempre, para que una demo
  -- nunca aparezca como proyecto real por descuido.
  tipo text not null check (tipo in ('real', 'demo', 'universidad')),
  area public.area not null,
  titulo_es text not null,
  titulo_en text,
  resumen_es text,
  resumen_en text,
  problema_es text,
  problema_en text,
  solucion_es text,
  solucion_en text,
  resultado_es text,
  resultado_en text,
  rol_es text,
  rol_en text,
  anio text,
  estado text,
  stack text[] not null default '{}',
  demo_url text,
  repo_url text,
  portada_path text,
  galeria text[] not null default '{}',
  destacado boolean not null default false,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.habilidades (
  id uuid primary key default gen_random_uuid(),
  area public.area not null,
  titulo_es text not null,
  titulo_en text,
  descripcion_es text,
  descripcion_en text,
  herramientas text[] not null default '{}',
  profundidad int check (profundidad between 1 and 5),
  proyecto_id uuid references public.proyectos (id) on delete set null,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.trayectoria (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('estudio', 'trabajo', 'emprendimiento', 'investigacion')),
  titulo_es text not null,
  titulo_en text,
  organizacion text,
  rol_es text,
  rol_en text,
  inicio text check (inicio ~ '^\d{4}(-\d{2}(-\d{2})?)?$'),
  fin text check (fin ~ '^\d{4}(-\d{2}(-\d{2})?)?$'),   -- null = hasta hoy
  descripcion_es text,
  descripcion_en text,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.certificados (
  id uuid primary key default gen_random_uuid(),
  nombre_es text not null,
  nombre_en text,
  institucion text,
  fecha text check (fecha ~ '^\d{4}(-\d{2}(-\d{2})?)?$'),
  siglas text,                                 -- texto del sello: 'CCNA'
  credencial_id text,
  url_verificacion text,
  archivo_path text,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.obras (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('pintura', 'dibujo', 'foto')),
  titulo_es text not null,
  titulo_en text,
  tecnica_es text,
  tecnica_en text,
  anio text,
  imagen_path text,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Fotos personales
create table public.fotos (
  id uuid primary key default gen_random_uuid(),
  imagen_path text not null,
  pie_es text,
  pie_en text,
  lugar text not null check (lugar in ('inicio', 'sobre_mi', 'hobbies')),
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  titulo_es text not null,
  titulo_en text,
  plataforma text not null default 'tiktok'
    check (plataforma in ('tiktok', 'instagram', 'youtube', 'facebook')),
  url text not null,
  miniatura_path text,
  vista_previa_path text,                      -- clip corto en mp4
  duracion text,
  destacado boolean not null default false,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.hobbies (
  id uuid primary key default gen_random_uuid(),
  titulo_es text not null,
  titulo_en text,
  descripcion_es text,
  descripcion_en text,
  icono text,                                  -- clave de src/data/iconos.js
  imagen_path text,
  publicado boolean not null default false,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Una sola fila: "unica" solo puede valer true y no se puede repetir.
-- Nace publicada porque el sitio la necesita (CV, redes, disponibilidad).
create table public.ajustes (
  id uuid primary key default gen_random_uuid(),
  unica boolean not null default true unique check (unica),
  cv_path text,
  disponible boolean not null default true,
  redes jsonb not null default '{}',
  publicado boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.ajustes default values;

-- No lleva "publicado" ni "orden": los mensajes nunca son públicos.
-- Los límites de largo frenan mensajes gigantes.
create table public.mensajes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(btrim(nombre)) between 1 and 120),
  correo text not null check (char_length(correo) <= 254 and correo ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  interes text check (char_length(interes) <= 120),
  mensaje text not null check (char_length(btrim(mensaje)) between 1 and 4000),
  leido boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3. Seguridad de las tablas (permisos + RLS)
-- ------------------------------------------------------------
-- Los permisos dicen qué se puede intentar; RLS decide sobre qué filas.

-- Nadie entra a admins desde la web: solo se edita en el SQL Editor.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

revoke execute on function public.es_admin() from public;
grant execute on function public.es_admin() to anon, authenticated, service_role;

-- Mismas reglas para todas las tablas de contenido.
do $$
declare
  t text;
begin
  foreach t in array array[
    'proyectos', 'habilidades', 'trayectoria', 'certificados', 'obras',
    'fotos', 'videos', 'hobbies', 'ajustes'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);

    execute format(
      'create policy "lectura publica" on public.%I for select to anon, authenticated
         using (publicado or (select public.es_admin()))', t);
    execute format(
      'create policy "admin escribe" on public.%I for all to authenticated
         using ((select public.es_admin())) with check ((select public.es_admin()))', t);
  end loop;
end;
$$;

-- Mensajes: cualquiera envía, solo el admin los lee, marca o borra.
-- El visitante solo puede llenar estas cuatro columnas.
alter table public.mensajes enable row level security;
revoke all on public.mensajes from anon, authenticated;
grant insert (nombre, correo, interes, mensaje) on public.mensajes to anon, authenticated;
grant select, update, delete on public.mensajes to authenticated;

create policy "enviar mensaje" on public.mensajes
  for insert to anon, authenticated with check (true);
create policy "admin lee mensajes" on public.mensajes
  for select to authenticated using ((select public.es_admin()));
create policy "admin actualiza mensajes" on public.mensajes
  for update to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));
create policy "admin borra mensajes" on public.mensajes
  for delete to authenticated using ((select public.es_admin()));

-- service_role (solo servidores) y fecha de actualización automática.
do $$
declare
  t text;
begin
  foreach t in array array[
    'proyectos', 'habilidades', 'trayectoria', 'certificados', 'obras',
    'fotos', 'videos', 'hobbies', 'ajustes', 'mensajes'
  ] loop
    execute format('grant all on public.%I to service_role', t);
    execute format(
      'create trigger marcar_actualizado before update on public.%I
         for each row execute function public.marcar_actualizado()', t);
  end loop;
end;
$$;

-- ------------------------------------------------------------
-- 4. Archivos (Storage)
-- ------------------------------------------------------------
-- public = true: cualquiera abre un archivo si tiene su enlace.
-- A propósito no hay regla de lectura para visitantes: así nadie
-- puede pedir la lista completa de archivos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('portadas',     'portadas',     true,  5242880, array['image/webp', 'image/jpeg', 'image/png']),
  ('obras',        'obras',        true,  5242880, array['image/webp', 'image/jpeg', 'image/png']),
  ('fotos',        'fotos',        true,  5242880, array['image/webp', 'image/jpeg', 'image/png']),
  ('videos',       'videos',       true,  3145728, array['image/webp', 'image/jpeg', 'image/png', 'video/mp4']),
  ('certificados', 'certificados', true, 10485760, array['application/pdf', 'image/webp', 'image/jpeg', 'image/png']),
  ('cv',           'cv',           true,  5242880, array['application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "portafolio: admin gestiona archivos" on storage.objects
  for all to authenticated
  using (
    bucket_id in ('portadas', 'obras', 'certificados', 'fotos', 'videos', 'cv')
    and (select public.es_admin())
  )
  with check (
    bucket_id in ('portadas', 'obras', 'certificados', 'fotos', 'videos', 'cv')
    and (select public.es_admin())
  );

commit;

-- ============================================================
-- DESPUÉS de ejecutar esto: crea tu usuario en Authentication > Users
-- y corre esta línea aparte con tu correo (no lo guardes en este archivo):
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'TU_CORREO';
-- ============================================================
