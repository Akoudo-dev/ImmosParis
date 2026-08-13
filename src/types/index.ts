export type Transaction = "achat" | "location";

export type PropertyType =
  | "Appartement"
  | "Maison"
  | "Loft"
  | "Duplex"
  | "Studio"
  | "Hôtel particulier";

export interface Property {
  id: string;
  title: string;
  transaction: Transaction;
  type: PropertyType;
  arrondissement: number; // 1-20
  neighborhood: string;
  price: number; // euros, or euros/mois if location
  surface: number; // m2
  rooms: number;
  bedrooms: number;
  floor?: string;
  hasElevator?: boolean;
  hasBalcony?: boolean;
  dpe: "A" | "B" | "C" | "D" | "E" | "F" | "G";
  description: string;
  highlights: string[];
  images: string[];
  agencyId: string;
  reference: string;
  new?: boolean;
  underOffer?: boolean;
}

export interface Agency {
  id: string;
  name: string;
  arrondissement: number;
  address: string;
  phone: string;
  email: string;
  hours: string;
  agentCount: number;
}
