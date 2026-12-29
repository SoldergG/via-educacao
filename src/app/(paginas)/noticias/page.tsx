import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getNoticias } from "@/lib/content/queries";
import { PageHeader } from "@/components/landing/PageHeader";
import { pagina } from "@/components/site/estilos";

export const metadata: Metadata = {
  title: "Notícias — Via Educação",
  description: "Arquivo de comunicados e novidades da Via Educação.",
};

export default async function NoticiasPage() {
  const noticias = await getNoticias();

  return (
    <>
      <PageHeader titulo="Notícias" intro="Arquivo de comunicados e novidades da Via Educação." />
      <section className="py-10 lg:py-16">
        <ul className={pagina}>
          {noticias.map((noticia) => (
            <li key={noticia.slug} className="border-b border-border last:border-b-0">
              <Link
                href={`/noticias/${noticia.slug}`}
                className="group grid gap-4 py-8 sm:grid-cols-[1fr_10rem] sm:gap-10 lg:grid-cols-[12rem_1fr_12rem]"
              >
                <p className="text-base text-ink-muted sm:col-span-2 lg:col-span-1">{noticia.dataNoticia}</p>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <h2 className="max-w-[32ch] text-balance text-xl font-medium leading-snug decoration-brand-400 decoration-1 underline-offset-4 transition-colors duration-150 group-hover:text-brand-700 group-hover:underline sm:text-2xl">
                    {noticia.titulo}
                  </h2>
                  <p className="mt-2 line-clamp-3 max-w-[65ch] text-pretty text-base leading-relaxed text-ink-muted">
                    {noticia.resumo}
                  </p>
                </div>
                {noticia.imageSrc && (
                  <div className="relative hidden h-28 sm:block">
                    <Image
                      src={noticia.imageSrc}
                      alt=""
                      fill
                      sizes="192px"
                      className="object-contain object-right-top"
                    />
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
