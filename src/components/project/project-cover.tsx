import Image from "next/image";
import { Network, ShieldCheck, Globe, Router, type LucideIcon } from "lucide-react";
import type { Project } from "@/content/profile";

const icons: Record<string, LucideIcon> = {
  "siem-cybersecurite": ShieldCheck,
  "vpn-ipsec-pfsense": Router,
  "reseau-gabon-television": Network,
};

/**
 * Capture d'écran du projet, ou couverture générée aux couleurs de la charte
 * quand le projet n'a pas d'interface à montrer.
 */
export function ProjectCover({
  project,
  sizes,
  priority,
  className = "",
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (project.cover) {
    return (
      <Image
        src={project.cover}
        alt={project.title}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover object-top ${className}`}
      />
    );
  }

  const Icon = icons[project.slug] ?? Globe;
  const dark = project.category === "reseau";

  return (
    <div
      className={`grain absolute inset-0 flex flex-col justify-between p-[7%] ${
        dark
          ? "bg-[linear-gradient(135deg,#121212_0%,#0a524e_100%)] text-white"
          : "bg-[linear-gradient(135deg,#0a524e_0%,#2f7a6e_45%,#d5d8bb_100%)] text-white"
      } ${className}`}
    >
      <Icon className="size-[16%] min-w-8 text-accent" strokeWidth={1.6} />
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-white/70 uppercase">{project.kind}</p>
        <p className="mt-1 font-display text-[clamp(1.25rem,3.2cqi,2.4rem)] leading-tight">{project.title}</p>
        <p className="mt-2 line-clamp-1 text-xs text-white/70">{project.tags.slice(0, 4).join(" · ")}</p>
      </div>
    </div>
  );
}
