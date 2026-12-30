import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getNoticias } from "@/lib/content/queries";
import type { NoticiaResumo } from "@/lib/content/types";
import { PageHeader } from "@/components/landing/PageHeader";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Notícias — Via Educação",
  description: "Arquivo de comunicados e novidades da Via Educação.",
};

/** As notícias deste ano em diante contam como atuais. */
const ANO_ATUAIS = 2017;

/** A data vem formatada ("17 de março de 2022"): o ano são os últimos quatro algarismos. */
const atual = (noticia: NoticiaResumo) => Number(noticia.dataNoticia.slice(-4)) >= ANO_ATUAIS;

function Item({ noticia }: { noticia: NoticiaResumo }) {
  return (
    <li className="border-b border-border last:border-b-0">
      <Link
        href={`/noticias/${noticia.slug}`}
        className="group grid gap-4 py-8 sm:grid-cols-[1fr_10rem] sm:gap-10 lg:grid-cols-[12rem_1fr_12rem]"
      >
        <p className="text-base text-ink-muted sm:col-span-2 lg:col-span-1">{noticia.dataNoticia}</p>
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <h3 className="max-w-[32ch] text-balance text-xl font-medium leading-snug decoration-brand-400 decoration-1 underline-offset-4 transition-colors duration-150 group-hover:text-brand-700 group-hover:underline sm:text-2xl">
            {noticia.titulo}
          </h3>
          <p className="mt-2 line-clamp-3 max-w-[65ch] text-pretty text-base leading-relaxed text-ink-muted">
            {noticia.resumo}
          </p>
        </div>
        {noticia.imageSrc && (
          <div className="relative hidden h-28 sm:block">
            <Image src={noticia.imageSrc} alt="" fill sizes="192px" className="object-contain object-right-top" />
          </div>
        )}
      </Link>
    </li>
  );
}

export default async function NoticiasPage() {
  const noticias = await getNoticias();
  const grupos = [
    { titulo: "Notícias atuais", noticias: noticias.filter(atual) },
    { titulo: "Notícias antigas", noticias: noticias.filter((n) => !atual(n)) },
  ].filter((grupo) => grupo.noticias.length > 0);

  return (
    <>
      <PageHeader titulo="Notícias" intro="Arquivo de comunicados e novidades da Via Educação." />
      {grupos.map((grupo) => (
        <section key={grupo.titulo} className="py-8 lg:py-12">
          <div className={pagina}>
            <h2 className="border-b border-border pb-4 text-[1.75rem] font-medium sm:text-[2rem]">{grupo.titulo}</h2>
            <ul>
              {grupo.noticias.map((noticia) => (
                <Item key={noticia.slug} noticia={noticia} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
