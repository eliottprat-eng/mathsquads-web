import fs from "node:fs";
import path from "node:path";

// Rubrique Actualités : un fichier Markdown par article dans content/actualites/.
// En-tête « clé: valeur » entre deux lignes ---, puis le corps. Le corps
// n'accepte qu'un sous-ensemble de Markdown (## / ### titres, paragraphes,
// listes - et 1., **gras**, [lien](url)) : c'est tout ce que la tâche
// d'écriture produit, pas besoin d'une dépendance de rendu.

const DIR = path.join(process.cwd(), "content/actualites");

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-JJ
  category: string;
  body: string;
};

function parse(slug: string, raw: string): Article {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`actualites/${slug}.md : en-tête --- manquant`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  for (const k of ["title", "description", "date"]) {
    if (!meta[k]) throw new Error(`actualites/${slug}.md : champ ${k} manquant`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`actualites/${slug}.md : date invalide`);
  return {
    slug,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    category: meta.category || "Actualité",
    body: m[2].trim(),
  };
}

export function getArticles(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.slice(0, -3), fs.readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(s: string) {
  return escape(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g, (_, text, url) =>
      url.startsWith("/")
        ? `<a href="${url}">${text}</a>`
        : `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`,
    );
}

export function renderMarkdown(md: string) {
  return md
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.trim().split("\n").map((l) => l.trim());
      if (lines[0].startsWith("### ")) return `<h3>${inline(lines[0].slice(4))}</h3>`;
      if (lines[0].startsWith("## ")) return `<h2>${inline(lines[0].slice(3))}</h2>`;
      if (lines.every((l) => l.startsWith("- ")))
        return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
      if (lines.every((l) => /^\d+\. /.test(l)))
        return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
      return `<p>${inline(lines.join(" "))}</p>`;
    })
    .join("\n");
}
