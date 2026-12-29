"use client";

import Image from "next/image";
import { useState } from "react";
import { VideoAmbiente } from "./VideoAmbiente";

/** Cada capítulo ocupa quatro segundos do filme (scripts/3d/maqueta.py). */
const CAPITULOS = ["O concelho", "Refeitórios", "Transportes", "AEC", "Carta Educativa"];

export function FilmeEeduca() {
  const [capitulo, setCapitulo] = useState(0);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg bg-brand-100">
        <Image
          src="/media/eeduca.jpg"
          alt="Maqueta de um concelho com as escolas, os refeitórios e a câmara municipal a verde"
          fill
          sizes="(min-width: 1280px) 1216px, 92vw"
          className="object-cover"
        />
        <VideoAmbiente
          src="/media/eeduca.mp4"
          className="absolute inset-0 h-full w-full object-cover"
          classeBotao="bottom-4 right-4"
          aoAvancar={(s) => setCapitulo(Math.min(CAPITULOS.length - 1, Math.floor(s / 4)))}
        />
      </div>
      <figcaption className="mt-4">
        <ol className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
          {CAPITULOS.map((nome, i) => (
            <li
              key={nome}
              className={`transition-colors duration-300 ${i === capitulo ? "text-white" : "text-brand-300"}`}
            >
              {nome}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
