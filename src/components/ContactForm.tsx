"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm({
  context,
  compact,
}: {
  context?: string;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      message: String(form.get("message") || ""),
      context,
    };

    if (!payload.name.trim() || !/^\S+@\S+\.\S+$/.test(payload.email)) {
      setError("Merci de renseigner votre nom et une adresse e-mail valide.");
      return;
    }
    setError("");
    setStatus("sending");

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error("request failed");
        setStatus("sent");
      })
      .catch(() => {
        setStatus("idle");
        setError("Une erreur est survenue. Merci de réessayer dans un instant.");
      });
  }

  if (status === "sent") {
    return (
      <div className="flex items-start gap-3 border hairline bg-cuivre-pale/50 p-6">
        <CheckCircle2 className="mt-0.5 shrink-0 text-cuivre" size={22} />
        <div>
          <p className="font-display text-lg text-encre">Message envoyé</p>
          <p className="mt-1 text-sm text-encre-soft">
            Merci, un négociateur ImmosParis vous recontactera sous 24 heures ouvrées.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {context && (
        <input type="hidden" name="context" value={context} />
      )}
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4"}>
        <label className="block text-sm">
          <span className="mb-1.5 block text-encre-soft">Nom complet</span>
          <input
            name="name"
            type="text"
            required
            className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
            placeholder="Jeanne Dupont"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-encre-soft">E-mail</span>
          <input
            name="email"
            type="email"
            required
            className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
            placeholder="jeanne@exemple.fr"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-encre-soft">Téléphone</span>
        <input
          name="phone"
          type="tel"
          className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
          placeholder="06 12 34 56 78"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-encre-soft">Message</span>
        <textarea
          name="message"
          rows={compact ? 3 : 4}
          className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
          placeholder={
            context
              ? "Je souhaite organiser une visite pour ce bien…"
              : "Décrivez votre projet…"
          }
        />
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-cuivre py-3 text-sm font-medium text-blanc transition-colors hover:bg-cuivre-light disabled:opacity-60"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
      <p className="text-xs text-encre-soft/80">
        En soumettant ce formulaire, vous acceptez d&apos;être recontacté par ImmosParis
        au sujet de votre demande.
      </p>
    </form>
  );
}
