import Image from "next/image";
import { Info, GraduationCap, Globe, Phone, Trophy } from "lucide-react";
import { awards, certifications, profile, projects } from "@/content/profile";
import { whatsappLink } from "@/lib/utils";
import { ContactButton } from "@/components/contact-dialog";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { ShareButton } from "./share-button";

export function ProfileSidebar() {
  const socials = [
    { label: "GitHub", href: profile.github, Icon: GitHubIcon, color: "#181717" },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, color: "#0a66c2" },
    { label: "WhatsApp", href: whatsappLink(profile.whatsapp), Icon: WhatsAppIcon, color: "#25d366" },
  ];

  return (
    <aside className="intro relative">
      <div className="-mt-[72px] size-[120px] overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_6px_24px_rgb(0_0_0/0.14)] ring-1 ring-black/5 sm:-mt-[88px] sm:size-[132px]">
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={264}
          height={264}
          priority
          className="size-full object-cover"
        />
      </div>

      <h1 className="mt-6 text-[30px] leading-tight font-bold">{profile.name}</h1>

      <ul className="mt-5 grid gap-2 text-[16px]">
        <li className="flex items-center gap-3">
          <Info className="size-4 shrink-0 text-muted" /> {profile.headline}
        </li>
        <li className="flex items-center gap-3">
          <GraduationCap className="size-4 shrink-0 text-muted" /> {profile.status}
        </li>
        <li className="flex items-center gap-3">
          <Globe className="size-4 shrink-0 text-muted" /> {profile.location}
        </li>
      </ul>

      <a
        href="#parcours"
        className="mt-6 flex items-start gap-3 rounded-xl bg-[#fdf1ea] p-4 text-[15px] leading-snug transition hover:bg-[#fbe6da]"
      >
        <Trophy className="mt-0.5 size-5 shrink-0 text-accent" />
        <span>
          <span className="font-semibold">1er au Gabon, 2e en Afrique</span>
          <span className="block text-muted">Challenge Agentic AI by Qhala 2026 avec Marga AI</span>
        </span>
      </a>

      <div className="mt-8 grid gap-3">
        <ContactButton className="flex h-[50px] items-center justify-center gap-2 rounded-full bg-brand text-[18px] font-semibold text-white transition hover:bg-brand-dark" />
        <a
          href={whatsappLink(profile.whatsapp, "Bonjour Roger, j'ai vu votre portfolio et je souhaite discuter d'un projet.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[50px] items-center justify-center gap-2 rounded-full border border-line bg-[#f2f5f4] text-[18px] font-semibold text-brand transition hover:bg-sage/50"
        >
          <WhatsAppIcon className="size-5 text-[#25d366]" /> WhatsApp
        </a>
        <ShareButton className="flex h-[50px] items-center justify-center gap-2 rounded-full border border-line text-[18px] font-semibold transition hover:bg-black/[0.03]" />
      </div>

      <dl className="mt-10 grid gap-3 text-[18px]">
        <Stat label="Projets réalisés" value={projects.length} />
        <Stat label="Concours & distinctions" value={awards.length} />
        <Stat label="Certifications" value={certifications.length} />
      </dl>

      <section id="a-propos" className="mt-10 scroll-mt-24 border-t border-line pt-8">
        <h2 className="text-xs font-bold tracking-[0.12em] text-muted uppercase">À propos</h2>
        <div className="mt-4 grid gap-3 text-[15px] leading-relaxed text-[#333]">
          {profile.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <a
          href={`tel:${profile.phone.replace(/\s/g, "")}`}
          className="mt-6 flex items-center gap-2 text-[15px] font-medium hover:text-brand"
        >
          <Phone className="size-4 text-brand" /> {profile.phone}
        </a>
        <ul className="mt-6 flex flex-wrap gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line py-1.5 pr-4 pl-3 text-sm font-medium transition hover:border-ink"
              >
                <s.Icon className="size-4" style={{ color: s.color }} />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs font-bold tracking-[0.12em] text-muted uppercase">
          À l’INPTIC depuis {profile.since}
        </p>
      </section>
    </aside>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
