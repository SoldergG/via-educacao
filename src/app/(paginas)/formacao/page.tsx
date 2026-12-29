import type { Metadata } from "next";
import { PageHeader } from "@/components/landing/PageHeader";
import { PedidoForm } from "@/components/landing/PedidoForm";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Formação — Via Educação",
  description: "Registe o seu interesse nas ações de formação da Via Educação.",
};

export default function FormacaoPage() {
  return (
    <>
      <PageHeader
        titulo="Formação"
        intro="Registe o seu interesse para receber o nosso programa de formação."
      />
      <section className="py-16 lg:py-24">
        <div className={pagina}>
          <div className="max-w-[45rem]">
            <PedidoForm
              tipo="formacao"
              entidadeLabel="Entidade ou instituição"
              mensagemLabel="Observações"
              successMessage="Inscrição enviada. Entraremos em contacto assim que o programa estiver disponível."
              submitLabel="Registar interesse"
            />
          </div>
        </div>
      </section>
    </>
  );
}
