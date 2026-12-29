import Image from "next/image";
import type { Metadata } from "next";
import { getSeminarios } from "@/lib/content/queries";
import { PageHeader } from "@/components/landing/PageHeader";
import { VideoYoutube } from "@/components/site/VideoYoutube";
import { ligacao, pagina } from "@/components/site/estilos";

const MEDIA =
  "https://bvhlvxaoeiiijokdldep.supabase.co/storage/v1/object/public/site-media/viaeducacao";

/** Vídeos públicos no YouTube: um do canal da Via Educação, outro do da Espalha Ideias. */
const VIDEOS = [
  {
    id: "b6FsMtjdb6M",
    titulo: "Reportagem LIE 2016",
    imagem: `${MEDIA}/noticias/l-i-e-lisbon-invites-education.jpg`,
  },
  {
    id: "bxfXRUgmF-o",
    titulo: "Seminário “Escola a tempo inteiro: passado, presente, que futuro?”",
    imagem: `${MEDIA}/hero/dsc0112.jpg`,
  },
];

export const metadata: Metadata = {
  title: "Seminários & Eventos — Via Educação",
  description: "Congressos, seminários e eventos da Via Educação.",
};

export default async function SeminariosPage() {
  const seminarios = await getSeminarios();

  return (
    <>
      <PageHeader
        titulo="Seminários e eventos"
        intro="Congressos, seminários e eventos organizados pela Via Educação ou com a nossa participação."
      />
      <section aria-label="Vídeos" className="pt-16 lg:pt-24">
        <div className={`${pagina} grid gap-10 lg:grid-cols-2 lg:gap-8`}>
          {VIDEOS.map((video) => (
            <div key={video.id}>
              <VideoYoutube {...video} />
              <h2 className="mt-4 max-w-[36ch] text-balance text-xl font-medium leading-snug">{video.titulo}</h2>
            </div>
          ))}
        </div>
      </section>
      <section aria-label="Eventos" className="py-10 lg:py-16">
        <ul className={pagina}>
          {seminarios.map((seminario) => (
            <li
              key={seminario.id}
              className="grid gap-6 border-b border-border py-10 last:border-b-0 md:grid-cols-[1fr_16rem] md:gap-12"
            >
              <div className="max-w-[65ch]">
                {seminario.dataEvento && <p className="text-base text-ink-muted">{seminario.dataEvento}</p>}
                <h2 className="mt-1 text-balance text-2xl font-medium leading-snug">{seminario.titulo}</h2>
                <p className="mt-3 text-pretty text-lg leading-[1.6] text-ink-muted">{seminario.descricao}</p>
                {seminario.pdfUrl && (
                  <a
                    href={seminario.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${ligacao} mt-4 inline-block`}
                  >
                    Ver programa (PDF)
                  </a>
                )}
              </div>
              {seminario.imageSrc && (
                <Image
                  src={seminario.imageSrc}
                  alt={seminario.imageAlt}
                  width={256}
                  height={192}
                  sizes="256px"
                  className="h-auto w-64 rounded-md"
                />
              )}
            </li>
          ))}
          {seminarios.length === 0 && (
            <li className="py-10 text-lg text-ink-muted">Sem eventos publicados de momento.</li>
          )}
        </ul>
      </section>
    </>
  );
}
