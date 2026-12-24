// Contrôle du diagnostic : les bonnes réponses ET les erreurs types sont recalculées.
// Lancer : node scripts/check-diagnostic.mts
import assert from "node:assert/strict";
import { classes, ordreChoix, questions, type Classe } from "../src/lib/diagnostic-questions.ts";
import * as d from "../src/lib/diagnostic.ts";

// ── Structure ───────────────────────────────────────────────────────────────
for (const c of classes) {
  assert.equal(questions[c].length, 6, `${c} : 6 questions`);
  assert.equal(new Set(questions[c].map((q) => q.theme)).size, 6);
  for (const q of questions[c]) {
    assert.equal(new Set(q.choix).size, 4, `Choix en double : ${q.enonce}`);
    assert.equal(new Set(q.erreurs).size, 3);
  }
}
for (let n = 0; n < 6; n++) assert.deepEqual([...ordreChoix(n)].sort(), [0, 1, 2, 3]);
assert.ok(new Set([0, 1, 2, 3].map((n) => ordreChoix(n).indexOf(0))).size === 4, "la bonne réponse change de place");

// ── Mathématiques : [bonne réponse, erreur 1, erreur 2, erreur 3] ───────────
const verifier = (c: Classe, i: number, attendu: (string | number)[]) =>
  // Les espaces insécables et le vrai signe moins sont de la typographie, pas du calcul.
  assert.deepEqual(questions[c][i].choix.map((x) => x.replaceAll("\u00a0", " ").replaceAll("−", "-")), attendu.map((x) => String(x).replace(".", ",")), `${c} ${i}`);
const pres = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-3, `${a} != ${b}`);
const integrale = (f: (x: number) => number, a: number, b: number, n = 20_000) => {
  let s = 0;
  for (let i = 0; i < n; i++) s += f(a + ((i + 0.5) * (b - a)) / n);
  return (s * (b - a)) / n;
};
const derivee = (f: (x: number) => number, x: number) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;

// Collège
verifier("college", 0, [`${2 * 4 + 1 * 3}/12`, `${2 + 1}/${3 + 4}`, `${2 + 1}/12`, `${2 * 1}/${3 * 4}`]);
verifier("college", 1, [5 - -3 * 2, (5 - -3) * 2, 5 - 6, 5 - -3 + 2]);
for (const x of [-2, 0, 1, 7]) {
  assert.equal(3 * (x - 2) - (x - 5), 2 * x - 1);
  assert.equal(3 * (x - 2) - x - 5, 2 * x - 11);
  assert.equal(3 * x - 2 - (x - 5), 2 * x + 3);
  assert.equal(3 * (x - 2) + (x - 5), 4 * x - 11);
}
verifier("college", 3, [(9 + 3) / 3, (9 - 3) / 3, `${9 + 3}/${5 + 2}`, 12 - 3]);
verifier("college", 4, [`${Math.hypot(5, 12)} cm`, `${5 + 12} cm`, `${5 ** 2 + 12 ** 2} cm`, `environ ${Math.sqrt(12 ** 2 - 5 ** 2).toFixed(1)} cm`]);
verifier("college", 5, [`${40 - 6} €`, `${40 - 15} €`, `${(40 * 15) / 100} €`, `${40 + 6} €`]);

// Seconde
for (const x of [-2, 0, 1, 5]) {
  assert.equal((2 * x - 3) ** 2, 4 * x * x - 12 * x + 9);
  assert.equal((2 * x - 3) * (2 * x + 3), 4 * x * x - 9);
}
for (const x of [-9, -5, -2.1, -2, -1.9, 0, 3]) assert.equal(-2 * x + 6 > 10, x < -2);
assert.equal(-(10 + 6) / 2, -8);
assert.deepEqual([-3, 3].map((x) => x * x - 1), [8, 8]);
assert.equal(8 * 8 - 1, 63);
verifier("seconde", 3, [`(${5 - 1} ; ${-2 - 4})`, `(${1 - 5} ; ${4 - -2})`, `(${1 + 5} ; ${4 - 2})`, `(${5 - 1} ; ${4 - 2})`]);
assert.deepEqual([0, 2].map((x) => 3 * x + 1), [1, 7]);
pres(6 / 18, 1 / 3); pres(6 / 30, 1 / 5); pres(18 / 30, 3 / 5); pres(12 / 18, 2 / 3);

// Première
pres(1.25 * (1 - 0.2), 1);
for (const x of [2, 3]) assert.equal(x * x - 5 * x + 6, 0);
assert.deepEqual([(-5 + 1) / 2, (-5 - 1) / 2, 5 - 1, 5 + 1], [-2, -3, 4, 6]);
verifier("premiere", 2, [5 * 2 ** 4, 5 + 4 * 2, 5 * 2 ** 3, 5 * 2 ** 5]);
const f = (x: number) => x ** 3 - 4 * x;
pres(derivee(f, 2), 8);
verifier("premiere", 3, [3 * 4 - 4, f(2), 3 * 4, 3 * 4 - 4 * 2]);
verifier("premiere", 4, [(0.4 * 0.5 + 0.6 * 0.2).toFixed(2), (0.5 + 0.2).toFixed(2), (0.4 * 0.5).toFixed(2), ((0.5 + 0.2) / 2).toFixed(2)]);
pres(Math.exp(3) ** 2 * Math.E, Math.exp(7));

// Terminale
pres((3 * 1e10 + 1e5) / (1e10 - 5), 3);
pres(Math.log(5) + Math.log(2), Math.log(10));
for (const x of [-1, 0, 2]) pres(derivee((t) => (2 * t + 1) ** 3, x), 6 * (2 * x + 1) ** 2);
const g = (x: number) => 2 * x + 1;
pres(integrale(g, 0, 3), 12);
verifier("terminale", 3, [12, g(3) - g(0), 3 ** 2, 2 * 3 ** 2 + 3]);
let deuxPiles = 0;
for (let n = 0; n < 16; n++) if (n.toString(2).replaceAll("0", "").length === 2) deuxPiles++;
assert.equal(deuxPiles / 16, 3 / 8);
const [u, v] = [[1, 2, -1], [3, 1, 4]];
verifier("terminale", 5, [
  u.reduce((s, x, i) => s + x * v[i], 0),
  u.reduce((s, x, i) => s + Math.abs(x) * v[i], 0),
  `(${u.map((x, i) => x * v[i]).join(" ; ")})`,
  [...u, ...v].reduce((s, x) => s + x, 0),
]);

// Prépa
for (const n of [0, 1, 5]) {
  let s = 0;
  for (let k = 0; k <= n; k++) s += 2 ** k;
  assert.equal(s, 2 ** (n + 1) - 1);
}
pres((Math.exp(1e-3) - 1 - 1e-3) / 1e-6, 0.5001667);
type M = number[][];
const mul = (a: M, b: M) => a.map((l) => b[0].map((_, j) => l.reduce((s, x, k) => s + x * b[k][j], 0)));
const add = (...m: M[]) => m[0].map((l, i) => l.map((_, j) => m.reduce((s, x) => s + x[i][j], 0)));
const [A, B]: M[] = [[[1, 2], [0, 1]], [[0, 1], [1, 3]]];
assert.deepEqual(mul(add(A, B), add(A, B)), add(mul(A, A), mul(A, B), mul(B, A), mul(B, B)));
assert.notDeepEqual(mul(add(A, B), add(A, B)), add(mul(A, A), mul(A, B), mul(A, B), mul(B, B)));
pres(integrale((x) => x * Math.exp(x), 0, 1), 1);
pres(integrale(Math.exp, 0, 1), Math.E - 1);
let attente = 0;
for (let k = 1; k < 500; k++) attente += k * (5 / 6) ** (k - 1) * (1 / 6);
pres(attente, 6);

// ── Copie : aller-retour et liens abîmés ────────────────────────────────────
for (const classe of classes) {
  const copie: d.Copie = { classe, reponses: ["0", "1", "s", "v", "3", "2"], style: 1 };
  assert.deepEqual(d.lireCopie(d.ecrireCopie(copie)), copie);
}
for (const faux of [null, "", "premiere", "premiere.00000.0", "premiere.000009.0", "cm2.000000.0", "premiere.000000.3", "premiere.000000.0<script>"])
  assert.equal(d.lireCopie(faux), null);

const lire = (r: string) => d.trier(questions.premiere, r.split("") as d.Reponse[]);
assert.equal(d.titreCopie(lire("000100")), "Ça bloque sur la dérivation.");
assert.equal(d.titreCopie(lire("00s100")), "Ça bloque sur les suites et la dérivation.");
assert.equal(d.titreCopie(lire("111000")), "On commence par les évolutions en pourcentage.");
assert.equal(d.titreCopie(lire("0000v0")), "Rien ne bloque. On vise plus haut.");
assert.equal(d.titreCopie(lire("vvvvvv")), "Tout est encore à découvrir.");
// Toute copie donne une heure complète, sans trou ni « undefined ».
for (const r of ["000000", "vvvvvv", "0v0v0v", "100000", "123sss", "s00000"]) {
  const plan = d.planHeure(lire(r));
  assert.equal(plan[0].de, 0);
  assert.equal(plan.at(-1)!.a, 60);
  plan.slice(1).forEach((p, i) => assert.equal(p.de, plan[i].a));
  assert.ok(!JSON.stringify(plan).includes("undefined"));
}

// ── Parents : exemple de Marin (9 à 14 en 6 semaines) et cas limites ────────
assert.deepEqual(d.estimer(9, 14, 6, 20), { heures: 2, total: 12, budget: 220, palier: null });
assert.equal(d.estimer(8, 16, 26, 20).heures, 1);
assert.equal(d.estimer(6, 16, 4, 20).palier, 9);
assert.equal(d.estimer(19, 20, 4, 20).budget, 60);
for (let s = 4; s <= 30; s++) {
  const e = d.etapesParent(s);
  assert.equal(e.at(-1)!.a, s, `${s} semaines`);
  e.slice(1).forEach((x, i) => assert.ok(x.de === e[i].a + 1 && x.a >= x.de, `${s} semaines, étape ${i + 1}`));
}
assert.equal(d.semainesAvant("2027-06-21", new Date("2026-12-24T12:00:00").getTime()), 25);

// ── Urgence : à toute heure, un plan honnête ────────────────────────────────
const a = (h: number, m = 0) => new Date(2026, 11, 28, h, m);
const labels = (x: Date) => d.creneaux(x).map((c) => c.label);
assert.deepEqual(labels(a(17)), ["Demain matin", "Demain après-midi", "Après-demain matin", "Après-demain après-midi"]);
assert.deepEqual(labels(a(9)), ["Cet après-midi", "Demain matin", "Demain après-midi", "Après-demain matin"]);
assert.deepEqual(labels(a(0, 30))[0], "Ce matin");
const plan = (x: Date, label: string) => d.planUrgence(x, d.creneaux(x).find((c) => c.label === label)!.date, "les suites");
assert.equal(plan(a(17), "Demain matin").cours, true);
assert.equal(plan(a(22), "Demain matin").cours, false, "à 22 h, pas de cours promis avant demain matin");
assert.equal(plan(a(22), "Après-demain matin").cours, true);
assert.equal(plan(a(9), "Cet après-midi").cours, false);
assert.equal(plan(a(0, 30), "Ce matin").cours, false);
// Après minuit, « demain matin » laisse encore une vraie soirée : celle du jour même.
assert.deepEqual(plan(a(0, 30), "Demain matin").etapes.map((e) => e.quand), ["Maintenant", "Aujourd'hui", "Ce soir", "Avant d'entrer"]);
assert.deepEqual(plan(a(22), "Après-demain matin").etapes.map((e) => e.quand), ["Maintenant", "Demain", "Demain soir", "Avant d'entrer"]);
for (let h = 0; h < 24; h++) for (const c of d.creneaux(a(h))) assert.ok(d.planUrgence(a(h), c.date, "x").etapes.length >= 3);
assert.deepEqual(d.tempsRestant(a(17, 30), new Date(2026, 11, 29, 8)), { heures: 14, minutes: 30 });

console.log("30 questions, copies, estimations et plans vérifiés");
