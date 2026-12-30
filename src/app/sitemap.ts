import type { MetadataRoute } from "next";
import { getNoticiasParaSitemap } from "@/lib/content/queries";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;

/** Páginas fixas do site público. Uma página nova tem de ser junta aqui. */
const PAGINAS = [
  "",
  "/e-educa",
  "/e-educa/municipios",
  "/e-educa/colegios",
  "/cartas-educativas",
  "/certificacoes",
  "/formacao",
  "/outros-servicos",
  "/seminarios",
  "/noticias",
  "/recrutamento",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const noticias = await getNoticiasParaSitemap();
  return [
    ...PAGINAS.map((caminho) => ({ url: `${SITE_URL}${caminho}` })),
    ...noticias.map(({ slug, atualizadaEm }) => ({
      url: `${SITE_URL}/noticias/${encodeURIComponent(slug)}`,
      lastModified: atualizadaEm,
    })),
  ];
}
