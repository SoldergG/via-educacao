// Gera src/components/concelho/concelho.json: as peças do mosaico do logótipo
// e o lugar de cada uma no concelho. Usado pela cena ao vivo e pelo Blender.
import { writeFileSync } from "node:fs";

let seed = 1999;
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const r3 = (n) => Math.round(n * 1000) / 1000;

const COLS = 7, ROWS = 5, PX = 3.5, PZ = 2.9, W = 2.7, D = 2.1;
const centro = (c, l) => [(c - (COLS - 1) / 2) * PX, (l - (ROWS - 1) / 2) * PZ];

const pecas = [];
const add = (g, x, z, sx, sy, sz, c, y = 0) =>
  pecas.push({ g, p: [r3(x), r3(y + sy / 2), r3(z)], s: [r3(sx), r3(sy), r3(sz)], c });

const BRANCO = ["#ffffff", "#f4f8f6", "#e8f0ec", "#dfeae5"];

function escola(c, l) {
  const [x, z] = centro(c, l);
  add("escola", x - 0.35, z - 0.65, 1.9, 1.15, 0.6, "#008d6a");
  add("escola", x - 1.0, z + 0.2, 0.6, 0.85, 1.1, "#00795a");
  add("escola", x - 0.35, z - 0.65, 1.5, 0.12, 0.36, "#73baa8", 1.15);
  for (let i = 0; i < 4; i++) add("arvore", x + 0.05 + i * 0.36, z + 0.85, 0.17, 0.26, 0.17, "#73baa8");
}

const ESCOLAS = [[1, 1], [5, 1], [3, 3]];
const PARQUES = [[2, 3], [5, 3]];
const CAMARA = [3, 1];
const eh = (lista, c, l) => lista.some(([a, b]) => a === c && b === l);

for (let l = 0; l < ROWS; l++)
  for (let c = 0; c < COLS; c++) {
    const [x, z] = centro(c, l);
    if (eh(ESCOLAS, c, l)) {
      escola(c, l);
      add("refeitorio", x + 0.95, z - 0.1, 0.62, 0.6, 0.9, "#24a58c");
    } else if (eh(PARQUES, c, l)) {
      // pavilhão das AEC e prolongamento, rodeado de árvores
      add("aec", x, z - 0.2, 1.5, 0.62, 1.0, "#24a58c");
      add("aec", x, z - 0.2, 1.1, 0.14, 0.7, "#c3e0d7", 0.62);
      for (let i = 0; i < 9; i++) add("arvore", x - 1.15 + i * 0.29, z + 0.8 - (i % 2) * 0.2, 0.18, 0.24 + rnd() * 0.12, 0.18, "#73baa8");
    } else if (c === CAMARA[0] && l === CAMARA[1]) {
      add("camara", x, z, 1.7, 1.2, 1.1, "#0b3b2e");
      add("camara", x, z, 0.5, 1.2, 0.5, "#0e5240", 1.2);
    } else {
      const centralidade = 1 - Math.min(1, Math.hypot(x / 12, z / 7));
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 2; j++) {
          if (rnd() < 0.07) continue;
          const bx = x - W / 2 + (i + 0.5) * (W / 4), bz = z - D / 2 + (j + 0.5) * (D / 2);
          const h = 0.3 + rnd() * 0.55 + centralidade * centralidade * rnd() * 2.3;
          add("casa", bx, bz, 0.48 + rnd() * 0.12, h, 0.62 + rnd() * 0.26, BRANCO[Math.floor(rnd() * 4)]);
        }
    }
  }

// Mosaico: 10 quadrados, cada um em cubos. Preenche-se com o número de peças do concelho.
const QUADRADOS = [
  [0, 0, "#c3e0d7"], [1, 0, "#a9d3c7"], [1, 1, "#73baa8"], [2, 0, "#73baa8"], [2, 1, "#24a58c"],
  [2, 2, "#008d6a"], [3, 0, "#24a58c"], [3, 1, "#008d6a"], [3, 2, "#00795a"], [3, 3, "#0e5240"],
];
const CUBO = 0.4, LADO = 5, PASSO = LADO * CUBO + 0.36;
const cubos = [];
for (const [col, lin, cor] of QUADRADOS)
  for (let i = 0; i < LADO; i++)
    for (let j = 0; j < LADO; j++)
      cubos.push({
        l: [r3((col - 1.5) * PASSO + (i - 2) * CUBO), r3(lin * PASSO + (j + 0.5) * CUBO), 0],
        lc: cor,
      });

// Ordena ambos da esquerda para a direita para as trajetórias não se cruzarem.
while (pecas.length < cubos.length) {
  const a = rnd() * Math.PI * 2;
  add("arvore", Math.cos(a) * 12.6, Math.sin(a) * 7.3, 0.18, 0.28, 0.18, "#73baa8");
}
console.log({ pecas: pecas.length, cubos: cubos.length });
const extra = pecas.length - cubos.length;
for (let i = 0; i < extra; i++) cubos.push({ ...cubos[(i * 7) % cubos.length], dup: 1 });
cubos.sort((a, b) => a.l[0] - b.l[0] || a.l[1] - b.l[1]);
pecas.sort((a, b) => a.p[0] - b.p[0] || a.p[2] - b.p[2]);
const saida = pecas.map((p, i) => ({
  ...p, ...cubos[i],
  d: r3(0.55 * Math.min(1, Math.hypot(p.p[0] / 13, p.p[2] / 8)) + rnd() * 0.12),
}));

const rua = (c, l) => [r3((c - (COLS - 1) / 2) * PX + PX / 2), r3((l - (ROWS - 1) / 2) * PZ + PZ / 2)];
const rota = [rua(-1, 0), rua(0, 0), rua(0, 1), rua(1, 1), rua(1, 0), rua(4, 0), rua(4, 1), rua(3, 1), rua(3, 2), rua(1, 2), rua(1, 3), rua(-1, 3)];
const zonas = [];
for (let l = 0; l < ROWS; l++)
  for (let c = 0; c < COLS; c++) {
    const [x, z] = centro(c, l);
    let melhor = 0, dist = 1e9;
    ESCOLAS.forEach(([a, b], i) => {
      const [ex, ez] = centro(a, b), k = Math.hypot(ex - x, (ez - z) * 1.15);
      if (k < dist) (dist = k), (melhor = i);
    });
    zonas.push({ p: [r3(x), r3(z)], e: melhor });
  }

writeFileSync(
  new URL("../../src/components/concelho/concelho.json", import.meta.url),
  JSON.stringify({ cubo: CUBO, base: [COLS * PX + 0.4, ROWS * PZ + 0.4], quarteirao: [PX, PZ], pecas: saida, rota, zonas, escolas: ESCOLAS.map(([c, l]) => centro(c, l).map(r3)) })
);
