# Système d'Administration - Immo's Paris

## 📋 Vue d'ensemble

Le système d'administration permet aux administrateurs de gérer complètement la plateforme Immo's Paris via un dashboard sécurisé.

## 🔐 Identifiants d'accès

**Identifiant:** `Jhon KAKA`  
**Mot de passe:** `admin123`

### ⚠️ Important - Sécurité en Production

Ces identifiants sont fournis à titre de démonstration. **En production:**
1. Hasher les mots de passe avec `bcrypt`
2. Utiliser une base de données (MongoDB, PostgreSQL, etc.)
3. Implémenter une authentification multi-facteurs (2FA)
4. Utiliser des variables d'environnement pour les clés secrètes
5. Ajouter le logging et audit trail

## 📍 Accès au panel admin

### URLs principales:
- **Page d'accueil admin:** `/admin`
- **Connexion:** `/admin/login`
- **Dashboard:** `/admin/dashboard`

### Pages de gestion:
- **Biens immobiliers:** `/admin/properties`
- **Agences:** `/admin/agencies`
- **Utilisateurs:** `/admin/users`
- **Messages:** `/admin/messages`
- **Statistiques:** `/admin/stats`

## 🏗️ Architecture

### Structure des fichiers créés:

```
src/
├── app/
│   ├── admin/
│   │   ├── page.tsx              # Page d'accueil admin
│   │   ├── login/
│   │   │   └── page.tsx          # Page de connexion
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard principal
│   │   ├── properties/
│   │   │   └── page.tsx          # Gestion des biens
│   │   ├── agencies/
│   │   │   └── page.tsx          # Gestion des agences
│   │   ├── users/
│   │   │   └── page.tsx          # Gestion des utilisateurs
│   │   ├── messages/
│   │   │   └── page.tsx          # Gestion des messages
│   │   └── stats/
│   │       └── page.tsx          # Statistiques
│   └── api/
│       └── admin/
│           ├── login/
│           │   └── route.ts      # Route de connexion
│           ├── logout/
│           │   └── route.ts      # Route de déconnexion
│           └── check/
│               └── route.ts      # Vérification de session
├── lib/
│   ├── auth.ts                   # Configuration d'authentification
│   └── session.ts                # Gestion des sessions
├── components/
│   ├── AdminLoginForm.tsx         # Formulaire de connexion
│   └── AdminProtectedLayout.tsx   # Layout protégé avec sidebar
└── middleware.ts                 # Middleware de protection des routes
```

## 🔑 Fonctionnalités principales

### 1. Authentification
- Connexion sécurisée avec username et password
- Sessions avec cookies HttpOnly
- Expiration automatique après 24h
- Middleware de protection des routes

### 2. Dashboard
- Statistiques en temps réel (biens, agences, utilisateurs, messages)
- Tendances et évolutions
- Activité récente
- Actions rapides pour les tâches courantes

### 3. Gestion des biens
- Lister tous les biens immobiliers
- Ajouter, modifier, supprimer des biens
- Recherche et filtrage
- Affichage des détails (titre, localisation, type, prix)

### 4. Gestion des agences
- Gestion complète des agences partenaires
- Coordonnées de contact
- Détails de localisation

### 5. Gestion des utilisateurs
- Liste des utilisateurs inscrits
- Rôles et permissions
- Dates d'inscription
- Actions d'administration

### 6. Gestion des messages
- Affichage des demandes de contact
- Messages d'estimation
- Marquer comme lus/non-lus
- Suppression sécurisée

### 7. Statistiques
- Graphiques de visites
- Top propriétés consultées
- Taux de conversion
- Taux d'engagement

## 🛡️ Sécurité

### Mesures implémentées:
- **Sessions HttpOnly:** Protection contre les attaques XSS
- **Protection CSRF:** Intégration avec Next.js
- **Expiration de session:** 24 heures par défaut
- **Middleware:** Protection des routes admin
- **SameSite Cookie:** Protection contre les attaques CSRF
- **Redirection automatique:** Non-authentifiés vers login

### À améliorer:
- [ ] Hashage Bcrypt des mots de passe
- [ ] Authentification JWT
- [ ] Rate limiting sur la connexion
- [ ] Logs d'audit
- [ ] Authentification 2FA
- [ ] Permissions basées sur les rôles (RBAC)

## 🚀 Utilisation

### Première connexion:
1. Aller à `/admin/login`
2. Entrer les identifiants:
   - Identifiant: `Jhon KAKA`
   - Mot de passe: `admin123`
3. Cliquer sur "Se connecter"
4. Accès automatique au dashboard

### Navigation:
- Le sidebar gauche permet de naviguer entre les sections
- Les boutons + permettent d'ajouter de nouveaux éléments
- Les icônes d'édition et suppression permettent de modifier/supprimer

### Déconnexion:
- Cliquer sur le bouton "Déconnexion" dans le sidebar
- Automatique après 24h d'inactivité

## 📊 API Endpoints

### Authentification:
```
POST /api/admin/login
{
  "username": "Jhon KAKA",
  "password": "admin123"
}

POST /api/admin/logout
(pas de body requis)

GET /api/admin/check
(vérifie si l'admin est connecté)
```

## 🔧 Configuration

### Variables d'environnement (optionnel):
```env
ADMIN_SECRET=your-secret-key-here
NODE_ENV=production
```

## 📝 Prochaines étapes

1. **Intégration Base de Données:**
   - Connecter à MongoDB/PostgreSQL
   - Stocker les credentials de manière sécurisée
   - Persister les données d'administration

2. **Fonctionnalités avancées:**
   - CRUD complets pour tous les éléments
   - Système de permissions (Admin, Manager, Viewer)
   - Backup et restauration de données
   - Export en PDF/Excel

3. **Sécurité renforcée:**
   - Authentification OAuth2/OIDC
   - 2FA avec TOTP
   - Rate limiting
   - IP Whitelist

4. **Monitoring:**
   - Logs d'audit complets
   - Dashboard de performance
   - Alertes d'anomalies

## 📧 Support

Pour des questions ou problèmes, veuillez contacter l'équipe de développement.

---

**Dernière mise à jour:** 2024-08-13  
**Version:** 1.0.0
