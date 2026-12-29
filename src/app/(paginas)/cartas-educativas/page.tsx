import Image from "next/image";
import type { Metadata } from "next";
import { getCartasEducativas } from "@/lib/content/queries";
import { PageHeader } from "@/components/landing/PageHeader";
import { botaoPrincipal, pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Elaboração de Cartas Educativas e Projeto Educativo Municipal — Via Educação",
  description:
    "Serviço de consultoria da Via Educação para apoiar municípios na elaboração de Cartas Educativas e do Projeto Educativo Municipal.",
};

export default async function CartasEducativasPage() {
  const content = await getCartasEducativas();

  const servicos = [
    { label: content.cartaCtaLabel, href: content.cartaCtaHref, imagem: content.cartaImageSrc },
    { label: content.pemCtaLabel, href: content.pemCtaHref, imagem: content.pemImageSrc },
  ];

  return (
    <>
      <PageHeader titulo={content.titulo} intro={content.texto} />
      <div className="relative aspect-[4/3] bg-brand-100 sm:aspect-[21/9]">
        <Image
          src="/media/carta.jpg"
          alt="Maqueta de um concelho vista de cima, com as áreas de influência de cada escola em tons de verde"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <section className="py-16 lg:py-24">
        <div className={`${pagina} grid gap-12 sm:grid-cols-2 lg:gap-20`}>
          {servicos.map((servico) => (
            <div key={servico.label}>
              <div className="relative h-64 lg:h-80">
                <Image
                  src={servico.imagem}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 560px, 92vw"
                  className="object-contain object-left-bottom"
                />
              </div>
              <h2 className="mt-8 text-2xl font-medium">{servico.label}</h2>
              <a href={servico.href} className={`${botaoPrincipal} mt-5`}>
                Pedir informações
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
