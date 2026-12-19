import Link from "next/link";
import { profile } from "@/content/profile";
import { ContactButton } from "./contact-dialog";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-medium tracking-wide ${className}`}>
      ROGER<span className="text-accent">.</span>
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="entete sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between px-5 sm:px-10 xl:px-[75px]">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Accueil">
          <Logo className="size-8 text-brand transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
          <Wordmark className="text-2xl" />
        </Link>
        <nav className="flex items-center gap-2 text-[15px] font-medium sm:gap-6">
          <Link href="/#projets" className="hidden px-2 py-1 hover:text-brand sm:block">
            Projets
          </Link>
          <Link href="/#a-propos" className="hidden px-2 py-1 hover:text-brand sm:block">
            À propos
          </Link>
          <ContactButton className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand">
            Me contacter
          </ContactButton>
          <MobileMenu />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between gap-3 px-5 py-4 text-[13px] font-semibold text-muted sm:px-10 xl:px-[75px]">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="font-display text-base font-normal text-brand">{profile.tagline}</span>
      </div>
    </footer>
  );
}
