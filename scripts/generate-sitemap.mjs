// Membuat dist/sitemap.xml & memperbarui dist/robots.txt setelah build.
// Bila env Supabase tersedia saat build, slug properti yang dipublikasikan ikut dimasukkan
// (memakai anon key + RLS, jadi hanya data publik yang terbaca).
import { readFile, writeFile } from 'node:fs/promises';

const env = { ...process.env };
try {
  const raw = await readFile(new URL('../.env', import.meta.url), 'utf8');
  for (const line of raw.split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch { /* .env opsional */ }

const SITE = (env.VITE_SITE_URL || 'https://newhomm.pages.dev').replace(/\/$/, '');
const staticPaths = ['/', '/properties', '/about', '/contact', '/help', '/privacy', '/terms'];
let dynamic = [];

if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
  try {
    const res = await fetch(
      `${env.VITE_SUPABASE_URL}/rest/v1/properties?select=slug,updated_at&is_published=eq.true&limit=5000`,
      { headers: { apikey: env.VITE_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}` } },
    );
    if (res.ok) dynamic = await res.json();
    else console.warn('[sitemap] gagal mengambil properti:', res.status);
  } catch (e) {
    console.warn('[sitemap] Supabase tidak terjangkau, hanya halaman statis:', e.message);
  }
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const urls = [
  ...staticPaths.map((p) => `  <url><loc>${esc(SITE + p)}</loc></url>`),
  ...dynamic.map((p) => `  <url><loc>${esc(`${SITE}/properties/${p.slug}`)}</loc><lastmod>${p.updated_at.slice(0, 10)}</lastmod></url>`),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
await writeFile(new URL('../dist/sitemap.xml', import.meta.url), xml);
await writeFile(
  new URL('../dist/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`,
);
console.log(`[sitemap] ${urls.length} URL ditulis (${dynamic.length} properti).`);
