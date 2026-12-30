"use client";

import dynamic from "next/dynamic";

const ConcelhoCanvas = dynamic(() => import("@/components/concelho/ConcelhoCanvas"), { ssr: false });

/** Uma por etapa da cena, pela mesma ordem (ver cena.ts). */
const ETAPAS = [
  {
    titulo: "A educação de um concelho, por inteiro",
    texto: "Trabalhamos com autarquias, colégios e agrupamentos na gestão da educação.",
  },
  {
    titulo: "Diagnóstico antes de decidir",
    texto:
      "Cartas educativas e projetos educativos municipais assentes em diagnóstico e dados do território.",
  },
  {
    titulo: "Refeitórios, escola a escola",
    texto: "A alimentação escolar faz parte do planeamento: onde há refeitório e quantos alunos serve.",
  },
  {
    titulo: "Transportes escolares",
    texto: "Das distâncias entre a casa e a escola às rotas que o município precisa de assegurar.",
  },
  {
    titulo: "AEC e consultoria",
    texto:
      "Apoio na gestão das atividades de enriquecimento curricular e outros serviços de consultoria à medida.",
  },
  {
    titulo: "Carta Educativa de 2.ª geração",
    texto: "Elaboração e revisão da Carta Educativa do município.",
  },
];

export function Territorio() {
  return (
    <section
      id="territorio"
      aria-label="A gestão educativa num concelho"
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
