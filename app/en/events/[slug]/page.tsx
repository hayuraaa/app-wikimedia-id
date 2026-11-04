// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
import { generateMetadata as idMetadata } from "@/app/acara/[slug]/page";
export { default } from "@/app/acara/[slug]/page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [meta, { slug }] = await Promise.all([idMetadata(props), props.params]);
  return { ...meta, alternates: { canonical: `/acara/${slug}` } };
}
