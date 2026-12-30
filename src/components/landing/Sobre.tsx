import Image from "next/image";
import type { Sobre as SobreContent } from "@/lib/content/types";
import { corpo, pagina, titulo2 } from "@/components/site/estilos";

export function Sobre({ content }: { content: SobreContent }) {
  return (
    <section id="sobre" className="py-20 lg:py-32">
      <div className={pagina}>
        <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-[30rem]">
            <Image
              src={content.imageSrc}
              alt={content.imageAlt}
              fill
              sizes="(min-width: 1024px) 680px, 92vw"
              className="object-cover object-[80%_50%]"
            />
          </div>
          <div className="lg:py-4">
            <h2 className={titulo2}>{content.titulo}</h2>
            <p className="mt-2 text-lg text-ink-muted">Desde {content.anoFundacao}</p>
            <p className={`${corpo} mt-6`}>{content.textoIntro}</p>
            <p className={`${corpo} mt-4`}>{content.textoMissao}</p>
          </div>
        </div>
        {content.pontos.length > 0 && (
          <ul className="mt-12 grid gap-x-8 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {content.pontos.map((ponto) => (
              <li
                key={ponto}
                className="text-pretty border-b border-border py-5 text-base font-medium leading-snug lg:border-b-0"
              >
                {ponto}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
