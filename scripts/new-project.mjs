#!/usr/bin/env node
/**
 * Genera la estructura de un proyecto nuevo para el sitio.
 * Uso: npm run new
 */
import { createInterface } from 'node:readline';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

const pending = [];
let waiter = null;
let closed = false;
rl.on('line', (line) => {
  if (waiter) {
    const w = waiter;
    waiter = null;
    w(line);
  } else pending.push(line);
});
rl.on('close', () => {
  closed = true;
  if (waiter) {
    const w = waiter;
    waiter = null;
    w(null);
  }
});

const next = () =>
  new Promise((resolve) => {
    if (pending.length) resolve(pending.shift());
    else if (closed) resolve(null);
    else waiter = resolve;
  });

const ask = async (q, def = '') => {
  process.stdout.write(def ? `${q} [${def}]: ` : `${q}: `);
  const a = await next();
  return (a ?? '').trim() || def;
};

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const name = await ask('Nombre del proyecto');
if (!name) {
  console.error('El nombre es obligatorio.');
  process.exit(1);
}

const slug = await ask(`Slug (será la ruta /{slug})`, slugify(name));
const dir = join(root, 'src', 'content', 'projects', slug);
if (existsSync(dir)) {
  console.error(`Ya existe ${dir}`);
  process.exit(1);
}

const tagline = await ask('Tagline (una línea)');
const summary = await ask('Resumen (2-3 líneas)');
const status = await ask('Estado: disponible | beta | proximo', 'proximo');
const url = await ask('URL del sistema (opcional, ej. https://app.branforgedev.com)');
const accent = await ask('Color de marca (hex)', '#D75A0A');
rl.close();

mkdirSync(dir, { recursive: true });

const md = `---
name: ${name}
tagline: ${tagline || 'Tagline del proyecto'}
summary: >-
  ${summary || 'Descripción corta del proyecto para la tarjeta y la página.'}
status: ${['disponible', 'beta', 'proximo'].includes(status) ? status : 'proximo'}
${url ? `url: ${url}` : '# url: https://ejemplo.branforgedev.com'}
accent: '${accent}'
accentHover: '${accent}'
accentSoft: '#FDEEE2'
# logo: /logos/${slug}.svg   # sube el logo a public/logos/${slug}.svg
order: 99
ctaLabel: Visitar
${url ? `ctaUrl: ${url}` : '# ctaUrl: https://ejemplo.branforgedev.com'}
highlights:
  - title: Beneficio 1
    text: Por qué es útil.
features:
  - group: Función principal
    items:
      - Detalle de la función
screenshots: []
# screenshots:
#   - src: ./captura-1.png      # la imagen va en ESTA misma carpeta
#     alt: Descripción de la captura
#     caption: Texto bajo la imagen
#     device: desktop           # o mobile
pricing: []
pricingNote: ''
upcoming: []
seo:
  title: ${name} — Bran Forge Dev
  description: ${summary || tagline || `Conoce ${name}, un proyecto de Bran Forge Dev.`}
---
`;

writeFileSync(join(dir, 'index.md'), md);
console.log(`\n✔ Creado src/content/projects/${slug}/index.md`);
console.log('Siguiente:');
console.log(`  1. Edita src/content/projects/${slug}/index.md`);
console.log(`  2. Agrega capturas PNG en esa misma carpeta y el logo en public/logos/${slug}.svg`);
console.log('  3. npm run dev para verlo, luego commit + push (Vercel despliega solo)');
