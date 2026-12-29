"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "@phosphor-icons/react";

/** Só contacta o YouTube depois do clique. */
export function VideoYoutube({
  id,
  titulo,
  imagem,
}: {
  id: string;
  titulo: string;
  imagem: string;
}) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-paper">
      {aberto ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setAberto(true)}
          aria-label={`Ver vídeo: ${titulo}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src={imagem}
            alt=""
            fill
            sizes="(min-width: 1024px) 600px, 92vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-md bg-brand-900 text-white transition-colors duration-150 group-hover:bg-brand-700">
            <Play size={18} />
          </span>
        </button>
      )}
    </div>
  );
}
