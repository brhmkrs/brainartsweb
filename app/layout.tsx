import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brainarts.com.tr"),
  title: { default: "BrainArts | ERP’nizin üstünde çalışan akıl katmanı", template: "%s | BrainArts" },
  description: "Yapay zekâ ajanlarınız ürünlerinizi tanır, maliyetini ve karbonunu hesaplar, değişiklikleri size hazırlar. ERP’niz olduğu gibi kalır.",
  openGraph: { type: "website", locale: "tr_TR", siteName: "BrainArts" },
};
export const viewport: Viewport = { themeColor: "#040507" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
