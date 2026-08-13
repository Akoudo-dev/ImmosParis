import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, HeartHandshake, MapPinned } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "ImmosParis, agence immobilière indépendante fondée en 2005, accompagne les Parisiens dans les 20 arrondissements de la capitale.",
};

const milestones = [
  { year: "2005", text: "Ouverture de la première agence ImmosParis, rue de Vaugirard." },
  { year: "2011", text: "Extension du réseau à cinq nouveaux arrondissements." },
  { year: "2017", text: "Lancement du service d'estimation en ligne sous 48 heures." },
  { year: "2024", text: "Plus de 1 200 transactions accompagnées en une année." },
];

const values = [
  {
    icon: MapPinned,
    title: "Ancrage de quartier",
    text: "Chaque agence est tenue par des négociateurs installés dans leur secteur depuis plusieurs années, avec une connaissance fine des immeubles et des copropriétés.",
  },
  {
    icon: ShieldCheck,
    title: "Transparence",
    text: "Diagnostics, charges de copropriété, historique des travaux : nous documentons chaque dossier pour éviter les mauvaises surprises après la signature.",
  },
  {
    icon: HeartHandshake,
    title: "Accompagnement long terme",
    text: "Notre relation ne s'arrête pas à la signature : conseils fiscaux, mise en relation avec des artisans de confiance, suivi locatif.",
  },
];

export default function AProposPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ardoise">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
            alt="Balcon en fer forgé d'un immeuble parisien"
            fill
            loading="eager"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ardoise via-ardoise/60 to-ardoise/20" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5 py-24 sm:px-8">
          <span className="plaque text-xs uppercase tracking-[0.2em] text-cuivre-light">
            Depuis 2005
          </span>
          <h1 className="text-balance mt-4 font-display text-3xl leading-tight text-blanc sm:text-5xl">
            Une agence indépendante, fidèle à ses quartiers.
          </h1>
          <p className="mt-5 max-w-2xl text-balance leading-relaxed text-pierre/80">
           ImmosParis est née d&apos;une conviction simple : bien vendre, acheter ou
            louer à Paris demande de connaître une rue, pas seulement un marché.
            Nos agences de quartier travaillent chacune sur un périmètre restreint,
            pour une expertise que les grands réseaux ne peuvent égaler.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Nos valeurs" title="Ce qui guide chaque dossier" />
        <div className="mt-12 grid gap-px overflow-hidden border hairline bg-ligne sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="bg-blanc p-8">
              <v.icon size={26} strokeWidth={1.5} className="text-cuivre" />
              <h3 className="mt-5 font-display text-lg text-encre">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-encre-soft">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-pierre-deep/60 py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading eyebrow="Vingt ans à Paris" title="Notre parcours" />
          <ol className="mt-10 space-y-8 border-l hairline pl-8">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span className="plaque absolute -left-[calc(2rem+5px)] top-0.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-cuivre" />
                <span className="plaque text-sm text-cuivre">{m.year}</span>
                <p className="mt-1 text-sm leading-relaxed text-encre-soft">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
