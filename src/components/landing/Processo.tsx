import { pagina, titulo2 } from "@/components/site/estilos";

/**
 * As quatro fases são as quatro colunas do logótipo: cada uma assenta na
 * anterior e acrescenta um quadrado. Cores de baixo para cima.
 */
const PASSOS = [
  {
    titulo: "Diagnóstico",
    descricao:
      "Ouvimos e analisamos o contexto educativo, os dados e as necessidades do território ou da instituição.",
    quadrados: ["#c3e0d7"],
  },
  {
    titulo: "Estratégia",
    descricao: "Desenhamos um plano à medida, com objetivos, prioridades e indicadores definidos.",
    quadrados: ["#a9d3c7", "#73baa8"],
  },
  {
    titulo: "Implementação",
    descricao:
      "Levamos as soluções ao terreno, com ferramentas, formação e processos, e acompanhamos de perto.",
    quadrados: ["#73baa8", "#24a58c", "#008d6a"],
  },
  {
    titulo: "Acompanhamento",
    descricao: "Medimos resultados e ajustamos ao longo do tempo.",
    quadrados: ["#24a58c", "#008d6a", "#00795a", "#0e5240"],
  },
];

export function Processo() {
  return (
    <section id="abordagem" className="bg-surface py-20 lg:py-32">
      <div className={pagina}>
        <h2 className={`${titulo2} max-w-[18ch]`}>Um método em quatro fases, cada uma assente na anterior</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4 lg:gap-2">
          {PASSOS.map((passo) => (
            <li key={passo.titulo} className="flex flex-col lg:justify-end">
              <div aria-hidden="true" className="flex gap-1 lg:flex-col-reverse lg:gap-2">
                {passo.quadrados.map((cor) => (
                  <span
                    key={cor}
                    className="h-10 w-10 rounded-[4px] lg:h-20 lg:w-full"
                    style={{ backgroundColor: cor }}
                  />
                ))}
              </div>
              <div className="lg:min-h-[10.5rem] lg:pr-6">
                <h3 className="mt-5 text-xl font-medium">{passo.titulo}</h3>
                <p className="mt-2 max-w-[40ch] text-pretty text-base leading-relaxed text-ink-muted">
                  {passo.descricao}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
