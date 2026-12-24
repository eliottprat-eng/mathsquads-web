import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getArticles } from "@/lib/actualites";

// Dates réelles de dernière modification substantielle par page : un
// lastModified honnête est un signal de fraîcheur que les moteurs IA
// exploitent, un `new Date()` à chaque build est ignoré comme du bruit.
const routes: {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", lastModified: "2026-12-24", changeFrequency: "weekly", priority: 1 },
  { path: "/diagnostic", lastModified: "2026-12-24", changeFrequency: "monthly", priority: 0.9 },
  { path: "/cours-maths-en-ligne-lyon", lastModified: "2026-08-14", changeFrequency: "weekly", priority: 0.9 },
  { path: "/cours-maths-lyon", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.9 },
  { path: "/cours-maths-paris", lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cours-maths-lille", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cours-maths-colombes", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cours-maths-seconde", lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cours-maths-premiere", lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cours-maths-terminale", lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  { path: "/college-lycee", lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cpge-postbac", lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
  { path: "/profs", lastModified: "2026-11-30", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tarifs", lastModified: "2026-08-14", changeFrequency: "monthly", priority: 0.8 },
  { path: "/devenir-prof", lastModified: "2026-08-14", changeFrequency: "monthly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  return [
    ...routes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: new Date(route.lastModified),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    {
      url: `${SITE_URL}/actualites`,
      lastModified: new Date(articles[0]?.date ?? "2026-12-05"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...articles.map((a) => ({
      url: `${SITE_URL}/actualites/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
