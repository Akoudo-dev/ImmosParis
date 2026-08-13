import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ardoise text-pierre">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-2xl font-semibold text-blanc">
              Immos<span className="italic text-cuivre-light">Paris</span>
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-pierre/70">
              Agence immobilière indépendante, ancrée dans les 20 arrondissements
              de Paris depuis 2005. Achat, vente, location et estimation.
            </p>
          </div>

          <div>
            <h3 className="plaque text-xs uppercase tracking-widest text-cuivre-light">
              Explorer
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-pierre/80">
              <li><Link href="/biens?transaction=achat" className="hover:text-blanc">Acheter un bien</Link></li>
              <li><Link href="/biens?transaction=location" className="hover:text-blanc">Louer un bien</Link></li>
              <li><Link href="/estimation" className="hover:text-blanc">Estimer mon bien</Link></li>
              <li><Link href="/agences" className="hover:text-blanc">Nos agences</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="plaque text-xs uppercase tracking-widest text-cuivre-light">
              Agence
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-pierre/80">
              <li><Link href="/a-propos" className="hover:text-blanc">À propos</Link></li>
              <li><Link href="/contact" className="hover:text-blanc">Nous contacter</Link></li>
              <li><Link href="/agences" className="hover:text-blanc">Rejoindre l&apos;équipe</Link></li>
              <li><Link href="/mentions-legales" className="hover:text-blanc">Mentions légales</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="plaque text-xs uppercase tracking-widest text-cuivre-light">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-pierre/80">
              <li>14 rue de Vaugirard, 75006 Paris</li>
              <li><a href="tel:0142345600" className="hover:text-blanc">01 42 34 56 00</a></li>
              <li><a href="mailto:contact@immosparis.fr" className="hover:text-blanc">contact@immosparis.fr</a></li>
              <li>Lun–Sam · 9h30–19h30</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-pierre/15 pt-6 text-xs text-pierre/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ImmosParis. Tous droits réservés.</p>
          <p>Dev web Pascal Akoudo</p>
        </div>
      </div>
    </footer>
  );
}
