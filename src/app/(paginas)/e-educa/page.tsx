import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getEeducaBySlug } from "@/lib/content/queries";
import { EeducaDetail } from "@/components/landing/EeducaDetail";
import { FilmeEeduca } from "@/components/site/FilmeEeduca";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "E@Educa — Via Educação",
  description: "Portal e@educa®: gestão educativa inovadora para autarquias e colégios.",
};

export default async function EeducaGeralPage() {
  const eeduca = await getEeducaBySlug("geral");
  if (!eeduca) notFound();
  return (
    <EeducaDetail eeduca={eeduca}>
      <section aria-label="Filme do e@educa®" className="escuro bg-brand-900 py-10 text-white lg:py-16">
        <div className={pagina}>
          <FilmeEeduca />
        </div>
      </section>
    </EeducaDetail>
  );
}
