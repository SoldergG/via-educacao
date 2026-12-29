# Design — site público da Via Educação

Aplica-se ao site público (`.site`). O `/admin` tem o seu próprio registo e não usa nada disto.

## Ideia
O mosaico do logótipo é o território que a empresa ajuda a gerir. Uma maqueta de arquitetura, em blocos brancos mate com os equipamentos escolares a verde, aparece no vídeo de topo, na cena 3D com scroll e no filme do e@educa®. O resto da interface é discreto.

- Dez quadrados no logótipo, dez módulos no e@educa®.
- Quatro colunas em escada no logótipo, quatro fases do método (`Processo.tsx`).

## Cor
| Papel | Valor |
| --- | --- |
| Fundo | `#ffffff` |
| Superfície | `#eff4f1` |
| Texto | `#10231c` |
| Texto secundário | `#4b5d55` |
| Linhas | `#d9e3de` |
| Ação principal | `brand-900 #0b3b2e`, ao passar `brand-700` |
| Ligações | `brand-700 #00795a`, sublinhadas |
| Secção escura | `brand-900`, texto secundário `brand-200` |

Os verdes vêm do logótipo. Sem degradês entre cores, brilhos ou manchas.

## Letra
Schibsted Grotesk, pesos 400 e 500 (600 só no logótipo). Título de topo 42–68 px, secções 32–44 px, corpo 16–18 px. Frases em minúsculas normais, sem etiquetas em maiúsculas por cima dos títulos.

## Forma
- Botões e campos: 48 px de altura (40 no cabeçalho), cantos de 6 px, sem ícone.
- Imagens e painéis: 8 px. Quadrados do mosaico: 4 px.
- Listas com linhas finas em vez de grelhas de cartões.
- Material antigo da marca (cartazes, logótipos) mostra-se inteiro, sem corte.

## Movimento
- Curva `cubic-bezier(0.22, 1, 0.36, 1)`; 150 ms para resposta, 480 ms para a única entrada, no topo.
- O conteúdo nunca espera pelo scroll para aparecer.
- Vídeos sem som, com botão de parar. Com "menos movimento" ou poupança de dados fica a imagem fixa e a cena 3D muda de etapa por corte.

## Produzir de novo a maqueta
`node scripts/3d/gerar-concelho.mjs` cria `concelho.json`, usado pela cena ao vivo (`cena.ts`) e pelo Blender (`scripts/3d/maqueta.py`, modos `topo`, `topo-movel` e `filme`).

## Cena 3D com scroll

- Um só valor amortecido (mola crítica em `ConcelhoCanvas.tsx`) conduz câmara, maqueta e textos. Nada tem relógio próprio, exceto o balanço lento da câmara.
- Os blocos recebem o tamanho por atributo, não por escala, para o bisel medir sempre o mesmo (`materiais.ts`).
- O texto assenta diretamente no fundo; a maqueta desfaz-se atrás dele por máscara (`.cena-concelho`, `--veu`). Sem cartões.
- O enquadramento calcula-se a partir do espaço que o texto deixa livre. `AO_LADO` em `cena.ts` e a variante `lado` em `globals.css` têm de ser iguais.
- Menos movimento: corta entre etapas, sem Lenis. Sem WebGL: imagem parada.
