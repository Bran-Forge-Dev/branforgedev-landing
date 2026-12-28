# branforgedev-landing

Sitio de presentación de **Bran Forge Dev** — [branforgedev.com](https://branforgedev.com).
Sitio estático generado con [Astro](https://astro.build), desplegado en Vercel.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Estructura

```
src/
  content/projects/<slug>/   # una carpeta por proyecto
    index.md                 # datos del proyecto (frontmatter) + texto opcional
    *.png                    # capturas del proyecto (misma carpeta)
  pages/index.astro          # portada (lista automática los proyectos)
  pages/[...slug].astro      # plantilla de página de proyecto → /<slug>
  components/                # header, footer, tarjetas
public/
  logos/                     # logos SVG por proyecto (/logos/<slug>.svg)
scripts/new-project.mjs      # generador de proyecto nuevo
```

## Publicar un proyecto nuevo

Opción rápida (asistente):

```bash
npm run new
```

Pide nombre, slug, colores y crea `src/content/projects/<slug>/index.md`.

Opción manual:

1. Crea `src/content/projects/<slug>/index.md` copiando el frontmatter de
   `neoventa/index.md` como referencia.
2. Mete las capturas PNG en esa misma carpeta y declara cada una en
   `screenshots:` (`device: desktop` o `mobile`).
3. Sube el logo a `public/logos/<slug>.svg` y apunta `logo:` a esa ruta.
4. `order:` controla la posición en la portada (menor = primero).
5. Commit + push — Vercel despliega automáticamente en `/<slug>`.

Campos opcionales: `highlights`, `features`, `screenshots`, `pricing`,
`upcoming`, `ctaUrl`. Si una lista queda vacía, la sección no se muestra.

## Despliegue en Vercel

1. Sube este repo a GitHub (`Bran-Forge-Dev/branforgedev-landing`).
2. En Vercel: **Add New → Project → Import** el repo. Vercel detecta Astro
   solo (framework preset *Astro*, build `astro build`, output `dist`).
3. En **Settings → Domains** agrega `branforgedev.com` y `www.branforgedev.com`
   y apunta el DNS del dominio a Vercel.
4. Registra el sitio en **Google Search Console** (el sitemap queda en
   `/sitemap-index.xml`).

Nota: `neoventa.branforgedev.com` (el sistema) es un proyecto aparte y lleva
`noindex`; este sitio es el que debe aparecer en Google.
