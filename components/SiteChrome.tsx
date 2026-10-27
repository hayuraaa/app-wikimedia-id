"use client";

import { usePathname } from "next/navigation";

// Halaman kampanye yang tampil berdiri sendiri, tanpa header & footer situs
const STANDALONE_PATHS = ["/wikidata-14"];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (STANDALONE_PATHS.some((p) => pathname === p || pathname?.startsWith(`${p}/`))) return null;
  return <>{children}</>;
}
