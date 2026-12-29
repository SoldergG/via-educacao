import { Schibsted_Grotesk } from "next/font/google";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

const letra = Schibsted_Grotesk({
  variable: "--font-site",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

/** Moldura do site público: letra, cores, cabeçalho e rodapé. */
export function Site({ facebookUrl, children }: { facebookUrl: string; children: React.ReactNode }) {
  return (
    <div className={`site ${letra.variable} flex min-h-full flex-1 flex-col`}>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-md bg-brand-900 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Footer facebookUrl={facebookUrl} />
    </div>
  );
}
