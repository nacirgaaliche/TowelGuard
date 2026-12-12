# TowelGuard — Documentation de l'API

Base URL : `http://localhost:8000/api`

Format de toutes les réponses :

```json
{ "success": true, "message": "...", "data": { } }
```

Erreur de validation (422) :

```json
{ "success": false, "message": "Les données envoyées sont invalides.", "errors": { "champ": ["message"] } }
```

Les routes protégées demandent l'en-tête `Authorization: Bearer {token}`.

## Authentification

| Méthode | Endpoint | Description | Accès |
|---|---|---|---|
| POST | /login | Connexion (limite : 5 tentatives par minute) | Public |
| POST | /logout | Déconnexion | Authentifié |
| GET | /me | Utilisateur connecté | Authentifié |

Exemple de corps pour `/login` :

```json
{ "email": "directeur@cautionpro.tn", "password": "password" }
```

## Clients

| Méthode | Endpoint | Accès |
|---|---|---|
| GET | /clients | Authentifié |
| POST | /clients | Authentifié |
| GET | /clients/{id} | Authentifié |

## Cautions et serviettes

| Méthode | Endpoint | Description | Rôles autorisés |
|---|---|---|---|
| POST | /cautions/remettre | Enregistrer la caution et remettre la serviette | receptionniste, agent_piscine, directeur |
| POST | /cautions/{id}/retourner | Traiter le retour (remboursement ou confiscation) | receptionniste, agent_piscine, directeur |
| GET | /cautions?statut=&q= | Lister, filtrer et rechercher les cautions | Authentifié |

Corps de `/cautions/remettre` :

```json
{ "nom": "Yassine Ben Ali", "chambre": "214", "serviette_numero": "SRV-0245", "montant": 20 }
```

Corps de `/cautions/{id}/retourner` (`etat_serviette` : `bon`, `abime` ou `perdue`) :

```json
{ "etat_serviette": "bon", "commentaire": "RAS" }
```

## Rapports

| Méthode | Endpoint | Rôles autorisés |
|---|---|---|
| GET | /rapports/total-cautions | directeur |
| GET | /rapports/serviettes-distribuees | controleur, directeur |
| GET | /rapports/serviettes-non-retournees | controleur, directeur |
| GET | /rapports/historique | controleur, directeur |
| GET | /rapports/evolution | controleur, directeur |
| GET | /rapports/repartition | controleur, directeur |

## Codes d'erreur

| Code | Signification |
|---|---|
| 401 | Non authentifié |
| 403 | Rôle non autorisé |
| 404 | Ressource introuvable |
| 422 | Erreur de validation |
| 429 | Trop de requêtes |
| 500 | Erreur serveur |
