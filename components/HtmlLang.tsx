"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";

// Root layout selalu menulis <html lang="id">. Komponen ini menyesuaikan atribut
// lang selama halaman versi bahasa lain sedang dibuka, lalu mengembalikannya.
export default function HtmlLang({ lang }: { lang: Locale }) {
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.lang;
    html.lang = lang;
    return () => { html.lang = prev; };
  }, [lang]);
  return null;
}
