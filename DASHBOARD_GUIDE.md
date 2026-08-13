# Guide d'utilisation - Dashboard Admin Dynamique

## ✅ Ce qui a été implémenté

Vous avez maintenant un **tableau de bord complètement fonctionnel** avec des opérations CRUD (Ajouter, Lire, Modifier, Supprimer) pour tous les éléments:

### 🎯 Fonctionnalités principales

#### 1. **Gestion des Biens Immobiliers** (`/admin/properties`)
- ✅ **Ajouter** un nouveau bien avec tous les détails
  - Titre, localisation, prix, type
  - Chambres, salles de bain, surface
  - Description détaillée
- ✅ **Modifier** les informations d'un bien existant
- ✅ **Supprimer** un bien (avec confirmation)
- ✅ **Rechercher** par titre ou localisation

#### 2. **Gestion des Agences** (`/admin/agencies`)
- ✅ **Ajouter** une nouvelle agence partenaire
  - Nom, localisation, contact, email, description
- ✅ **Modifier** les détails d'une agence
- ✅ **Supprimer** une agence
- ✅ **Rechercher** par nom ou localisation

#### 3. **Gestion des Messages** (`/admin/messages`)
- ✅ **Voir** les détails des messages dans une modal
- ✅ **Marquer comme lu** automatiquement à la lecture
- ✅ **Compter** les messages non lus
- ✅ **Répondre par email** directement
- ✅ **Supprimer** les messages
- ✅ **Rechercher** par expéditeur, sujet ou contenu

#### 4. **Gestion des Utilisateurs** (`/admin/users`)
- ✅ **Voir** la liste de tous les utilisateurs
- ✅ **Supprimer** un utilisateur
- ✅ **Rechercher** par nom ou email
- ✅ Affichage du rôle et date d'inscription

#### 5. **Dashboard Principal** (`/admin/dashboard`)
- ✅ **Statistiques en temps réel**
  - Nombre de biens, agences, utilisateurs, messages
  - Compteur de messages non lus
- ✅ **Liens rapides** vers les sections de gestion
- ✅ **Résumé des données** persistantes

## 🔧 Architecture technique

### Structure de stockage: localStorage

Les données sont stockées en **localStorage** du navigateur pour faciliter le développement:

```
localStorage keys:
- properties  → Array<Property>
- agencies    → Array<Agency>
- users       → Array<User>
- messages    → Array<ContactMessage>
```

### Services de données (`src/lib/dataService.ts`)

Chaque entité a son service avec les opérations CRUD:

```typescript
propertiesService.getAll()      // Lire tous
propertiesService.add()         // Ajouter
propertiesService.update()      // Modifier
propertiesService.delete()      // Supprimer
```

### Composants réutilisables

- **Modal.tsx** - Composant modal pour les formulaires
- **PropertyForm.tsx** - Formulaire pour ajouter/modifier les biens
- **AgencyForm.tsx** - Formulaire pour ajouter/modifier les agences
- **AdminProtectedLayout.tsx** - Layout protégé avec sidebar

## 📝 Comment utiliser

### 1. Connexion
```
URL: /admin/login
ID: Jhon KAKA
PW: admin123
```

### 2. Ajouter un bien
1. Allez à `/admin/properties`
2. Cliquez sur "+ Ajouter un bien"
3. Remplissez le formulaire
4. Cliquez sur "Ajouter"
5. Le bien apparaît immédiatement dans le tableau

### 3. Modifier un bien
1. Cliquez sur l'icône ✏️ (Edit) à côté du bien
2. Modifiez les champs
3. Cliquez sur "Modifier"
4. Les changements sont appliqués immédiatement

### 4. Supprimer un bien
1. Cliquez sur l'icône 🗑️ (Delete)
2. Confirmez la suppression
3. Le bien est supprimé

### 5. Gérer les messages
1. Allez à `/admin/messages`
2. Cliquez sur 👁️ pour voir le message complet
3. Les messages non lus sont en bleu clair
4. Cliquez sur "Répondre par email" pour envoyer une réponse
5. Cliquez sur 🗑️ pour supprimer

## 🔄 Persistance des données

Les données sont **automatiquement sauvegardées** dans localStorage à chaque action:
- Ajout ✅
- Modification ✅
- Suppression ✅

Les données **persisten** même après:
- Fermeture du navigateur ✅
- Rechargement de la page ✅
- Changement de page et retour ✅

## 🎨 Données par défaut

Le système initialise avec des données d'exemple:

**Biens immobiliers:**
- Apartment 75008, Paris 8e, €450,000
- House Le Marais, Paris 4e, €750,000

**Agences:**
- Agence Eiffel, Paris 7e
- Agence Le Marais, Paris 4e

**Messages:**
- Message de Jean Dupont (non lu)
- Message de Marie Martin (lu)

## 🚀 Migration vers une base de données

Pour passer de localStorage à une vraie base de données:

### Étape 1: Adapter les services

Remplacer les appels `localStorage` par des appels API:

```typescript
// Avant (localStorage)
export const propertiesService = {
  getAll: () => JSON.parse(localStorage.getItem("properties"))
}

// Après (API)
export const propertiesService = {
  getAll: async () => {
    const res = await fetch("/api/properties");
    return res.json();
  }
}
```

### Étape 2: Créer les routes API

```typescript
// src/app/api/properties/route.ts
export async function GET() { /* retourner depuis DB */ }
export async function POST() { /* créer dans DB */ }

// src/app/api/properties/[id]/route.ts
export async function PUT() { /* modifier */ }
export async function DELETE() { /* supprimer */ }
```

### Étape 3: Adapter les pages

Utiliser `useEffect` avec async/await:

```typescript
useEffect(() => {
  propertiesService.getAll().then(setProperties);
}, []);
```

## 📊 Statistiques en temps réel

Le dashboard met à jour les stats automatiquement:

```
Total biens     = Nombre d'entrées dans localStorage.properties
Agences actives = Nombre d'entrées dans localStorage.agencies
Utilisateurs    = Nombre d'entrées dans localStorage.users
Messages reçus  = Nombre d'entrées dans localStorage.messages
Non lus         = Nombre de messages avec read=false
```

## ⚠️ Limitations actuelles (localStorage)

- 📊 Données non partagées entre appareils
- 👥 Pas de synchronisation multi-utilisateur
- 🔒 Données stockées en clair (à hasher en prod)
- 💾 Limite de ~5-10MB par domaine
- 🌐 Fonctionnel que côté client

## ✨ Prochaines améliorations

1. **Base de données réelle**
   - MongoDB / PostgreSQL
   - Persister les données sur serveur

2. **Authentification multi-utilisateurs**
   - Rôles (Admin, Manager, Viewer)
   - Permissions par action

3. **Historique et audit**
   - Logs de qui a fait quoi
   - Récupération des versions anciennes

4. **Export/Import**
   - CSV, PDF
   - Backup automatique

5. **Notifications**
   - Alerte sur nouveaux messages
   - Mise à jour en temps réel

## 🆘 Troubleshooting

### Q: Les données disparaissent après rechargement?
**R:** Vérifiez que localStorage n'est pas vidé. Appuyez sur F12 → Application → Local Storage.

### Q: Je ne peux pas modifier/supprimer?
**R:** Vérifiez que vous êtes connecté admin et que localStorage est activé.

### Q: Le formulaire ne valide pas?
**R:** Tous les champs requis doivent être remplis. Vérifiez les messages d'erreur.

### Q: Les statistiques du dashboard ne se mettent pas à jour?
**R:** Rechargez la page ou cliquez sur une autre section puis revenez au dashboard.

## 📞 Support

Pour des questions détaillées sur l'implémentation, consultez:
- `src/lib/dataService.ts` - Services CRUD
- `src/components/Modal.tsx` - Composant modal
- `src/components/PropertyForm.tsx` - Formulaire biens
- `src/app/admin/properties/page.tsx` - Exemple d'intégration

---

**Version:** 1.0.0 Dynamique  
**Dernière mise à jour:** 2024-08-13  
**État:** ✅ Production-ready avec localStorage
