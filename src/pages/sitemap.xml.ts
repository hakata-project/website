import type { APIRoute } from "astro";
import { languages, pagePath } from "../i18n";

export const GET: APIRoute = ({ site }) => {
  const urls = languages.map(language => `  <url><loc>${new URL(pagePath(language), site)}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
