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
| Fechas, lema, redes, confirmar fechas   | `src/data/feria.ts` → `FERIA` (poner `fechasConfirmadas: true`) |
| Actividades del programa                | `src/data/feria.ts` → `EVENTOS` (web y revista se actualizan solas) |
| Páginas de la revista                   | `src/magazine/Paginas.tsx` (los textos `[entre corchetes]` son pendientes) |
| Logos                                   | `src/components/logos/` (Sticker 3D con iglesia = principal; `Iglesia.tsx`; `EscudoTrazo.tsx` = escudo municipal en línea) |
| Textos de las publicaciones             | `src/data/publicidad.ts` (títulos de cada post, pie “Administración 2024 — 2028”) |
| Diseño de las publicaciones             | `src/components/Poster.tsx` (A · Elegante) · `src/components/PosterFiesta.tsx` (B · Fiesta Taxifer) |
| Colores y tipografías                   | `src/index.css` → `@theme` |

## Páginas
- `/` Inicio · `/programa` Programa interactivo (filtros + “Agendar” .ics) · `/revista` Revista flipbook · `/publicidad` Kit de posts por actividad (PNG / .zip, 4:5 · 1:1 · 9:16) · `/marca` Manual de marca con descarga de logos (PNG/SVG)

## Publicar
Sube la carpeta `web` a GitHub e impórtala en Vercel (Framework: Vite). `vercel.json` ya maneja las rutas.
