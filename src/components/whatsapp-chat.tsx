"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Send, X } from "lucide-react";
import { profile } from "@/content/profile";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "./brand-icons";

const GREEN = "#25d366";

/**
 * Bouton WhatsApp flottant, présenté comme une fenêtre de discussion :
 * le visiteur écrit son message ici, puis il s'ouvre dans WhatsApp.
 */
export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  function send(e: React.FormEvent) {
    e.preventDefault();
    const message = text.trim() || "Bonjour Roger, j'ai vu votre portfolio et je souhaite discuter d'un projet.";
    window.open(whatsappLink(profile.whatsapp, message), "_blank", "noopener");
    setText("");
    setOpen(false);
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Discuter sur WhatsApp"
          className="w-[min(360px,calc(100vw-2rem))] origin-bottom-right animate-[chat-in_.2s_ease-out] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
        >
          <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ background: "#075e54" }}>
            <div className="relative">
              <Image src={profile.avatar} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
              <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-[#075e54]" style={{ background: GREEN }} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{profile.shortName}</p>
              <p className="text-xs text-white/75">Discutons sur WhatsApp</p>
            </div>
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => setOpen(false)}
              className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="space-y-2 bg-[#efeae2] px-4 py-5">
            <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[15px] leading-snug shadow-sm">
              Bonjour 👋 Je suis Roger.
            </div>
            <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[15px] leading-snug shadow-sm">
              Un projet d’application, un stage ou une question ? Écrivez-moi, je vous réponds sur WhatsApp.
            </div>
          </div>

          <form onSubmit={send} className="flex items-end gap-2 border-t border-black/5 bg-white p-3">
            <textarea
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) send(e);
              }}
              rows={1}
              placeholder="Votre message…"
              className="max-h-28 min-h-10 flex-1 resize-none rounded-2xl bg-[#f0f2f5] px-4 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#25d366]/40"
            />
            <button
              aria-label="Envoyer sur WhatsApp"
              className="grid size-10 shrink-0 place-items-center rounded-full text-white transition hover:brightness-95"
              style={{ background: GREEN }}
            >
              <Send className="size-[18px]" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Fermer la discussion WhatsApp" : "Discuter sur WhatsApp"}
        className="group relative grid size-14 place-items-center rounded-full text-white shadow-[0_10px_30px_-6px_rgb(37_211_102/0.6)] transition hover:scale-105 sm:size-16"
        style={{ background: GREEN }}
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full opacity-30" style={{ background: GREEN }} />}
        {open ? <X className="relative size-7" /> : <WhatsAppIcon className="relative size-8 sm:size-9" />}
        {!open && (
          <span className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-ink px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow transition group-hover:opacity-100 sm:block">
            Discutons sur WhatsApp
          </span>
        )}
      </button>
    </div>
  );
}
