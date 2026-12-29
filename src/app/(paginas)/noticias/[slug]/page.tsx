import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoticiaBySlug } from "@/lib/content/queries";
import { ligacao, pagina } from "@/components/site/estilos";

export const revalidate = 60;

const URL_PATTERN = /(https?:\/\/[^\s)]+)/;

function linkifyParagraph(texto: string, keyPrefix: string) {
  const partes = texto.split(URL_PATTERN);
  return partes.map((parte, i) =>
    URL_PATTERN.test(parte) ? (
      <a
        key={`${keyPrefix}-${i}`}
        href={parte}
        target="_blank"
        rel="noopener noreferrer"
        className={`${ligacao} break-words`}
      >
        {parte}
      </a>
    ) : (
      <span key={`${keyPrefix}-${i}`}>{parte}</span>
    )
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await getNoticiaBySlug(slug);
  if (!noticia) return {};
  return {
    title: `${noticia.titulo} — Via Educação`,
    description: noticia.resumo,
  };
}

export default async function NoticiaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const noticia = await getNoticiaBySlug(slug);
  if (!noticia) notFound();

  const paragrafos = noticia.corpo.split("\n\n").filter(Boolean);

  return (
    <article className={`${pagina} py-12 lg:py-20`}>
      <div className="mx-auto max-w-[44rem] [overflow-wrap:anywhere]">
        <Link href="/noticias" className={ligacao}>
          Todas as notícias
        </Link>
        <h1 className="mt-8 text-balance text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[2.75rem]">
          {noticia.titulo}
        </h1>
        <p className="mt-4 text-base text-ink-muted">{noticia.dataNoticia}</p>

        {noticia.imageSrc && (
          <Image
            src={noticia.imageSrc}
            alt={noticia.imageAlt ?? noticia.titulo}
            width={704}
            height={470}
            sizes="(min-width: 768px) 704px, 92vw"
            className="mt-10 h-auto max-h-[40rem] w-auto max-w-full rounded-lg"
          />
        )}

        <div className="mt-10 space-y-5 text-pretty text-lg leading-[1.7]">
          {paragrafos.map((paragrafo, i) => (
            <p key={i}>{linkifyParagraph(paragrafo, `p${i}`)}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
