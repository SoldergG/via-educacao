import Link from "next/link";
import { MosaicMark } from "./LogoMark";
import { pagina } from "@/components/site/estilos";

const GRUPOS = [
  {
    titulo: "e@educa®",
    links: [
      { label: "O portal", href: "/e-educa" },
      { label: "Municípios", href: "/e-educa/municipios" },
      { label: "Colégios", href: "/e-educa/colegios" },
    ],
  },
  {
    titulo: "Serviços",
    links: [
      { label: "Cartas Educativas", href: "/cartas-educativas" },
      { label: "Formação", href: "/formacao" },
      { label: "Seminários e eventos", href: "/seminarios" },
      { label: "Outros serviços", href: "/outros-servicos" },
    ],
  },
  {
    titulo: "Empresa",
    links: [
      { label: "Abordagem", href: "/#abordagem" },
      { label: "Sobre", href: "/#sobre" },
      { label: "Notícias", href: "/noticias" },
      { label: "Certificações", href: "/certificacoes" },
      { label: "Recrutamento", href: "/recrutamento" },
      { label: "Contactos", href: "/#contactos" },
    ],
  },
];

const link = "text-brand-200 transition-colors duration-150 hover:text-white";

export function Footer({ facebookUrl }: { facebookUrl: string }) {
  return (
    <footer className="escuro bg-brand-900 text-white">
      <div className={`${pagina} grid gap-12 py-16 lg:grid-cols-[5fr_7fr] lg:gap-20`}>
        <div>
          <span className="inline-flex items-center gap-3 rounded-md bg-white px-3 py-2.5 text-ink">
            <MosaicMark size={26} />
            <span className="text-[1.05rem] font-semibold">Via Educação</span>
          </span>
          <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-brand-200">
            Consultoria e gestão educativa para autarquias e colégios em Portugal.
          </p>
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className={`${link} mt-4 inline-block py-1 text-base underline underline-offset-4`}>
            Facebook
          </a>
        </div>

        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {GRUPOS.map((grupo) => (
            <div key={grupo.titulo}>
              <h2 className="text-base font-medium">{grupo.titulo}</h2>
              <ul className="mt-3">
                {grupo.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`${link} inline-block py-1.5 text-base`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/15">
        <p className={`${pagina} py-6 text-sm text-brand-200`}>
          © {new Date().getFullYear()} Via Educação. Todos os direitos reservados. Marca do grupo{" "}
          <a
            href="https://www.espalhaideias.pt"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors duration-150 hover:text-white"
          >
            Espalha Ideias
          </a>
        </p>
      </div>
    </footer>
  );
}
