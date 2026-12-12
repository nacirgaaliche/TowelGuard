# TowelGuard

Application web de gestion de la caution des serviettes dans un hôtel.
Projet réalisé lors d'un stage (juin – juillet 2026), spécialité Génie Logiciel.

## Fonctionnalités

- Remise d'une serviette avec enregistrement de la caution, reçu PDF et QR code
- Retour de serviette : remboursement ou confiscation selon l'état
- 4 rôles : réceptionniste, agent piscine, directeur, contrôleur
- Suivi des serviettes distribuées et non retournées
- Recherche et filtres sur les cautions
- Rapports financiers avec graphiques et export PDF

## Technologies

| Partie | Technologies |
|---|---|
| Backend | Laravel 11, Sanctum, MySQL |
| Frontend | React 18, Vite, Tailwind CSS, React Router, Axios, Recharts, jsPDF, qrcode |

## Structure du dépôt

```
TowelGuard/
├── backend/    fichiers du projet Laravel (app, routes, database, config…)
└── frontend/   application React complète
```

Le dossier `backend/` contient uniquement les fichiers écrits pour le projet.
Le squelette de Laravel (`vendor/`, `artisan`, `composer.json`…) se génère avec Composer.

## Installation

### 1. Prérequis

PHP 8.2 ou plus, Composer, MySQL (XAMPP), Node.js LTS, Git.
Démarrer Apache et MySQL dans XAMPP.

### 2. Backend

```bash
# depuis le dossier TowelGuard
composer create-project laravel/laravel backend_tmp
```

Copier le contenu de `backend_tmp` dans `backend` **sans écraser** les fichiers déjà présents
(`app`, `bootstrap/app.php`, `config/cors.php`, `database`, `routes/api.php`, `.env.example`).
Sous Windows, avec `xcopy` : `xcopy backend_tmp\* backend\ /E /I /-Y`.
Supprimer ensuite `backend_tmp`.

```bash
cd backend
composer require laravel/sanctum
php artisan install:api
```

Supprimer la migration par défaut des utilisateurs, car TowelGuard fournit la sienne :
`database/migrations/0001_01_01_000000_create_users_table.php`.

Dans `config/sanctum.php`, remplacer `'expiration' => null` par `'expiration' => 480`.

```bash
cp .env.example .env        # Windows : copy .env.example .env
php artisan key:generate
```

Créer la base de données `towelguard` (phpMyAdmin), vérifier `DB_DATABASE`,
`DB_USERNAME` et `DB_PASSWORD` dans `.env`, puis :

```bash
php artisan migrate --seed
php artisan serve
```

L'API est disponible sur http://localhost:8000.

### 3. Frontend (dans un 2e terminal)

```bash
cd frontend
npm install
npm run dev
```

L'application est disponible sur http://localhost:5173.

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|---|---|---|
| Réceptionniste | reception@cautionpro.tn | password |
| Agent Piscine | piscine@cautionpro.tn | password |
| Directeur | directeur@cautionpro.tn | password |
| Contrôleur | controle@cautionpro.tn | password |

## Documentation de l'API

Voir `backend/API_DOCUMENTATION.md`.

## Auteur

Nassir Gaaliche
