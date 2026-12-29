"use client";

import { useActionState, useId } from "react";
import { submeterPedidoAction, type PedidoState } from "@/app/actions/pedido";
import { botaoPrincipal } from "@/components/site/estilos";

const campo =
  "mt-2 block w-full rounded-md border border-ink/45 bg-paper px-3.5 text-base text-ink transition-colors duration-150 hover:border-ink/70";

const initialState: PedidoState = {};

type PedidoFormProps = {
  tipo: "contacto" | "formacao" | "recrutamento";
  entidadeLabel?: string;
  mensagemLabel?: string;
  successMessage: string;
  submitLabel: string;
};

export function PedidoForm({
  tipo,
  entidadeLabel,
  mensagemLabel = "Mensagem",
  successMessage,
  submitLabel,
}: PedidoFormProps) {
  const action = submeterPedidoAction.bind(null, tipo);
  const [state, formAction, pending] = useActionState(action, initialState);
  const id = useId();

  if (state.success) {
    return (
      <p role="status" className="rounded-md bg-brand-100 p-5 text-base text-brand-900">
        {successMessage}
      </p>
    );
  }

  return (
    <form action={formAction} className="relative grid gap-6 sm:grid-cols-2">
      <input
        type="text"
        name="empresa"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 opacity-0"
      />

      <div>
        <label htmlFor={`${id}-nome`} className="text-base font-medium">
          Nome <span className="font-normal text-ink-muted">(obrigatório)</span>
        </label>
        <input id={`${id}-nome`} type="text" name="nome" autoComplete="name" required className={`${campo} h-12`} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="text-base font-medium">
          Email <span className="font-normal text-ink-muted">(obrigatório)</span>
        </label>
        <input id={`${id}-email`} type="email" name="email" autoComplete="email" required className={`${campo} h-12`} />
      </div>
      <div className={entidadeLabel ? "" : "sm:col-span-2"}>
        <label htmlFor={`${id}-telefone`} className="text-base font-medium">
          Telefone
        </label>
        <input id={`${id}-telefone`} type="tel" name="telefone" autoComplete="tel" className={`${campo} h-12`} />
      </div>
      {entidadeLabel && (
        <div>
          <label htmlFor={`${id}-entidade`} className="text-base font-medium">
            {entidadeLabel}
          </label>
          <input id={`${id}-entidade`} type="text" name="entidade" className={`${campo} h-12`} />
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-mensagem`} className="text-base font-medium">
          {mensagemLabel}
        </label>
        <textarea id={`${id}-mensagem`} name="mensagem" rows={5} className={`${campo} py-3`} />
      </div>

      <div className="sm:col-span-2">
        {state.error && (
          <p role="alert" className="mb-4 text-base font-medium text-[#b42318]">
            {state.error}
          </p>
        )}
        <button type="submit" disabled={pending} className={`${botaoPrincipal} disabled:opacity-60`}>
          {pending ? "A enviar…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
