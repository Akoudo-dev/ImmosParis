"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { arrondissements } from "@/lib/arrondissements";

const steps = ["Le bien", "Vos coordonnées", "Confirmation"];

export default function EstimationForm() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    type: "Appartement",
    arrondissement: "6",
    surface: "",
    rooms: "3",
    name: "",
    email: "",
    phone: "",
  });

  function update<K extends keyof typeof data>(key: K, value: (typeof data)[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    fetch("/api/estimation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => {
        if (!res.ok) throw new Error("request failed");
        setSent(true);
      })
      .catch(() => {
        setError("Une erreur est survenue lors de l'envoi. Merci de réessayer.");
      })
      .finally(() => setSubmitting(false));
  }

  if (sent) {
    const arr = arrondissements.find((a) => String(a.number) === data.arrondissement);
    return (
      <div className="border hairline bg-blanc p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto text-cuivre" size={40} strokeWidth={1.5} />
        <h2 className="mt-5 font-display text-2xl text-encre">Demande envoyée</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-encre-soft">
          Merci {data.name || ""}. Un négociateur de l&apos;agence{" "}
          <strong>{arr ? `ImmosParis ${arr.name}` : "ImmosParis"}</strong> étudie les
          ventes récentes de votre secteur et vous transmettra une estimation détaillée
          sous 48 heures à l&apos;adresse {data.email || "indiquée"}.
        </p>
      </div>
    );
  }

  return (
    <div className="border hairline bg-blanc p-6 sm:p-10">
      <ol className="mb-8 flex items-center gap-3 text-xs">
        {steps.map((label, i) => (
          <li key={label} className="flex items-center gap-3">
            <span
              className={`plaque flex h-7 w-7 items-center justify-center rounded-full border ${
                i <= step
                  ? "border-cuivre bg-cuivre text-blanc"
                  : "border-ligne text-encre-soft"
              }`}
            >
              {i + 1}
            </span>
            <span className={i <= step ? "text-encre" : "text-encre-soft"}>{label}</span>
            {i < steps.length - 1 && <span className="h-px w-8 bg-ligne" />}
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit}>
        {step === 0 && (
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-encre-soft">Type de bien</span>
                <select
                  value={data.type}
                  onChange={(e) => update("type", e.target.value)}
                  className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                >
                  {["Appartement", "Maison", "Loft", "Duplex", "Studio", "Hôtel particulier"].map(
                    (t) => (
                      <option key={t}>{t}</option>
                    )
                  )}
                </select>
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-encre-soft">Arrondissement</span>
                <select
                  value={data.arrondissement}
                  onChange={(e) => update("arrondissement", e.target.value)}
                  className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                >
                  {arrondissements.map((a) => (
                    <option key={a.number} value={a.number}>
                      {a.postal} — {a.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-encre-soft">Surface (m²)</span>
                <input
                  type="number"
                  min={1}
                  required
                  value={data.surface}
                  onChange={(e) => update("surface", e.target.value)}
                  className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                  placeholder="65"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-encre-soft">Nombre de pièces</span>
                <select
                  value={data.rooms}
                  onChange={(e) => update("rooms", e.target.value)}
                  className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                >
                  {["1", "2", "3", "4", "5", "6+"].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <label className="block text-sm">
              <span className="mb-1.5 block text-encre-soft">Nom complet</span>
              <input
                type="text"
                required
                value={data.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                placeholder="Jeanne Dupont"
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-encre-soft">E-mail</span>
                <input
                  type="email"
                  required
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                  placeholder="jeanne@exemple.fr"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-encre-soft">Téléphone</span>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="w-full border hairline bg-blanc px-3 py-2.5 outline-none focus:border-cuivre"
                  placeholder="06 12 34 56 78"
                />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3 text-sm">
            <p className="text-encre-soft">Vérifiez votre demande avant envoi :</p>
            <dl className="grid grid-cols-2 gap-y-2 border hairline p-4">
              <dt className="text-encre-soft">Bien</dt>
              <dd className="text-encre">{data.type}, {data.surface || "—"} m², {data.rooms} pièces</dd>
              <dt className="text-encre-soft">Arrondissement</dt>
              <dd className="text-encre">
                {arrondissements.find((a) => String(a.number) === data.arrondissement)?.postal}
              </dd>
              <dt className="text-encre-soft">Contact</dt>
              <dd className="text-encre">{data.name || "—"} · {data.email || "—"}</dd>
            </dl>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={`flex items-center gap-1.5 text-sm text-encre-soft hover:text-cuivre ${
              step === 0 ? "invisible" : ""
            }`}
          >
            <ChevronLeft size={16} /> Précédent
          </button>

          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              className="flex items-center gap-1.5 bg-ardoise px-6 py-3 text-sm font-medium text-blanc hover:bg-cuivre"
            >
              Continuer <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="bg-cuivre px-6 py-3 text-sm font-medium text-blanc hover:bg-cuivre-light disabled:opacity-60"
            >
              {submitting ? "Envoi en cours…" : "Envoyer ma demande"}
            </button>
          )}
        </div>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      </form>
    </div>
  );
}
