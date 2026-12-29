import type { Contacto as ContactoContent } from "@/lib/content/types";
import { corpo, ligacao, pagina, titulo2 } from "@/components/site/estilos";
import { PedidoForm } from "./PedidoForm";

export function Contacto({ content }: { content: ContactoContent }) {
  return (
    <section id="contactos" className="bg-surface py-20 lg:py-32">
      <div className={`${pagina} grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20`}>
        <div>
          <h2 className={titulo2}>Contactos</h2>
          <p className={`${corpo} mt-5 max-w-[42ch]`}>
            Autarquias, colégios e agrupamentos podem contactar-nos diretamente.
          </p>
          <dl className="mt-10 space-y-6 text-base leading-relaxed">
            <div>
              <dt className="text-ink-muted">Portugal</dt>
              <dd>
                <a href={`tel:${content.telefone.replace(/\s/g, "")}`} className={ligacao}>
                  {content.telefone}
                </a>
              </dd>
            </div>
            {content.telefoneAngola && (
              <div>
                <dt className="text-ink-muted">Angola</dt>
                <dd>
                  <a href={`tel:${content.telefoneAngola.replace(/\s/g, "")}`} className={ligacao}>
                    {content.telefoneAngola}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-ink-muted">Email</dt>
              <dd>
                <a href={`mailto:${content.email}`} className={ligacao}>
                  {content.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">Morada</dt>
              <dd>
                {content.moradaLinha1}
                <br />
                {content.moradaLinha2}
                <br />
                {content.moradaLinha3}
              </dd>
            </div>
          </dl>
        </div>

        <div id="pedido-contacto" className="rounded-lg bg-paper p-6 sm:p-10">
          <h3 className="text-2xl font-medium">Pedido de contacto</h3>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            Preencha o formulário e respondemos o mais brevemente possível.
          </p>
          <div className="mt-8">
            <PedidoForm
              tipo="contacto"
              successMessage="Pedido enviado. Obrigado, entraremos em contacto brevemente."
              submitLabel="Enviar pedido"
            />
          </div>
        </div>

        <iframe
          src={content.googleMapsEmbedUrl}
          title="Mapa com a localização da Via Educação em Algés"
          className="h-80 w-full rounded-lg border-0 lg:col-span-2 lg:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
