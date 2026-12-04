# Textos sin inglés en Supabase

Revisado el 3 de diciembre de 2026. Mientras falten, en inglés se ve el texto en español.

## Publicados: 5 textos

| Sección del panel | Registro | Campo | En español | Sugerencia en inglés |
| --- | --- | --- | --- | --- |
| Trayectoria | Desarrollador móvil | Rol | desarrollador | developer |
| Trayectoria | Fundador de FLOX | Rol | creador, editor, desarrollador | creator, editor, developer |
| Fotos mías | NO TIME FOR THE ROMANCE | Pie de foto | NO TIME FOR THE ROMANCE | Ya está en inglés: copia el mismo texto |
| Arte | META | Título | META | META |
| Arte | META | Técnica | vector | vector |

Los proyectos, las habilidades, los certificados y el video publicados ya tienen inglés.

## Por completar en los dos idiomas

- El proyecto EXP-01 y el video publicado todavía muestran textos que empiezan con `[FALTA: ...]`.
- La organización, la institución, las herramientas y el stack tienen un solo campo: se ven igual en los dos idiomas. Por ejemplo, la herramienta "Diseño UI/UX".

## Ver también los borradores

Los borradores no se ven desde el sitio. Para incluirlos, pega esto en el editor SQL de Supabase. Solo lee: no cambia nada.

```sql
with filas as (
  select 'proyectos' as tabla, to_jsonb(p) as f from public.proyectos p
  union all select 'habilidades', to_jsonb(h) from public.habilidades h
  union all select 'trayectoria', to_jsonb(t) from public.trayectoria t
  union all select 'certificados', to_jsonb(c) from public.certificados c
  union all select 'obras', to_jsonb(o) from public.obras o
  union all select 'fotos', to_jsonb(f) from public.fotos f
  union all select 'videos', to_jsonb(v) from public.videos v
  union all select 'hobbies', to_jsonb(b) from public.hobbies b
)
select
  tabla,
  coalesce(f ->> 'titulo_es', f ->> 'nombre_es', f ->> 'pie_es') as registro,
  f ->> 'publicado' as publicado,
  left(campo, -3) as campo,
  texto as en_espanol
from filas, jsonb_each_text(f) as c (campo, texto)
where campo like '%\_es'
  and btrim(coalesce(texto, '')) <> ''
  and btrim(coalesce(f ->> (left(campo, -3) || '_en'), '')) = ''
order by tabla, registro, campo;
```
