"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Heart } from "lucide-react";
import { useFavorites } from "@/lib/favorites";

const links = [
  { href: "/biens?transaction=achat", label: "Acheter" },
  { href: "/biens?transaction=location", label: "Louer" },
  { href: "/estimation", label: "Estimer" },
  { href: "/agences", label: "Nos agences" },
  { href: "/a-propos", label: "À propos" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useFavorites();

  return (
    <header className="sticky top-0 z-50 border-b hairline bg-pierre/95 backdrop-blur supports-[backdrop-filter]:bg-pierre/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl font-semibold tracking-tight text-encre">
            Immos<span className="text-cuivre italic">Paris</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[0.95rem] text-encre-soft transition-colors hover:text-cuivre"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="/favoris"
            aria-label="Mes favoris"
            className="relative flex items-center gap-2 text-sm text-encre-soft hover:text-cuivre"
          >
            <Heart size={18} strokeWidth={1.75} className={count > 0 ? "fill-cuivre text-cuivre" : ""} />
            {count > 0 && (
              <span className="plaque absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-cuivre px-1 text-[0.65rem] text-blanc">
                {count}
              </span>
            )}
          </Link>
          <a
            href="tel:0142345600"
            className="flex items-center gap-2 text-sm text-encre-soft hover:text-cuivre"
          >
            <Phone size={16} strokeWidth={1.75} />
            01 00 34 00 00
          </a>
          <Link
            href="/estimation"
            className="rounded-sm bg-ardoise px-5 py-2.5 text-sm font-medium text-blanc transition-colors hover:bg-cuivre"
          >
            Estimation offerte
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <Link href="/favoris" aria-label="Mes favoris" className="relative text-encre">
            <Heart size={22} strokeWidth={1.75} className={count > 0 ? "fill-cuivre text-cuivre" : ""} />
            {count > 0 && (
              <span className="plaque absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-cuivre px-1 text-[0.6rem] text-blanc">
                {count}
              </span>
            )}
          </Link>
          <button
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-1 text-encre"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t hairline bg-pierre lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-base text-encre hover:bg-cuivre-pale"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:0142345600"
              className="mt-2 flex items-center gap-2 px-2 py-2 text-sm text-encre-soft"
            >
              <Phone size={16} /> 01 00 34 00 00
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
