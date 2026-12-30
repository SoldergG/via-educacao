import type { Hero as HeroContent } from "@/lib/content/types";
import { VideoAmbiente } from "@/components/site/VideoAmbiente";
import { botaoPrincipal, botaoSecundario, pagina } from "@/components/site/estilos";

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-[#dfecdf] md:min-h-[max(640px,min(calc(100svh-72px),900px))]"
    >
      <div className={`${pagina} relative z-10 pt-12 md:pt-[clamp(40px,8vh,88px)]`}>
        <div className="entrada max-w-[41rem]">
          <p className="text-base text-ink-muted">{content.kicker}</p>
          <h1 className="mt-3 text-balance text-[2.625rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-[3.25rem] xl:text-[4.25rem]">
            {content.headline}
          </h1>
          <p className="mt-5 max-w-[34rem] text-pretty text-lg leading-[1.55] text-ink/80">
            {content.subheadline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={content.ctaHref} className={botaoPrincipal}>
              {content.ctaLabel}
            </a>
            <a href="#servicos" className={botaoSecundario}>
              Ver serviços
            </a>
          </div>
        </div>
      </div>

      {/* No telemóvel a maqueta fica por baixo do texto; em ecrã largo ocupa o topo inteiro. */}
      <div className="relative -mt-16 aspect-[9/10] w-full [mask-image:linear-gradient(transparent_18%,#000_48%)] md:absolute md:inset-0 md:mt-0 md:aspect-auto md:[mask-image:none]">
        <picture>
          <source media="(max-width: 767px)" srcSet="/media/topo-movel.jpg" />
          {/* <img> simples: a imagem muda conforme o ecrã */}
          <img
            src="/media/topo.jpg"
            alt="Maqueta de um concelho em blocos brancos, com escolas, refeitórios e câmara municipal a verde"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[70%_100%]"
          />
        </picture>
        <VideoAmbiente
          src="/media/topo.mp4"
          srcMovel="/media/topo-movel.mp4"
          className="absolute inset-0 h-full w-full object-cover object-[70%_100%]"
          classeBotao="bottom-6 right-5 sm:right-8"
        />
      </div>
    </section>
  );
}
