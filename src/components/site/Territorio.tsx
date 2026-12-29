"use client";

import dynamic from "next/dynamic";

const ConcelhoCanvas = dynamic(() => import("@/components/concelho/ConcelhoCanvas"), { ssr: false });

/** Uma por etapa da cena, pela mesma ordem (ver cena.ts). */
const ETAPAS = [
  {
    titulo: "Dez módulos, ao ritmo da autarquia",
    texto:
      "O portal e@educa® divide-se em dez módulos. A autarquia escolhe por onde começa e adota os restantes por fases.",
  },
  {
    titulo: "Um concelho inteiro no mesmo portal",
    texto:
      "Já implementado em 16 concelhos, abrange cerca de 20.000 crianças em cerca de 350 escolas EB1 e jardins de infância.",
  },
  {
    titulo: "Refeitórios, por escola e por aluno",
    texto:
      "Gestão de cada refeitório pelo município. Os encarregados de educação marcam refeições e consultam ementas.",
  },
  {
    titulo: "Transportes escolares, da rota ao orçamento",
    texto: "Gestão de rotas, orçamento e relatórios financeiros do transporte escolar.",
  },
  {
    titulo: "AEC e prolongamento de horário",
    texto: "Candidaturas online, faltas, sumários e avaliações das AEC, com a gestão do prolongamento de horário.",
  },
  {
    titulo: "Monitorização da Carta Educativa",
    texto:
      "O portal acompanha a Carta Educativa do município, que a Via Educação também elabora e revê.",
  },
];

export function Territorio() {
  return (
    <section
      id="territorio"
      aria-label="O que o e@educa® gere num concelho"
      className="relative h-[620svh] bg-[#e6eeeb] lg:h-[800svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <ConcelhoCanvas alvoId="territorio" />
        <ol className="absolute inset-x-0 bottom-0 mx-auto grid max-w-[1280px] px-5 pb-10 sm:px-8 lado:inset-y-0 lado:items-center lado:pb-0 lado:pt-[72px]">
          {ETAPAS.map((etapa, i) => (
            <li
              key={etapa.titulo}
              data-etapa={i}
              style={i ? { opacity: 0 } : undefined}
              className="col-start-1 row-start-1 max-w-[27rem] max-lg:lado:max-w-[19rem] lg:max-w-[27rem] will-change-[opacity,transform]"
            >
              <h2 className="text-balance text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] lg:text-[3rem]">
                {etapa.titulo}
              </h2>
              <p className="mt-4 text-pretty text-lg leading-[1.55] text-ink-muted max-lg:lado:text-base lg:mt-6 lg:text-xl lg:leading-[1.5]">
                {etapa.texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
