"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";

/**
 * Vídeo sem som sobre uma imagem fixa. Só arranca se a pessoa não pediu menos
 * movimento nem poupança de dados, e pode ser sempre parado.
 */
export function VideoAmbiente({
  src,
  srcMovel,
  className = "",
  classeBotao = "",
  aoAvancar,
}: {
  src: string;
  srcMovel?: string;
  className?: string;
  classeBotao?: string;
  aoAvancar?: (segundos: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const parado = useRef(false);
  const [aTocar, setATocar] = useState(false);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const dados = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    parado.current = matchMedia("(prefers-reduced-motion: reduce)").matches || !!dados?.saveData;
    const vista = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (!parado.current) video.play().catch(() => {});
    });
    vista.observe(video);
    return () => vista.disconnect();
  }, []);

  const alternar = () => {
    const video = ref.current;
    if (!video) return;
    parado.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setATocar(true)}
        onPlaying={() => setVisto(true)}
        onPause={() => setATocar(false)}
        onTimeUpdate={(e) => aoAvancar?.(e.currentTarget.currentTime)}
        className={`transition-opacity duration-300 ${visto ? "opacity-100" : "opacity-0"} ${className}`}
      >
        {srcMovel && <source src={srcMovel} type="video/mp4" media="(max-width: 767px)" />}
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={alternar}
        aria-label={aTocar ? "Parar o vídeo" : "Reproduzir o vídeo"}
        className={`absolute flex h-11 w-11 items-center justify-center rounded-md bg-white text-brand-900 transition-colors duration-150 hover:bg-brand-100 ${classeBotao}`}
      >
        {aTocar ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  );
}
