# Taxifer 2027 · Web oficial

Feria Titular de Taxisco, Santa Rosa. React + Vite + Tailwind 4 (mismo stack que 2026, se despliega igual en Vercel).

## Correr en local
```bash
npm install
npm run dev
```

## Qué editar
| Quiero cambiar…                         | Archivo |
|-----------------------------------------|---------|
| Fechas, lema, redes                     | `src/data/feria.ts` → `FERIA` |
| Actividades del programa                | `src/data/feria.ts` → `EVENTOS` (`confirmado: true` al confirmarse; web y revista se actualizan solas) |
| Programa religioso (Eucaristías y albas) | `src/data/religioso.ts` (los actos principales van también en `EVENTOS`) |
| Imágenes de los dos programas           | `public/invitaciones/programa-…` + `IMAGENES_GENERAL` e `IMAGENES_RELIGIOSO` en `src/data/feria.ts` |
| Invitaciones oficiales (galería)        | `public/invitaciones/` + `INVITACIONES` en `src/data/feria.ts` |
| Videos de Inicio (Muy pronto, Desfile Hípico y su recorrido) | `public/videos/<nombre>-vertical` y `-horizontal`, en `.mp4` y `.webp` (portada) |
| Publicar la revista (hoy dice “Muy pronto”) | `src/data/feria.ts` → `REVISTA_LISTA: true` |
| Páginas de la revista                   | `src/magazine/Paginas.tsx` (los textos `[entre corchetes]` son pendientes) |
| Logos                                   | `src/components/logos/` (Sticker 3D con iglesia = principal; `Iglesia.tsx`; `EscudoTrazo.tsx` = escudo municipal en línea) |
| Textos de las publicaciones             | `src/data/publicidad.ts` (títulos de cada post, pie “Administración 2024 — 2028”) |
| Diseño de las publicaciones             | `src/components/PosterFiesta.tsx` (dibujos en `Ilustracion.tsx`) |
| Colores y tipografías                   | `src/index.css` → `@theme` |

## Páginas
- `/` Inicio · `/programa` Programa interactivo (filtros + “Agendar” .ics) · `/programa-religioso` Programa religioso, día por día · `/revista` Revista flipbook · `/galeria` Galería (hoy dice “Muy pronto”, `src/pages/GaleriaPronto.tsx`)
- El manual de marca (`src/pages/Marca.tsx`) y el kit de publicidad (`src/pages/Publicidad.tsx`) se conservan en el código, pero no están publicados en la web

## Imagen al compartir el link
Al pegar el link en WhatsApp/Facebook/X aparece `public/og-taxifer2027.png` (1200×630).
- Diseño: `src/og/TarjetaCompartir.tsx` (usa el lema de `feria.ts`).
- Para regenerarla: `npm run dev` y luego
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=4000 --screenshot=public/og-taxifer2027.png http://localhost:5173/og.html` (al cambiarla, subir el `?v=` en `index.html`)
- En Vercel la dirección completa de la imagen se toma sola del dominio; si usas dominio propio, agrega la variable `SITE_URL` (ej. `https://taxifer2027.com`).

## Publicar
Sube la carpeta `web` a GitHub e impórtala en Vercel (Framework: Vite). `vercel.json` ya maneja las rutas.
