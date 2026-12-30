import type { Metadata } from "next";
import { PageHeader } from "@/components/landing/PageHeader";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Produtos — Via Educação",
  description: "GCP&, VER+, Portal Ei! e S+GO: ferramentas de gestão.",
};

const PRODUTOS = [
  {
    id: "gcp",
    nome: "GCP&",
    area: "Concursos públicos",
    texto:
      "Gestão de concursos públicos num só sítio: acompanhamento de procedimentos e prazos, preparação de propostas e contacto com as entidades.",
  },
  {
    id: "ver-mais",
    nome: "VER+",
    area: "Equipas em espaços culturais",
    texto: "Planeamento de equipas, com agenda por pessoa, local e dia, escalas de serviço e relatórios.",
  },
  {
    id: "portal-ei",
    nome: "Portal Ei!",
    area: "Recursos humanos",
    texto:
      "O ciclo completo do colaborador, da candidatura ao registo de horas e faltas, com os processos automatizados.",
  },
  {
    id: "s-go",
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
            <div>
              <h2 className="text-[1.75rem] font-medium leading-[1.15] sm:text-[2rem]">{produto.nome}</h2>
              <p className="mt-2 text-base text-brand-700">{produto.area}</p>
            </div>
            <p className="max-w-[65ch] text-pretty text-lg leading-[1.65]">{produto.texto}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
