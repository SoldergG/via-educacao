import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content/queries";
import { Site } from "@/components/site/Site";
import { ScrollSuave } from "@/components/site/ScrollSuave";
import { Territorio } from "@/components/site/Territorio";
import { Hero } from "@/components/landing/Hero";
import { AvisoBanner } from "@/components/landing/AvisoBanner";
import { Servicos } from "@/components/landing/Servicos";
import { Processo } from "@/components/landing/Processo";
import { Sobre } from "@/components/landing/Sobre";
import { EeducaOverview } from "@/components/landing/EeducaOverview";
import { Parcerias } from "@/components/landing/Parcerias";
import { Contacto } from "@/components/landing/Contacto";

export const revalidate = 60;

// Explícito: na Vercel, o "./" do layout resolve a página inicial como "/index".
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const { hero, aviso, eeduca, sobre, parcerias, contacto } = await getSiteContent();

  // A fotografia do topo, editável no admin, aparece nos serviços. Se for a
  // mesma da secção "Sobre", mostra-se só uma vez.
  const imagem = hero.imageSrc !== sobre.imageSrc ? { src: hero.imageSrc, alt: hero.imageAlt } : undefined;

  return (
    <Site facebookUrl={contacto.facebookUrl}>
      <ScrollSuave />
      <Hero content={hero} />
      <AvisoBanner aviso={aviso} />
      <Territorio />
      <Servicos imagem={imagem} />
      <Processo />
      <EeducaOverview eeduca={eeduca} />
      <Sobre content={sobre} />
      <Parcerias parcerias={parcerias} />
      <Contacto content={contacto} />
    </Site>
  );
}
