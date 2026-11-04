import type { Metadata } from "next";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  title: "Wikimedia Indonesia",
  description: "Building an open knowledge ecosystem in Indonesia",
  openGraph: { locale: "en_US" },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en">
      <HtmlLang lang="en" />
      {children}
    </div>
  );
}
