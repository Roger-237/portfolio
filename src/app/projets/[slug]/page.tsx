import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Trophy } from "lucide-react";
import { profile, projects } from "@/content/profile";
import { hostname } from "@/lib/utils";
import { ProjectCover } from "@/components/project/project-cover";
import { ContactButton } from "@/components/contact-dialog";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: {
      title: `${p.title} — ${profile.shortName}`,
      description: p.summary,
      ...(p.cover ? { images: [p.cover] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const others = projects.filter((p) => p.slug !== slug).slice(0, 6);
  const meta = [project.client, project.year].filter(Boolean);

  return (
    <article className="pb-20">
      <header className="mx-auto max-w-[1400px] px-5 pt-8 pb-8 sm:px-10">
        <Link href="/#projets" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft className="size-4" /> Tous les projets
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-accent uppercase">
              {project.kind}
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">{project.title}</h1>
            <p className="mt-2 text-muted">
              par {profile.name}
              {meta.length > 0 && <> · {meta.join(" · ")}</>}
            </p>
          </div>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-semibold text-white transition hover:bg-brand-dark"
            >
              Voir le site <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{project.summary}</p>
      </header>

      <div className="mx-auto max-w-[1400px] sm:px-10">
        <div className="@container relative aspect-[1440/1000] overflow-hidden bg-[#f3f3f3] sm:rounded-[4px]">
          <ProjectCover project={project} priority sizes="(min-width: 1400px) 1320px, 100vw" />
        </div>
      </div>

      <section className="mx-auto mt-14 grid max-w-3xl gap-8 px-5">
        {project.award && (
          <p className="flex items-start gap-3 rounded-xl bg-[#fdf1ea] p-5 font-semibold">
            <Trophy className="mt-0.5 size-5 shrink-0 text-accent" /> {project.award}
          </p>
        )}
        <div className="grid gap-4 text-[17px] leading-relaxed text-[#333]">
          {project.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-[#f2f2f2] px-3 py-1 text-sm font-medium">
              {t}
            </li>
          ))}
        </ul>
        {project.url && (
          <p className="text-sm text-muted">
            En ligne :{" "}
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">
              {hostname(project.url)}
            </a>
          </p>
        )}
        <div className="mt-4 flex flex-col items-center gap-4 rounded-2xl bg-[#f2f5f4] p-8 text-center">
          <p className="font-display text-2xl text-brand">Un projet similaire en tête ?</p>
          <ContactButton className="rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-brand">
            Discutons-en
          </ContactButton>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1400px] px-5 sm:px-10">
        <h2 className="mb-6 text-xl font-bold">Autres projets de {profile.shortName}</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug}>
              <Link href={`/projets/${p.slug}`} className="group block">
                <div className="@container relative aspect-[404/316] overflow-hidden rounded-[4px] bg-[#f3f3f3]">
                  <ProjectCover
                    project={p}
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2 text-sm font-semibold">{p.title}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
