import Image from "next/image";
import type { Metadata } from "next";
import { getOutrosServicos } from "@/lib/content/queries";
import { PageHeader } from "@/components/landing/PageHeader";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Outros Serviços — Via Educação",
  description: "Edição \"A minha escola…\" e consultoria no âmbito das AEC, CAF e AAAF e da contratação pública.",
};

export default async function OutrosServicosPage() {
  const servicos = await getOutrosServicos();

  return (
    <>
      <PageHeader titulo="Outros serviços" />
      <div className={pagina}>
        {servicos.map((servico) => (
          <section
            key={servico.slug}
            className="grid gap-8 border-b border-border py-16 last:border-b-0 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-24"
          >
            <div>
              <h2 className="text-balance text-[1.75rem] font-medium leading-[1.15] sm:text-[2rem]">
                {servico.titulo}
              </h2>
              {servico.imageSrc && (
                <Image
                  src={servico.imageSrc}
                  alt={servico.imageAlt}
                  width={480}
                  height={360}
                  sizes="(min-width: 1024px) 480px, 92vw"
                  className="mt-8 h-auto max-h-96 w-auto max-w-full object-contain"
                />
              )}
            </div>
            <div className="max-w-[65ch]">
              <p className="text-pretty text-lg leading-[1.65]">{servico.texto}</p>
              {servico.pontos.length > 0 && (
                <ul className="mt-8 border-t border-border">
                  {servico.pontos.map((ponto) => (
                    <li key={ponto} className="text-pretty border-b border-border py-4 text-base leading-snug">
                      {ponto}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
        {/* Fixo no código: a base de dados só admite os dois serviços acima. */}
        <section className="border-t border-border py-16 lg:py-24">
          <h2 className="max-w-[32ch] text-balance text-[1.75rem] font-medium leading-[1.15] sm:text-[2rem]">
            Consultoria no âmbito da contratação pública (entidades públicas e privadas)
          </h2>
        </section>
      </div>
    </>
  );
}
