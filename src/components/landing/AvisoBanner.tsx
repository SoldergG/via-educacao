import Image from "next/image";
import type { Aviso } from "@/lib/content/types";
import { ligacao, pagina } from "@/components/site/estilos";

/**
 * Bloco editável para o "Em destaque" da home — o admin liga/desliga
 * em /admin/hero-aviso.
 */
export function AvisoBanner({ aviso }: { aviso: Aviso }) {
  if (!aviso.ativo) return null;

  return (
    <section aria-label="Em destaque" className="border-b border-border">
      <div className={`${pagina} flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:gap-8`}>
        {aviso.imageSrc && (
          <div className="relative aspect-[8/5] w-40 shrink-0 overflow-hidden rounded-md">
            <Image src={aviso.imageSrc} alt={aviso.imageAlt} fill sizes="160px" className="object-cover" />
          </div>
        )}
        <div className="flex-1">
          <h2 className="text-xl font-medium">{aviso.titulo}</h2>
          <p className="mt-1 max-w-[65ch] text-base leading-relaxed text-ink-muted">{aviso.texto}</p>
        </div>
        {aviso.linkHref && (
          <a
            href={aviso.linkHref}
            target={aviso.linkHref.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className={`${ligacao} shrink-0`}
          >
            {aviso.linkLabel}
          </a>
        )}
      </div>
    </section>
  );
}
