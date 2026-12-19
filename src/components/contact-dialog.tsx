"use client";

import { useRef } from "react";
import { Mail, MessageCircle, X } from "lucide-react";
import { profile } from "@/content/profile";
import { whatsappLink } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

/**
 * Le site est statique : le formulaire prépare le message puis l'ouvre
 * dans la messagerie (e-mail) ou dans WhatsApp, au choix du visiteur.
 */
export function ContactButton({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim() || "Prise de contact";
    const body = String(data.get("body") ?? "").trim();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");

    if (via === "whatsapp") {
      const text = `Bonjour Roger, je suis ${name}.\n\n*${subject}*\n${body}`;
      window.open(whatsappLink(profile.whatsapp, text), "_blank", "noopener");
    } else {
      const mail = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${body}\n\n${name}`)}`;
      window.location.href = mail;
    }
    dialog.current?.close();
    form.reset();
  }

  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current?.showModal()}>
        {children ?? (
          <>
            <Mail className="size-5" /> Me contacter
          </>
        )}
      </button>

      <dialog
        ref={dialog}
        className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-2xl p-0 shadow-2xl"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl">Parlons de votre projet</h2>
              <p className="mt-1 text-sm text-muted">
                Stage, mission freelance ou collaboration : écrivez-moi.
              </p>
            </div>
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => dialog.current?.close()}
              className="rounded-full p-1.5 text-muted hover:bg-black/5"
            >
              <X className="size-5" />
            </button>
          </div>

          <form onSubmit={send} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom">
                <input name="name" required className={field} />
              </Field>
              <Field label="Objet">
                <input name="subject" placeholder="Application web, stage…" className={field} />
              </Field>
            </div>
            <Field label="Message">
              <textarea name="body" rows={5} required minLength={10} className={field} />
            </Field>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <button
                value="whatsapp"
                className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark"
              >
                <MessageCircle className="size-5" /> Par WhatsApp
              </button>
              <button
                value="email"
                className="flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 font-semibold transition hover:bg-black/[0.03]"
              >
                <Mail className="size-5" /> Par e-mail
              </button>
            </div>
          </form>

          <p className="mt-6 border-t border-line pt-4 text-center text-sm text-muted">
            Ou directement :{" "}
            <a href={`mailto:${profile.email}`} className="font-medium text-ink hover:text-brand">
              {profile.email}
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}
