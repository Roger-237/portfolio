"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";

export function ShareButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.origin;
    if (navigator.share) {
      await navigator.share({ title: document.title, url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={share} className={className}>
      {copied ? <Check className="size-5" /> : <Share2 className="size-5" />}
      {copied ? "Lien copié" : "Partager le profil"}
    </button>
  );
}
