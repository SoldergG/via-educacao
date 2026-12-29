import Image from "next/image";
import Link from "next/link";
import { corpo, pagina, titulo2 } from "@/components/site/estilos";

const SERVICOS = [
  {
    titulo: "Portal e@educa®",
    descricao:
      "Plataforma de gestão educativa para autarquias e colégios: refeições, transportes, AEC e comunicação com as famílias.",
    href: "/e-educa",
  },
  {
    titulo: "Cartas Educativas e PEM",
    descricao:
      "Elaboração e revisão de cartas educativas e projetos educativos municipais, com base em diagnóstico e dados do território.",
    href: "/cartas-educativas",
  },
  {
    titulo: "Formação",
    descricao:
      "Ações de formação para profissionais de educação, autarquias e agrupamentos, adaptadas às necessidades de cada equipa.",
    href: "/formacao",
  },
  {
    titulo: "Consultoria e AEC",
    descricao:
      "Apoio na gestão de atividades de enriquecimento curricular e outros serviços de consultoria educativa à medida.",
    href: "/outros-servicos",
  },
  {
    titulo: "Certificações",
    descricao:
      "Entidade certificada, com acompanhamento em processos de certificação e garantia de qualidade dos serviços.",
    href: "/certificacoes",
  },
  {
    titulo: "Seminários e eventos",
    descricao:
      "Organização de congressos, seminários e eventos que juntam a comunidade educativa em torno de temas atuais.",
    href: "/seminarios",
  },
];

export function Servicos({ imagem }: { imagem?: { src: string; alt: string } }) {
  return (
    <section id="servicos" className="py-20 lg:py-32">
      <div className={`${pagina} grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={titulo2}>Consultoria educativa, do diagnóstico ao terreno</h2>
          <p className={`${corpo} mt-5 max-w-[42ch]`}>
            Trabalhamos com autarquias, colégios e agrupamentos na gestão da educação.
          </p>
          {imagem && (
            <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src={imagem.src}
                alt={imagem.alt}
                fill
                sizes="(min-width: 1024px) 480px, 92vw"
                className="object-cover"
              />
            </div>
          )}
        </div>

        <ul className="border-t border-border">
          {SERVICOS.map((servico) => (
            <li key={servico.href} className="border-b border-border">
              <Link
                href={servico.href}
                className="group grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
              >
                <h3 className="text-xl font-medium leading-snug decoration-brand-400 decoration-1 underline-offset-4 transition-colors duration-150 group-hover:text-brand-700 group-hover:underline">
                  {servico.titulo}
                </h3>
                <p className="text-pretty text-base leading-relaxed text-ink-muted">{servico.descricao}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
