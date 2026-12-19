import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { WhatsAppChat } from "@/components/whatsapp-chat";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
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
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.shortName}` },
  description,
  applicationName: profile.shortName,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "développeur full-stack",
    "développeur Gabon",
    "Libreville",
    "intelligence artificielle",
    "Next.js",
    "React",
    "réseaux",
    "cybersécurité",
    profile.name,
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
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
        <div className="progression" aria-hidden="true" />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppChat />
      </body>
    </html>
  );
}
