import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { WhatsAppChat } from "@/components/whatsapp-chat";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const elmont = localFont({
  variable: "--font-elmont",
  src: [
    { path: "../fonts/elmont-light.ttf", weight: "300" },
    { path: "../fonts/elmont-regular.ttf", weight: "400" },
    { path: "../fonts/elmont-medium.ttf", weight: "500" },
    { path: "../fonts/elmont-bold.ttf", weight: "700" },
  ],
});

const title = `${profile.name} | ${profile.headline} à Libreville`;
const description =
  "Développeur full-stack et étudiant en génie informatique à Libreville, Gabon. Lauréat du Challenge Agentic AI by Qhala 2026 avec Marga AI. Applications web, mobile, IA, réseaux et cybersécurité.";

export const metadata: Metadata = {
  // Adresse publique : nécessaire pour que les aperçus de liens trouvent l'image
  metadataBase: new URL(
    process.env.SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: { default: title, template: `%s | ${profile.shortName}` },
  description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: profile.shortName,
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${elmont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppChat />
      </body>
    </html>
  );
}
