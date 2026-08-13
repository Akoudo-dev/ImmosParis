import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez l'équipe ImmosParis pour votre projet d'achat, de vente ou de location à Paris.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <SectionHeading
        eyebrow="Nous écrire"
        title="Parlons de votre projet"
        description="Notre siège centralise votre demande et la transmet à l'agence de quartier la plus adaptée."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div className="border hairline bg-blanc p-6">
            <h3 className="font-display text-lg text-encre">Siège ImmosParis</h3>
            <ul className="mt-4 space-y-3 text-sm text-encre-soft">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-cuivre" />
                14 rue de Vaugirard, 75006 Paris
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-cuivre" />
                <a href="tel:0142345600" className="hover:text-cuivre">01 42 34 56 00</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-cuivre" />
                <a href="mailto:contact@immosparis.fr" className="hover:text-cuivre">
                  contact@immosparis.fr
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="shrink-0 text-cuivre" />
                Lun–Sam · 9h30–19h30
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border hairline bg-pierre-deep">
            <div className="flex h-full items-center justify-center text-sm text-encre-soft">
              Carte du 6e arrondissement
            </div>
          </div>
        </div>

        <div className="border hairline bg-blanc p-6 sm:p-8">
          <ContactForm compact />
        </div>
      </div>
    </div>
  );
}
