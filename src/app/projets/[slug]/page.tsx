import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { categories, profile, projects } from "@/content/profile";
import { hostname } from "@/lib/utils";
import { ProjectCover } from "@/components/project/project-cover";
import { BrowserFrame, PhoneFrame, ProjectThumb } from "@/components/project/device-frames";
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
  const next = projects[(index + 1) % projects.length];
  const category = categories.find((c) => c.id === project.category);
  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);

  const facts = [
    { label: "Type", value: project.kind },
    { label: "Catégorie", value: category?.label },
    { label: "Client", value: project.client },
    { label: "Année", value: project.year },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  return (
    <article className="pb-24">
      {/* En-tête */}
      <header className="mx-auto max-w-[1400px] px-5 pt-8 sm:px-10">
        <Link href="/#projets" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft className="size-4" /> Tous les projets
        </Link>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-accent uppercase">{project.kind}</p>
            <h1 className="mt-3 font-display text-[40px] leading-[1.05] sm:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#333]">{project.summary}</p>
          </div>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark"
            >
              Voir le site <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </header>

      {/* Visuel principal : capture 4K en entier */}
      <section className="mx-auto mt-10 max-w-[1400px] sm:px-10">
        {project.cover ? (
          <div className="@container grain relative overflow-hidden bg-[linear-gradient(160deg,#eef2f0_0%,#dfe7e3_100%)] px-[5%] pt-[5%] pb-[6%] sm:rounded-2xl">
            <BrowserFrame
              src={project.cover}
              alt={`${project.title} — page d’accueil`}
              url={project.url}
              priority
              quality={90}
              sizes="(min-width: 1400px) 1200px, 90vw"
            />
          </div>
        ) : (
          <div className="@container relative aspect-[16/9] overflow-hidden bg-[#f3f3f3] sm:rounded-2xl">
            <ProjectCover project={project} priority sizes="(min-width: 1400px) 1320px, 100vw" />
          </div>
        )}
      </section>

      {/* Description + fiche projet */}
      <section className="mx-auto mt-16 grid max-w-[1400px] gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
        <div className="grid content-start gap-8">
          {project.award && (
            <p className="flex items-start gap-3 rounded-xl bg-[#fdf1ea] p-5 font-semibold">
              <Trophy className="mt-0.5 size-5 shrink-0 text-accent" /> {project.award}
            </p>
          )}
          <div>
            <h2 className="text-xs font-bold tracking-[0.12em] text-muted uppercase">Le projet</h2>
            <div className="mt-4 grid gap-4 text-[17px] leading-relaxed text-[#333]">
              {project.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-line p-7 lg:sticky lg:top-24">
          <dl className="grid gap-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
            {project.url && (
              <div>
                <dt className="text-xs font-bold tracking-[0.12em] text-muted uppercase">En ligne</dt>
                <dd className="mt-1">
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">
                    {hostname(project.url)}
                  </a>
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-6 border-t border-line pt-6">
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">Mots-clés</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="rounded-full bg-[#f2f2f2] px-3 py-1 text-sm font-medium">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Version mobile */}
      {project.mobile && (
        <section className="mx-auto mt-20 max-w-[1400px] sm:px-10">
          <div className="grid items-center gap-10 overflow-hidden bg-ink px-6 py-12 text-white sm:rounded-2xl sm:px-14 md:grid-cols-2 lg:py-16">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-accent uppercase">Version mobile</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">{project.title} sur smartphone</h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/70">
                Le site s’adapte aux petits écrans : la même interface, réorganisée pour une utilisation au doigt.
              </p>
            </div>
            <div className="flex justify-center">
              <PhoneFrame
                src={project.mobile}
                alt={`${project.title} sur mobile`}
                quality={90}
                sizes="(min-width: 768px) 300px, 62vw"
                className="w-[min(300px,62vw)]"
              />
            </div>
          </div>
        </section>
      )}

      {/* Appel à l'action */}
      <section className="mx-auto mt-20 flex max-w-[1400px] flex-col items-center gap-4 px-5 text-center sm:px-10">
        <p className="font-display text-3xl text-brand">Un projet similaire en tête ?</p>
        <ContactButton className="rounded-full bg-ink px-7 py-3 font-semibold text-white transition hover:bg-brand">
          Discutons-en
        </ContactButton>
      </section>

      {/* Navigation entre projets */}
      <section className="mx-auto mt-20 max-w-[1400px] px-5 sm:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-10">
          <h2 className="text-xl font-bold">Autres projets</h2>
          <Link href={`/projets/${next.slug}`} className="flex items-center gap-2 font-semibold hover:text-brand">
            Projet suivant : {next.title} <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug}>
              <Link href={`/projets/${p.slug}`} className="group block">
                <ProjectThumb project={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                <p className="mt-3 font-semibold">{p.title}</p>
                <p className="text-sm text-muted">{p.kind}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
