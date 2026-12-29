"use client";

import { useEffect, useRef, useState } from "react";
import { criarCena, ETAPAS } from "./cena";

const limitar = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Liga a cena ao scroll de `alvoId`. A etapa e os textos (`[data-etapa]`) saem
 * do mesmo valor amortecido, por isso andam sempre juntos.
 */
export default function ConcelhoCanvas({ alvoId }: { alvoId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const alvo = document.getElementById(alvoId);
    if (!canvas || !alvo) return;

    const textos = [...alvo.querySelectorAll<HTMLElement>("[data-etapa]")];
    const calmo = matchMedia("(prefers-reduced-motion: reduce)");
    const rato = matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Sem WebGL fica uma imagem parada e os textos continuam a mudar com o scroll.
    let cena: ReturnType<typeof criarCena> | null = null;
    try {
      cena = criarCena(canvas);
    } catch {
      canvas.dataset.parada = "";
    }

    const destino = () => {
      const { top, height } = alvo.getBoundingClientRect();
      return limitar(-top / (height - window.innerHeight)) * (ETAPAS - 1);
    };

    let etapa = destino();
    let velocidade = 0;
    let px = 0;
    let py = 0;
    let rx = 0;
    let ry = 0;
    let quadro = 0;
    let anterior = 0;
    let visivel = false;
    let morta = false;
    let compilada = false;

    const mostrarTextos = (e: number) => {
      textos.forEach((el, i) => {
        const d = e - i;
        const o = limitar(1 - (Math.abs(d) - 0.2) / 0.2);
        el.style.opacity = String(o * o * (3 - 2 * o));
        el.style.transform = calmo.matches ? "" : `translate3d(0, ${(-d * 56).toFixed(2)}px, 0)`;
        el.style.visibility = o > 0 ? "visible" : "hidden";
      });
    };

    // Se o aparelho não aguenta, baixa a resolução em vez de perder fluidez.
    let veu = -1;
    let qualidade = 1;
    let lentos = 0;
    let medidos = 0;
    let ajustar = false;

    const medir = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (width && height) cena?.redimensionar(width, height, qualidade);
    };

    const ciclo = (agora: number) => {
      const bruto = (agora - anterior) / 1000;
      const dt = Math.min(0.05, bruto);
      anterior = agora;
      const fim = destino();

      if (calmo.matches) {
        etapa = Math.round(fim);
        velocidade = 0;
      } else {
        // Mola com amortecimento crítico: sem solavancos e sem passar do ponto.
        const w = 8.5;
        const x = etapa - fim;
        const c = velocidade + w * x;
        const f = Math.exp(-w * dt);
        etapa = fim + (x + c * dt) * f;
        velocidade = (velocidade - w * c * dt) * f;
        rx += (px - rx) * (1 - Math.exp(-dt * 2.2));
        ry += (py - ry) * (1 - Math.exp(-dt * 2.2));
      }

      // Mudar o tamanho limpa o canvas: só imediatamente antes de desenhar.
      if (ajustar) medir();
      ajustar = false;
      mostrarTextos(etapa);
      if (compilada) cena?.desenhar(etapa, calmo.matches ? 0 : agora / 1000, rx, ry);

      const novoVeu = Math.round(limitar((etapa - 1.15) / 0.5) * limitar((4.75 - etapa) / 0.5) * 100) / 100;
      if (novoVeu !== veu) canvas.style.setProperty("--veu", String((veu = novoVeu)));

      medidos++;
      if (bruto > 0.021) lentos++;
      if (medidos === 60) {
        if (lentos > 24 && qualidade > 0.55) {
          qualidade -= 0.15;
          ajustar = true;
        }
        medidos = 0;
        lentos = 0;
      }
      quadro = requestAnimationFrame(ciclo);
    };

    const ponteiro = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (rato) window.addEventListener("pointermove", ponteiro, { passive: true });

    const tamanho = new ResizeObserver(() => {
      ajustar = true;
    });
    tamanho.observe(canvas);
    medir();
    mostrarTextos(calmo.matches ? Math.round(etapa) : etapa);

    const vista = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting === visivel) return;
        visivel = entrada.isIntersecting;
        cancelAnimationFrame(quadro);
        if (!visivel) return;
        etapa = destino();
        velocidade = 0;
        medidos = 0;
        lentos = 0;
        anterior = performance.now();
        quadro = requestAnimationFrame(ciclo);
      },
      { rootMargin: "25% 0px" }
    );

    vista.observe(canvas);

    // Compila antes de mostrar, para não haver um engasgo; os textos não esperam.
    const mostrar = () => {
      if (morta) return;
      compilada = true;
      setPronto(true);
    };
    if (cena) cena.preparar().then(mostrar, mostrar);
    else setPronto(true);

    return () => {
      morta = true;
      cancelAnimationFrame(quadro);
      window.removeEventListener("pointermove", ponteiro);
      vista.disconnect();
      tamanho.disconnect();
      cena?.destruir();
    };
  }, [alvoId]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`cena-concelho absolute inset-0 h-full w-full transition-opacity duration-700 ${pronto ? "opacity-100" : "opacity-0"}`}
    />
  );
}
