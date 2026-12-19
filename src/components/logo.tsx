// Logo : un R dans un cercle (même dessin que public/logo.svg et les icônes de public/icons/)
export const LOGO_R_PATH =
  "M33 26H57A14 14 0 0 1 61.5 53L70 74H57L50 54.5H45V74H33ZM45 36V45H56A4.5 4.5 0 0 0 56 36Z";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="43.5" fill="none" stroke="currentColor" strokeWidth="9" />
      <path fill="currentColor" fillRule="evenodd" d={LOGO_R_PATH} />
    </svg>
  );
}
