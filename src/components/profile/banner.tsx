/** Chaque mot monte de sous sa ligne, l'un après l'autre (comme les lettres de l'accueil du site de Moanda).
 *  Animation en CSS : .mots, dans app/globals.css. Le texte entier est lu une fois par les lecteurs d'écran. */
function RisingWords({ text }: { text: string }) {
  let rank = 0;
  return (
    <span aria-hidden="true" className="mots">
      {text.split("\n").map((line, i) => (
        <span key={i} className="block">
          {line
            .split(/(\*[^*]+\*)/g)
            .filter(Boolean)
            .flatMap((part, j) => {
              const accent = part.startsWith("*") && part.endsWith("*");
              const words = (accent ? part.slice(1, -1) : part).split(/(\s+)/).filter(Boolean);
              return words.map((w, k) =>
                /^\s+$/.test(w) ? (
                  " "
                ) : (
                  <span key={`${j}-${k}`} className="mots__masque">
                    <span className={accent ? "text-accent" : undefined} style={{ "--rang": rank++ } as React.CSSProperties}>
                      {w}
                    </span>
                  </span>
                ),
              );
            })}
        </span>
      ))}
    </span>
  );
}

export function Banner({ text }: { text: string }) {
  return (
    <div className="grain relative min-h-[220px] overflow-hidden bg-[linear-gradient(100deg,#0a524e_0%,#2f7a6e_20%,#c9d6cf_44%,#efe9e3_100%)] sm:min-h-[300px]">
      <CodeMotif />
      <div className="mx-auto flex min-h-[inherit] max-w-[1920px] items-center justify-end px-5 pt-8 pb-[92px] sm:px-10 sm:py-8 lg:pr-[12%]">
        <p className="max-w-[min(100%,860px)] text-right font-display text-[20px] leading-[1.18] font-light text-brand sm:text-[32px] lg:text-[42px]">
          <span className="sr-only">{text.replace(/\*/g, "").replace(/\n/g, " ")}</span>
          <RisingWords text={text} />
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
      className="motif absolute top-1/2 left-[6%] hidden h-[150px] -translate-y-1/2 text-white/15 md:block lg:h-[190px]"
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
