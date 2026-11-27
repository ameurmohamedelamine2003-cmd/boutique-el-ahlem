import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Boutique el AHLEM | Élégance & Tradition",
  description: "Découvrez la collection de Boutique el AHLEM et commandez directement sur WhatsApp.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
