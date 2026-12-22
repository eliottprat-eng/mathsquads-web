// Contrôle des défis : structure, et résultats recalculés quand c'est possible.
import assert from "node:assert/strict";
import { defis, ordreDuJour } from "../src/lib/defis.ts";

const bon = (n: keyof typeof defis, i: number) => defis[n][i].choix[0];

for (const [niveau, liste] of Object.entries(defis)) {
  assert.equal(liste.length, 7, `${niveau} : 7 défis attendus`);
  for (const d of liste) assert.equal(new Set(d.choix).size, 4, `Choix en double : ${d.question}`);
}
for (let n = 0; n < 40; n++) assert.deepEqual([...ordreDuJour(n)].sort(), [0, 1, 2, 3]);

assert.equal(bon("Collège", 0), `${Math.round(100 * 1.2 * 0.8)} €`);
assert.equal(bon("Collège", 1), `${Math.round(((1.1 - 1) / 2) * 100)} centimes`);
assert.equal(bon("Collège", 4), `${3 + 2}/6`);
assert.equal(6 ** 2 + 8 ** 2, 10 ** 2);
assert.equal(bon("Collège", 6), String(-(3 ** 2)));
assert.equal(bon("Lycée", 0), `${Math.round((1 / (1 + 999 * 0.01)) * 100)} %`);
const g = (x: number) => x * x - 4 * x + 3;
assert.ok(g(2) < g(1.99) && g(2) < g(2.01));
const sommes: Record<number, number> = {};
for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) sommes[a + b] = (sommes[a + b] ?? 0) + 1;
assert.equal(Object.entries(sommes).sort((x, y) => y[1] - x[1])[0][0], bon("Lycée", 2));
let differents = 1;
for (let i = 0; i < 23; i++) differents *= (365 - i) / 365;
assert.equal(bon("Prépa", 0), `${Math.round((1 - differents) * 100)} %`);
let aire = 0;
for (let i = 0; i < 1000; i++) aire += Math.sin(((i + 0.5) * Math.PI) / 1000) * (Math.PI / 1000);
assert.equal(bon("Prépa", 5), String(Math.round(aire * 100) / 100));

console.log("21 défis vérifiés");
