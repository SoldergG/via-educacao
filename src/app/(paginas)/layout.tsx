import { getContacto } from "@/lib/content/queries";
import { Site } from "@/components/site/Site";

export const revalidate = 60;

export default async function PaginasLayout({ children }: { children: React.ReactNode }) {
  const contacto = await getContacto();
  return <Site facebookUrl={contacto.facebookUrl}>{children}</Site>;
}
