"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { categories, projects, type Category } from "@/content/profile";
import { ProjectThumb } from "@/components/project/device-frames";

export function ProjectGrid() {
  const [filter, setFilter] = useState<Category | null>(null);
  const visible = filter ? projects.filter((p) => p.category === filter) : projects;

  return (
    <>
      <div className="mb-7 flex flex-wrap gap-2">
        <Chip active={filter === null} onClick={() => setFilter(null)}>
          Tout
        </Chip>
        {categories.map((c) => (
          <Chip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}
          </Chip>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((p, i) => (
          <li key={p.slug} className="reveal">
            <Link href={`/projets/${p.slug}`} className="group block">
              <div className="relative">
                <ProjectThumb
                  project={p}
                  priority={i < 3}
                  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                />
                {p.award && (
                  <span className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow">
                    <Trophy className="size-3.5" /> Primé
                  </span>
                )}
              </div>
              <p className="mt-3 font-semibold">{p.title}</p>
              <p className="text-sm text-muted">{p.client ? `${p.kind} · ${p.client}` : p.kind}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        active ? "bg-ink text-white" : "bg-[#f2f2f2] text-ink hover:bg-[#e6e6e6]"
      }`}
    >
      {children}
    </button>
  );
}
