import type { Metadata } from "next";
import { PageHeader } from "@/components/landing/PageHeader";
import { PedidoForm } from "@/components/landing/PedidoForm";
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
        intro="Se tem interesse em fazer parte da equipa da Via Educação, envie-nos a sua candidatura. Os dados são confidenciais e de uso apenas interno."
      />
      <section className="py-16 lg:py-24">
        <div className={pagina}>
          <div className="max-w-[45rem]">
            <PedidoForm
              tipo="recrutamento"
              entidadeLabel="Área de formação"
              mensagemLabel="Apresentação (ou ligação para o CV ou LinkedIn)"
              successMessage="Candidatura enviada. Obrigado pelo interesse, entraremos em contacto se houver uma oportunidade compatível."
              submitLabel="Enviar candidatura"
            />
          </div>
        </div>
      </section>
    </>
  );
}
