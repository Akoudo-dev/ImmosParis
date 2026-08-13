// Fichier de configuration pour les comptes admin
// En production, utiliser une base de données sécurisée

export const ADMIN_CREDENTIALS = {
  username: "Jhon KAKA",
  password: "admin123", // À hasher en production avec bcrypt
};

export const ADMIN_SECRET = process.env.ADMIN_SECRET || "your-secret-key-change-in-production";

// Durée de session (24 heures)
export const SESSION_DURATION = 24 * 60 * 60 * 1000;
