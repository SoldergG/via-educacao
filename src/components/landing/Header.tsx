"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { Wordmark } from "./LogoMark";

const ANCHOR_LINKS = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Abordagem", href: "/#abordagem" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Produtos", href: "/produtos" },
  { label: "Contactos", href: "/#contactos" },
];

const MAIS_LINKS = [
  { label: "Notícias", href: "/noticias" },
  { label: "Certificações", href: "/certificacoes" },
  { label: "Formação", href: "/formacao" },
  { label: "Recrutamento", href: "/recrutamento" },
  { label: "Seminários e eventos", href: "/seminarios" },
  { label: "Cartas Educativas", href: "/cartas-educativas" },
  { label: "Outros serviços", href: "/outros-servicos" },
];

const AREA_CLIENTE_HREF = "https://www.cedis.pt/home.asp";

const linkClass =
  "flex h-10 items-center whitespace-nowrap rounded-md px-3 text-[0.9375rem] text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [maisOpen, setMaisOpen] = useState(false);
  const mais = useRef<HTMLDivElement>(null);
  const botaoMais = useRef<HTMLButtonElement>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open && !maisOpen) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMaisOpen(false);
      setOpen(false);
      (open ? botaoMenu : botaoMais).current?.focus();
    };
    const fora = (e: PointerEvent) => {
      if (!mais.current?.contains(e.target as Node)) setMaisOpen(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fora);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fora);
    };
  }, [open, maisOpen]);

  const atual = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <div className="mx-auto flex h-[71px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Via Educação, página inicial" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 xl:flex">
          {ANCHOR_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
          <div
            ref={mais}
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setMaisOpen(false);
            }}
          >
            <button
              ref={botaoMais}
              type="button"
              aria-expanded={maisOpen}
              aria-controls="menu-mais"
              onClick={() => setMaisOpen((v) => !v)}
              className={`${linkClass} gap-1.5`}
            >
              Mais
              <CaretDown size={14} />
            </button>
            {maisOpen && (
              <div
                id="menu-mais"
                className="absolute right-0 top-full mt-2 w-60 rounded-lg border border-border bg-paper p-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              >
                {MAIS_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={atual(link.href)}
                    onClick={() => setMaisOpen(false)}
                    className={`${linkClass} aria-[current=page]:text-ink aria-[current=page]:font-medium`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <a href={AREA_CLIENTE_HREF} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Área de cliente
          </a>
          <Link
            href="/#pedido-contacto"
            className="flex h-10 items-center whitespace-nowrap rounded-md bg-brand-900 px-4 text-[0.9375rem] font-medium text-white transition-colors duration-150 hover:bg-brand-700"
          >
            Pedido de contacto
          </Link>
        </div>

        <button
          ref={botaoMenu}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-movel"
          className="-mr-2.5 flex h-11 w-11 items-center justify-center text-ink xl:hidden"
        >
          {open ? <X size={24} /> : <List size={24} />}
        </button>
      </div>

      {open && (
        <div
          id="menu-movel"
          className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-bg px-5 pb-8 pt-3 sm:px-8 xl:hidden"
        >
          <nav aria-label="Principal" className="flex flex-col">
            {ANCHOR_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center text-xl font-medium"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-border pt-4">
              {MAIS_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={atual(link.href)}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center text-base text-ink-muted"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={AREA_CLIENTE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center text-base text-ink-muted"
              >
                Área de cliente
              </a>
            </div>
          </nav>
          <Link
            href="/#pedido-contacto"
            onClick={() => setOpen(false)}
            className="mt-6 flex h-12 items-center justify-center rounded-md bg-brand-900 text-base font-medium text-white"
          >
            Pedido de contacto
          </Link>
        </div>
      )}
    </header>
  );
}
