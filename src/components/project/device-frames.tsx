import Image from "next/image";
import type { Project } from "@/content/profile";
import { hostname } from "@/lib/utils";
import { ProjectCover } from "./project-cover";

/** Fenêtre de navigateur affichant une capture 16:9 en entier, sans recadrage. */
export function BrowserFrame({
  src,
  alt,
  url,
  sizes,
  priority,
  quality,
  className = "",
}: {
  src: string;
  alt: string;
  url?: string;
  sizes: string;
  priority?: boolean;
  quality?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[min(1.2cqi,12px)] bg-white shadow-[0_18px_50px_-12px_rgb(0_0_0/0.35)] ring-1 ring-black/10 ${className}`}>
      <div className="flex h-[clamp(10px,3.4cqi,34px)] items-center gap-[0.7cqi] border-b border-black/5 bg-[#f1f1f1] px-[1.6cqi]">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-[clamp(4px,0.9cqi,11px)] rounded-full" style={{ background: c }} />
        ))}
        {url && (
          <span className="mx-auto hidden w-[42%] truncate rounded-full bg-white px-3 py-[0.25cqi] text-center text-[clamp(8px,1.1cqi,13px)] text-muted sm:block">
            {hostname(url)}
          </span>
        )}
      </div>
      <div className="relative aspect-video">
        <Image src={src} alt={alt} fill priority={priority} quality={quality} sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Téléphone affichant la capture mobile. */
export function PhoneFrame({
  src,
  alt,
  sizes,
  quality,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  quality?: number;
  className?: string;
}) {
  return (
    <div className={`rounded-[18%/8.5%] bg-ink p-[4.5%] shadow-[0_18px_40px_-10px_rgb(0_0_0/0.45)] ${className}`}>
      <div className="relative aspect-[1290/2796] overflow-hidden rounded-[14%/6.5%] bg-white">
        <Image src={src} alt={alt} fill quality={quality} sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Vignette d'un projet : navigateur + téléphone sur fond doux, ou couverture générée. */
export function ProjectThumb({
  project,
  priority,
  sizes,
}: {
  project: Project;
  priority?: boolean;
  /** Largeur affichée de la vignette, pour choisir la bonne résolution. */
  sizes: string;
}) {
  if (!project.cover) {
    return (
      <div className="@container relative aspect-[404/316] overflow-hidden rounded-[6px] bg-[#f3f3f3]">
        <ProjectCover project={project} sizes={sizes} className="transition duration-500 group-hover:scale-[1.03]" />
      </div>
    );
  }
  return (
    <div className="@container relative aspect-[404/316] overflow-hidden rounded-[6px] bg-[linear-gradient(160deg,#eef2f0_0%,#e3eae6_100%)]">
      <div className="absolute top-1/2 left-[6%] w-[80%] -translate-y-1/2 transition duration-500 group-hover:-translate-y-[52%]">
        <BrowserFrame src={project.cover} alt={project.title} url={project.url} sizes={sizes} priority={priority} />
      </div>
      {project.mobile && (
        <PhoneFrame
          src={project.mobile}
          alt={`${project.title} sur mobile`}
          sizes="200px"
          className="absolute right-[5%] bottom-[7%] w-[20%] transition duration-500 group-hover:-translate-y-[3%]"
        />
      )}
    </div>
  );
}
