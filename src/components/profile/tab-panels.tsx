import { Award, GraduationCap, Trophy } from "lucide-react";
import { ClaudeSkills } from "./claude-skills";
import { awards, certifications, education, languages, skills } from "@/content/profile";

export function Journey() {
  return (
    <div className="grid gap-14">
      <section>
        <SectionTitle icon={Trophy}>Concours & distinctions</SectionTitle>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {awards.map((a) => (
            <li
              key={a.title}
              className={`reveal rounded-xl border p-6 ${a.highlight ? "border-accent/40 bg-[#fdf6f1]" : "border-line"}`}
            >
              <p className={`text-xs font-bold tracking-[0.12em] uppercase ${a.highlight ? "text-accent" : "text-muted"}`}>
                {a.year}
              </p>
              <p className="mt-2 text-[17px] font-semibold">{a.title}</p>
              <p className="mt-2 leading-relaxed text-[#444]">{a.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle icon={GraduationCap}>Formation</SectionTitle>
        <ol className="mt-6 grid gap-0 border-l-2 border-sage pl-6">
          {education.map((e) => (
            <li key={e.school} className="reveal relative pb-8 last:pb-0">
              <span className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-white bg-brand" />
              <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{e.years}</p>
              <p className="mt-1 text-[17px] font-semibold">{e.school}</p>
              <p className="font-display text-brand">{e.degree}</p>
              <p className="mt-2 max-w-2xl leading-relaxed text-[#444]">{e.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle icon={Award}>Certifications</SectionTitle>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.title} className="reveal rounded-xl bg-[#f5f6f1] p-5">
              <p className="text-xs font-medium text-muted">{c.date}</p>
              <p className="mt-1 font-semibold">{c.title}</p>
              <p className="text-sm text-brand">{c.issuer}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function Skills() {
  return (
    <div className="grid gap-12">
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((s) => (
          <li key={s.group} className="reveal rounded-xl border border-line p-6">
            <p className="font-display text-xl text-brand">{s.group}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li key={item} className="rounded-full bg-[#f2f2f2] px-3 py-1 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <ClaudeSkills />
      <section>
        <h3 className="text-xs font-bold tracking-[0.12em] text-muted uppercase">Langues</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {languages.map((l) => (
            <li key={l.name} className="rounded-full border border-line px-5 py-2">
              <span className="font-semibold">{l.name}</span> <span className="text-muted">{l.level}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: typeof Trophy; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2.5 text-xl font-bold">
      <Icon className="size-5 text-accent" /> {children}
    </h3>
  );
}
