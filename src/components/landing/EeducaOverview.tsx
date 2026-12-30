import Link from "next/link";
import type { Eeduca } from "@/lib/content/types";
import { FilmeEeduca } from "@/components/site/FilmeEeduca";
import { pagina, titulo2 } from "@/components/site/estilos";

const SUBPAGE_HREF: Record<string, string> = {
  geral: "/e-educa",
  colegios: "/e-educa/colegios",
  municipios: "/e-educa/municipios",
};

/** O título da secção já diz e@educa®: na lista fica só a versão. */
const versao = (tituloCompleto: string) => tituloCompleto.replace(/^e@educa®?\s*/i, "") || "O portal";

export function EeducaOverview({ eeduca }: { eeduca: Eeduca[] }) {
  return (
    <section id="eeduca" className="escuro bg-brand-900 py-20 text-white lg:py-32">
      <div className={pagina}>
        <div className="grid gap-5 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-20">
          <h2 className={titulo2}>e@educa®, o portal de gestão educativa</h2>
          <p className="max-w-[56ch] text-pretty text-lg leading-[1.6] text-brand-200">
            Aplicação web para autarquias e colégios, sem custos de instalação nem limite de utilizadores.
          </p>
        </div>

        <div className="mt-12">
          <FilmeEeduca />
        </div>

        <ul className="mt-14 border-t border-white/15">
          {eeduca.map((item) => (
            <li key={item.slug} className="border-b border-white/15">
              <Link
                href={SUBPAGE_HREF[item.slug] ?? "/e-educa"}
                className="group grid gap-2 py-6 lg:grid-cols-[5fr_7fr] lg:gap-20"
              >
                <h3 className="text-xl font-medium decoration-brand-400 decoration-1 underline-offset-4 group-hover:underline">
                  {versao(item.titulo)}
                </h3>
                <p className="max-w-[65ch] text-pretty text-base leading-relaxed text-brand-200">{item.resumo}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
