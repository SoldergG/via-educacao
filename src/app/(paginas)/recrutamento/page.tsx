import type { Metadata } from "next";
import { PageHeader } from "@/components/landing/PageHeader";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Recrutamento — Via Educação",
  description: "Candidaturas à equipa da Via Educação.",
};

export default function RecrutamentoPage() {
  return (
    <>
      <PageHeader
        titulo="Recrutamento"
        intro="Se tem interesse em fazer parte da equipa da Via Educação, candidate-se. Os dados são confidenciais e de uso apenas interno."
      />
      <section className="py-16 lg:py-24">
        <div className={pagina}>
          <div className="max-w-[45rem]">
            <p className="text-pretty text-lg leading-[1.65]">
              As candidaturas espontâneas são feitas no Portal Ei!, a plataforma de recrutamento do grupo.
            </p>
            <a
              href="https://portalei.espalhaideias.pt/?candidatura=espontanea"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center rounded-md bg-brand-900 px-6 text-base font-medium text-white transition-colors duration-150 hover:bg-brand-700"
            >
              Fazer candidatura espontânea
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
