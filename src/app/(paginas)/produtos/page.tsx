import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/landing/PageHeader";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Produtos — Via Educação",
  description: "GCP&, VER+, Portal Ei! e S+GO: ferramentas de gestão.",
};

const PRODUTOS = [
  {
    id: "gcp",
    logo: "/produtos/gcp.svg",
    nome: "GCP& - Gestão de Contratação Pública",
    area: "",
    texto:
      "Gestão de contratação pública num só sítio: acompanhamento de procedimentos e prazos, preparação de propostas e contacto com as entidades.",
  },
  {
    id: "ver-mais",
    logo: "/produtos/ver-mais.svg",
    nome: "VER+",
    area: "Equipas em espaços culturais",
    texto: "Planeamento de equipas, com agenda por pessoa, local e dia, escalas de serviço e relatórios.",
  },
  {
    id: "portal-ei",
    logo: "/produtos/portal-ei.svg",
    nome: "Portal Ei!",
    area: "Recursos humanos",
    texto:
      "O ciclo completo do colaborador, da candidatura ao registo de horas e faltas, com os processos automatizados.",
  },
  {
    id: "s-go",
    logo: "/produtos/s-go.png",
    nome: "S+GO",
    area: "Assistência a banhistas",
    texto:
      "Gestão das operações de nadadores-salvadores, com registos no local, mesmo sem rede, e controlo de equipamentos.",
  },
];

export default function ProdutosPage() {
  return (
    <>
      <PageHeader titulo="Produtos" intro="Quatro ferramentas de gestão para o trabalho de todos os dias." />
      <ul className={`${pagina} py-4 lg:py-8`}>
        {PRODUTOS.map((produto) => (
          <li
            key={produto.id}
            id={produto.id}
            className="grid scroll-mt-24 gap-4 border-b border-border py-12 last:border-b-0 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-16"
          >
            <div className="flex items-center gap-5 lg:self-start">
              <Image src={produto.logo} alt="" width={72} height={72} className="size-[72px] shrink-0 rounded-2xl" />
              <div>
                <h2 className="text-[1.75rem] font-medium leading-[1.15] sm:text-[2rem]">{produto.nome}</h2>
                {produto.area && <p className="mt-2 text-base text-brand-700">{produto.area}</p>}
              </div>
            </div>
            <div>
              <p className="max-w-[65ch] text-pretty text-lg leading-[1.65]">{produto.texto}</p>
              {/* Sem som: não há falas a legendar. */}
              <video
                controls
                playsInline
                preload="none"
                width={1920}
                height={1080}
                poster={`/produtos/videos/${produto.id}.jpg`}
                aria-label={`Vídeo de apresentação: ${produto.nome}`}
                className="mt-6 aspect-video h-auto w-full max-w-sm rounded-xl border border-border"
              >
                <source src={`/produtos/videos/${produto.id}.mp4`} type="video/mp4" />
              </video>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
