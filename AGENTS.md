# Bran Forge Dev — landing

Sitio estático en Astro desplegado en Vercel (`branforgedev.com`).

## Comandos

- `npm run dev` — desarrollo
- `npm run build` — build a `dist/` (verificación antes de push)
- `npm run new` — asistente para crear un proyecto nuevo en `src/content/projects/<slug>/`

## Convenciones

- **Commits:** conventional commits (`feat:`, `fix:`, `docs:`, `chore:`…),
  en español, sin footers ni trailers de herramientas/Co-Authored-By.
- **Contenido:** un proyecto = `src/content/projects/<slug>/index.md` + sus
  capturas; logos en `public/logos/<slug>.svg`. Ver `README.md`.
- YAML: entrecomilla valores que contengan `: ` (dos puntos + espacio).
