import { pagina } from "@/components/site/estilos";

export function PageHeader({ titulo, intro }: { titulo: string; intro?: string }) {
  return (
    <div className="bg-surface">
      <div className={`${pagina} grid gap-6 py-14 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20 lg:py-20`}>
        <h1 className="text-balance text-[2.375rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
          {titulo}
        </h1>
        {intro && <p className="max-w-[60ch] text-pretty text-lg leading-[1.6] text-ink-muted">{intro}</p>}
      </div>
    </div>
  );
}
