import Image from "next/image";
import type { Metadata } from "next";
import { getCertificacao } from "@/lib/content/queries";
import { PageHeader } from "@/components/landing/PageHeader";
import { ligacao, pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Certificações — Via Educação",
  description: "Certificação PME da Via Educação, atribuída pelo IAPMEI.",
};

export default async function CertificacoesPage() {
  const certificacao = await getCertificacao();

  return (
    <>
      <PageHeader titulo="Certificações" />
      <section className="py-16 lg:py-24">
        <div className={`${pagina} grid gap-10 md:grid-cols-[14rem_1fr] md:gap-16`}>
          <div className="relative h-40 w-40 md:h-56 md:w-56">
            <Image
              src={certificacao.imageSrc}
              alt={certificacao.imageAlt}
              fill
              sizes="224px"
              className="object-contain object-left-top"
            />
          </div>
          <div className="max-w-[65ch]">
            <p className="text-pretty text-lg leading-[1.65]">{certificacao.texto}</p>
            {certificacao.pdfUrl && (
              <a
                href={certificacao.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ligacao} mt-6 inline-block text-lg`}
              >
                Ver certificado (PDF)
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
