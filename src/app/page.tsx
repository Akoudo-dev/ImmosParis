import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Handshake,
  KeyRound,
  Ruler,
  Sparkles,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import ArrondissementStrip from "@/components/ArrondissementStrip";
import SectionHeading from "@/components/SectionHeading";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";

const highlighted = properties.filter((p) => p.new || p.underOffer);
const featured = highlighted.length >= 3 ? highlighted.slice(0, 3) : properties.slice(0, 3);

const stats = [
  { value: "20", label: "arrondissements couverts" },
  { value: "1 240", label: "biens vendus ou loués" },
  { value: "48 h", label: "délai moyen d'estimation" },
  { value: "4,8/5", label: "satisfaction client" },
];

const services = [
  {
    icon: Handshake,
    title: "Acheter",
    text: "Un accompagnement sur mesure, de la première visite à la signature chez le notaire, avec une sélection de biens vérifiés arrondissement par arrondissement.",
    href: "/biens?transaction=achat",
    cta: "Voir les biens à vendre",
  },
  {
    icon: KeyRound,
    title: "Louer",
    text: "Des locations sélectionnées et un dossier locataire traité en toute transparence, pour emménager rapidement dans le quartier qui vous correspond.",
    href: "/biens?transaction=location",
    cta: "Voir les biens à louer",
  },
  {
    icon: Ruler,
    title: "Estimer",
    text: "Une estimation précise fondée sur les transactions récentes de votre rue, réalisée par un négociateur du secteur — réponse sous 48 heures.",
    href: "/estimation",
    cta: "Estimer mon bien",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ardoise">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2400&q=80"
            alt="Toits de zinc et façades haussmanniennes de Paris"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ardoise via-ardoise/70 to-ardoise/30" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-start px-5 pb-16 pt-24 sm:px-8 sm:pt-32 lg:pt-40">
          <span className="plaque text-xs uppercase tracking-[0.25em] text-cuivre-light">
            Agence immobilière · Paris intra-muros
          </span>
          <h1 className="text-balance mt-5 max-w-3xl font-display text-4xl leading-[1.08] text-blanc sm:text-6xl">
            Chaque façade a une histoire.
            <br />
            <span className="italic text-cuivre-light">Nous en connaissons l&apos;adresse.</span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-pierre/80 sm:text-lg">
            ImmosParis accompagne acheteurs, vendeurs et locataires dans les vingt
            arrondissements de la capitale, avec la connaissance fine d&apos;agences
            de quartier et la rigueur d&apos;un réseau parisien.
          </p>

          <div className="mt-10 w-full">
            <SearchBar />
          </div>
        </div>

        <div className="relative border-t border-blanc/10">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:px-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl text-blanc sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-xs uppercase tracking-wide text-pierre/60">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Arrondissement explorer — signature element */}
      <section aria-labelledby="arr-heading" className="bg-pierre">
        <div className="mx-auto max-w-7xl px-5 pb-2 pt-14 sm:px-8">
          <SectionHeading
            eyebrow="Paris, arrondissement par arrondissement"
            title="Vingt quartiers, vingt caractères."
            description="Choisissez un arrondissement pour découvrir les biens que nous y accompagnons actuellement."
          />
        </div>
        <div className="mt-8">
          <ArrondissementStrip />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Ce que nous faisons"
          title="Trois métiers, une même exigence de terrain."
        />
        <div className="mt-12 grid gap-px overflow-hidden border hairline bg-ligne sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="flex flex-col bg-blanc p-8">
              <s.icon size={26} strokeWidth={1.5} className="text-cuivre" />
              <h3 className="mt-6 font-display text-xl text-encre">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-encre-soft">
                {s.text}
              </p>
              <Link
                href={s.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cuivre hover:text-cuivre-light"
              >
                {s.cta} <ArrowUpRight size={15} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured listings */}
      <section className="bg-pierre-deep/60 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Sélection du moment"
              title="Biens à découvrir cette semaine"
            />
            <Link
              href="/biens"
              className="mb-1 inline-flex items-center gap-1.5 text-sm font-medium text-cuivre hover:text-cuivre-light"
            >
              Tous les biens <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Estimation CTA */}
      <section className="relative overflow-hidden bg-ardoise">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="plaque inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cuivre-light">
              <Sparkles size={14} /> Estimation offerte
            </span>
            <h2 className="text-balance mt-4 font-display text-3xl leading-tight text-blanc sm:text-4xl">
              Vous vendez à Paris ? Connaissez la valeur exacte de votre bien.
            </h2>
            <p className="mt-4 max-w-xl text-balance leading-relaxed text-pierre/75">
              Nos négociateurs de quartier croisent les ventes récentes de votre
              rue avec l&apos;état du marché pour vous remettre une estimation
              argumentée, sans engagement, sous 48 heures.
            </p>
            <Link
              href="/estimation"
              className="mt-8 inline-flex items-center gap-2 bg-cuivre px-6 py-3.5 text-sm font-medium text-blanc transition-colors hover:bg-cuivre-light"
            >
              Demander mon estimation <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-blanc/10">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
              alt="Immeuble haussmannien parisien"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
