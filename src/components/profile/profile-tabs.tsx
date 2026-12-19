"use client";

import { useEffect, useRef, useState } from "react";

type Tab = { id: string; label: string; content: React.ReactNode };

/** Onglets synchronisés avec l'ancre de l'URL (#projets, #parcours, #competences). */
export function ProfileTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function sync() {
      const id = window.location.hash.slice(1);
      if (!tabs.some((t) => t.id === id)) return;
      setActive(id);
      root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [tabs]);

  function select(id: string) {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <div ref={root} className="scroll-mt-24">
      <div role="tablist" className="flex gap-6 overflow-x-auto border-b border-line whitespace-nowrap sm:gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => select(tab.id)}
            className={`-mb-px border-b-2 pb-4 text-[17px] font-semibold transition ${
              active === tab.id
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
          className="pt-9"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
