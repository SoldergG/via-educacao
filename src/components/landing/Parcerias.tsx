import Image from "next/image";
import type { Parceria } from "@/lib/content/types";
import { pagina } from "@/components/site/estilos";

function Logotipo({ parceria }: { parceria: Parceria }) {
  return <Image src={parceria.imageSrc} alt={parceria.imageAlt} fill sizes="200px" className="object-contain" />;
}

export function Parcerias({ parcerias }: { parcerias: Parceria[] }) {
  return (
    <section id="parcerias" className="pb-20 lg:pb-32">
      <div className={`${pagina} grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12`}>
        <div>
          <h2 className="text-2xl font-medium">Parcerias</h2>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            Marcas e organizações com quem trabalhamos em rede.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {parcerias.map((parceria) => (
            <li key={parceria.id}>
              {parceria.href ? (
                <a
                  href={parceria.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-16 transition-opacity duration-150 hover:opacity-70"
                >
                  <Logotipo parceria={parceria} />
                </a>
              ) : (
                <div className="relative h-16">
                  <Logotipo parceria={parceria} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
