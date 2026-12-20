import { getArticles } from "@/lib/actualites";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Flux RSS des actualités : permet aux agrégateurs et aux moteurs de découvrir
// chaque nouvel article sans attendre un passage du robot.
export function GET() {
  const articles = getArticles();
  const items = articles
    .map(
      (a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${SITE_URL}/actualites/${a.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/actualites/${a.slug}</guid>
      <pubDate>${new Date(a.date).toUTCString()}</pubDate>
      <category>${esc(a.category)}</category>
      <description>${esc(a.description)}</description>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Actualités MathSquads</title>
    <link>${SITE_URL}/actualites</link>
    <atom:link href="${SITE_URL}/actualites/feed.xml" rel="self" type="application/rss+xml" />
    <description>Bac, brevet, Parcoursup, concours : l'actualité des maths et de la scolarité expliquée aux familles.</description>
    <language>fr-FR</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
