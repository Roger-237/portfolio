"use client";

// Menu plein écran du téléphone, inspiré de celui du site de la Commune de Moanda :
// trois panneaux de couleur glissent l'un après l'autre, puis les liens se lèvent un à un.
// Animations en CSS (.menu-plein, dans app/globals.css).
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { profile } from "@/content/profile";
import { whatsappLink } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./brand-icons";
import { Logo } from "./logo";

const LINKS = [
  { href: "/#projets", label: "Projets" },
  { href: "/#parcours", label: "Parcours & distinctions" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#a-propos", label: "À propos" },
];

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    const d = dialog.current;
    if (!d) return;
    d.removeAttribute("data-closing");
    d.showModal();
  }

  /** Les panneaux repartent vers la droite, puis le menu se ferme. */
  function close() {
    const d = dialog.current;
    if (!d || d.hasAttribute("data-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.setAttribute("data-closing", "");
    window.setTimeout(() => {
      d.close();
      d.removeAttribute("data-closing");
    }, 420);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Ouvrir le menu"
        aria-haspopup="dialog"
        onClick={open}
        className="burger grid size-10 place-items-center rounded-full border border-line sm:hidden"
      >
        <span aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu du site"
        className="menu-plein"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <span className="menu-plein__couches" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <div className="menu-plein__haut">
          <span className="flex items-center gap-2.5 font-display text-2xl">
            <Logo className="size-8 text-white" />
            <span>
              ROGER<span className="text-accent">.</span>
            </span>
          </span>
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={close}
            className="grid size-10 place-items-center rounded-full border border-white/25 transition hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Menu principal" className="menu-plein__corps">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.href}>
                {/* Lien simple et non <Link> : sur l'accueil, seul un vrai changement d'ancre déclenche
                    l'événement « hashchange » qui ouvre le bon onglet (#projets, #parcours…). */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href={l.href} onClick={() => dialog.current?.close()}>
                  <span className="menu-plein__num">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink(profile.whatsapp, "Bonjour Roger, j'ai vu votre portfolio et je souhaite discuter d'un projet.")}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-plein__contact"
          >
            Me contacter <ArrowUpRight className="size-5" />
          </a>

          <div className="menu-plein__reseaux">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon className="size-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon className="size-5" />
            </a>
            <a href={whatsappLink(profile.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon className="size-5" />
            </a>
            <a href={`mailto:${profile.email}`} className="text-sm font-medium">
              {profile.email}
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
