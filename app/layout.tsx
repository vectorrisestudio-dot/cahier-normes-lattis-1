import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

/**
 * Futura est utilisée en priorité si elle est installée (voir tailwind.config.ts).
 * Jost, équivalent géométrique libre, est chargée via next/font comme repli.
 * Graisses utilisées par la charte : Light 300 / Book 400 / Medium 500 / Bold 700.
 */
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Lattis — Livre des normes",
  description:
    "Livre des normes de Lattis, plateforme SaaS B2B de planification et de suivi de projets conçue à Ottawa : marque, logo, couleurs, typographie, éléments graphiques, imagerie et applications.",
  openGraph: {
    title: "Lattis — Livre des normes",
    description: "Identité visuelle de Lattis.",
    type: "website",
    locale: "fr_CA",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jost.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
