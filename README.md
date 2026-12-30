# Sitio web de IMPULSA AI

Sitio estático con Next.js, TypeScript, GSAP y Lenis.

## Trabajar en el sitio

```
npm ci
npm run dev
npm run build
```

`npm run build` deja el sitio listo en `out`. Está preparado para la ruta `/impulsa` (GitHub Pages).

La dirección oficial es https://impulsa-ai.pages.dev. Para actualizarla, construir con `NEXT_PUBLIC_BASE_PATH` vacío y subir `out` al proyecto `impulsa-ai` de Cloudflare Pages. La copia de GitHub Pages se publica sola al subir a `main`.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Datos de contacto | `src/data/site.ts` |
| Servicios y proceso | `src/data/services.ts` |
| Proyectos y conceptos | `src/data/projects.ts` |
| Secciones de la página principal | `src/components/sitio` |
| Estilos de la página principal | `src/app/(impulsa)/sitio.css` |
| Clínicas demostrativas | `src/app/conceptos` |
| Autores y licencias de las fotos | `docs` |

Sillar, Nítida y Kuska son conceptos demostrativos: no corresponden a clientes y piden a los buscadores no mostrarlos.
