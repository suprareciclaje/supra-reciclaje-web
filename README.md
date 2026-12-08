# Supra Reciclaje — sitio web

Sitio estático (HTML/CSS/JS, sin build) con 7 páginas en español e inglés. Se despliega en Vercel tal cual: no hay framework, ni comando de build, ni carpeta de salida.

## Estructura

```
index.html            Inicio
servicios/            Servicios
asesoria/             Asesoría
materiales/           Materiales y laboratorio
reap/                 REAP y programas comunitarios
impacto/              Trazabilidad e impacto
hub/                  Hub de Amatitlán
assets/               CSS, JS, tipografías, subtítulos, fotos y videos
vercel.json           Encabezados de seguridad y caché
```

- Idioma: botón ES/EN; los textos están en los atributos `data-es` / `data-en` y la preferencia se guarda en `localStorage` (`supra-language`).
- Contacto: solo WhatsApp (`wa.me/50252003635`) y correo `info@suprareciclaje.com`. El sitio todavía no escribe en Supabase.

## Archivos que faltan

Las fotos y videos no venían en la exportación. Hay que subirlos a `assets/` con estos nombres exactos:

supra-logo.svg, supra-favicon.svg, materials-in-transport.jpg, operacion-circular.mp4, operacion-circular-poster.jpg, reap-propuesta-silencioso.mp4, reap-portada.jpg, reap-education-workshop.jpg, materiales-muestra-editorial.webp, galardon-supra-silencioso.mp4, galardon-portada.jpg, community-recovery-activity.jpg, asesoria-materiales-editorial.webp, amatitlan-hub-nuevo.webp, agregado-clasificado.jpg

## Probar en local

```
python3 -m http.server 8000
```

y abrir http://localhost:8000

## Tipografías

Open Sans y Noto Sans Display (licencia SIL OFL 1.1, ver `assets/licenses/`), recortadas a caracteres latinos y con peso fijo.

## Dominio

`canonical`, `og:url`, `og:image` y el JSON-LD apuntan a `https://suprareciclaje.com`. Si el dominio final es otro (por ejemplo con `www`), hay que cambiarlo en las 7 páginas.
