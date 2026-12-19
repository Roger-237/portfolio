/** Rend `*mots*` en orange. */
export function Highlighted({ line }: { line: string }) {
  return line.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <span key={i} className="text-accent">
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}

export function Banner({ text }: { text: string }) {
  return (
    <div className="grain relative min-h-[220px] overflow-hidden bg-[linear-gradient(100deg,#0a524e_0%,#2f7a6e_20%,#c9d6cf_44%,#efe9e3_100%)] sm:min-h-[300px]">
      <CodeMotif />
      <div className="mx-auto flex min-h-[inherit] max-w-[1920px] items-center justify-end px-5 py-8 sm:px-10 lg:pr-[12%]">
        <p className="max-w-[min(100%,860px)] text-right font-display text-[20px] leading-[1.18] font-light text-brand sm:text-[32px] lg:text-[42px]">
          {text.split("\n").map((line, i) => (
            <span key={i} className="block">
              <Highlighted line={line} />
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

/** Chevrons de code discrets, côté vert de la bannière. */
function CodeMotif() {
  return (
    <svg
      aria-hidden
      className="absolute top-1/2 left-[6%] hidden h-[150px] -translate-y-1/2 text-white/15 md:block lg:h-[190px]"
      viewBox="0 0 240 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M60 20 20 60l40 40" />
      <path d="M180 20l40 40-40 40" />
      <path d="M140 10 100 110" stroke="#ef7133" strokeOpacity=".55" />
    </svg>
  );
}
