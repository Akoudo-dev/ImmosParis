export interface Arrondissement {
  number: number;
  name: string;
  postal: string;
  tagline: string;
}

export const arrondissements: Arrondissement[] = [
  { number: 1, name: "Louvre", postal: "75001", tagline: "Cœur historique et jardins" },
  { number: 2, name: "Bourse", postal: "75002", tagline: "Passages couverts et bureaux" },
  { number: 3, name: "Temple", postal: "75003", tagline: "Marais nord, ateliers d'artistes" },
  { number: 4, name: "Hôtel-de-Ville", postal: "75004", tagline: "Marais, Île Saint-Louis" },
  { number: 5, name: "Panthéon", postal: "75005", tagline: "Quartier Latin, vie étudiante" },
  { number: 6, name: "Luxembourg", postal: "75006", tagline: "Saint-Germain-des-Prés" },
  { number: 7, name: "Palais-Bourbon", postal: "75007", tagline: "Tour Eiffel, ministères" },
  { number: 8, name: "Élysée", postal: "75008", tagline: "Champs-Élysées, affaires" },
  { number: 9, name: "Opéra", postal: "75009", tagline: "Grands magasins, Opéra Garnier" },
  { number: 10, name: "Entrepôt", postal: "75010", tagline: "Canal Saint-Martin" },
  { number: 11, name: "Popincourt", postal: "75011", tagline: "Bastille, vie nocturne" },
  { number: 12, name: "Reuilly", postal: "75012", tagline: "Bois de Vincennes, coulée verte" },
  { number: 13, name: "Gobelins", postal: "75013", tagline: "Butte-aux-Cailles, tours" },
  { number: 14, name: "Observatoire", postal: "75014", tagline: "Montparnasse, calme résidentiel" },
  { number: 15, name: "Vaugirard", postal: "75015", tagline: "Le plus peuplé, familial" },
  { number: 16, name: "Passy", postal: "75016", tagline: "Trocadéro, chic résidentiel" },
  { number: 17, name: "Batignolles-Monceau", postal: "75017", tagline: "Parc Monceau, quartiers verts" },
  { number: 18, name: "Butte-Montmartre", postal: "75018", tagline: "Montmartre, Sacré-Cœur" },
  { number: 19, name: "Buttes-Chaumont", postal: "75019", tagline: "Parcs, nouveaux quartiers" },
  { number: 20, name: "Ménilmontant", postal: "75020", tagline: "Belleville, Père-Lachaise" },
];

export function getArrondissement(n: number): Arrondissement {
  return arrondissements.find((a) => a.number === n) ?? arrondissements[0];
}
