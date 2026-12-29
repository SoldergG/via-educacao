import Image from "next/image";
import Link from "next/link";
import type { Eeduca } from "@/lib/content/types";
import { botaoPrincipal, pagina } from "@/components/site/estilos";
import { PageHeader } from "./PageHeader";

const VERSOES = [
  { slug: "geral", label: "O portal", href: "/e-educa" },
  { slug: "municipios", label: "Municípios", href: "/e-educa/municipios" },
  { slug: "colegios", label: "Colégios", href: "/e-educa/colegios" },
];

export function EeducaDetail({ eeduca, children }: { eeduca: Eeduca; children?: React.ReactNode }) {
  return (
    <>
      <PageHeader titulo={eeduca.titulo} intro={eeduca.resumo} />
      <nav aria-label="Versões do e@educa®" className="border-b border-border">
        <ul className={`${pagina} flex gap-6 sm:gap-8`}>
          {VERSOES.map((v) => (
            <li key={v.slug}>
              <Link
                href={v.href}
                aria-current={v.slug === eeduca.slug ? "page" : undefined}
                className="-mb-px flex h-14 items-center border-b-2 border-transparent text-base text-ink-muted transition-colors duration-150 hover:text-ink aria-[current=page]:border-brand-600 aria-[current=page]:font-medium aria-[current=page]:text-ink"
              >
                {v.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
      <section className="py-16 lg:py-24">
        <div className={`${pagina} grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20`}>
          <div>
            <h2 className="text-2xl font-medium">O que inclui</h2>
            <ul className="mt-6 border-t border-border">
              {eeduca.pontos.map((ponto) => (
                <li key={ponto} className="text-pretty border-b border-border py-4 text-lg leading-snug">
                  {ponto}
                </li>
              ))}
            </ul>
          </div>
          {/* Material original da marca: mostra-se inteiro, sem corte. */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Image
              src={eeduca.imageSrc}
              alt={eeduca.imageAlt}
              width={480}
              height={640}
              sizes="(min-width: 1024px) 480px, 80vw"
              className="mx-auto h-auto max-h-[36rem] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      </section>
      <section className="bg-surface">
        <div className={`${pagina} flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between`}>
          <h2 className="max-w-[24ch] text-balance text-[1.75rem] font-medium leading-[1.15]">
            Fale connosco sobre o e@educa® no seu concelho ou colégio
          </h2>
          <Link href="/#pedido-contacto" className={`${botaoPrincipal} shrink-0`}>
            Pedido de contacto
          </Link>
        </div>
      </section>
    </>
  );
}
