# Corrigé — Devoir final : La Plume Numérique (librairie en ligne)

Solution de référence pour le devoir noté BTS SIO SLAM.

## Installation (pour tester le corrigé)

1. Démarrer **XAMPP** (Apache + MySQL).
2. Copier le dossier `librairie` dans `C:\xampp\htdocs`.
3. Dans **phpMyAdmin** (http://localhost/phpmyadmin), onglet **Importer**, importer le fichier `database.sql`
   (il crée la base `librairie`, la table `livres` et insère 8 livres).
4. Ouvrir http://localhost/librairie dans le navigateur.

## Structure du projet

| Fichier | Rôle |
|---------|------|
| `index.php` | Page d'accueil |
| `catalogue.php` | Catalogue public — affiche les livres depuis la base (PDO + foreach) |
| `gestion.php` | Back-office — ajout (INSERT) + liste + lien suppression |
| `supprimer.php` | Suppression d'un livre (DELETE préparé) |
| `connexion.php` | Connexion PDO réutilisable |
| `js/panier.js` | Panier avec localStorage |
| `css/style.css` | Feuille de style complète et responsive |
| `database.sql` | Création de la base + données de départ |
| `images/` | Couvertures (placeholders) |

## Points pédagogiques couverts

- **HTML/CSS** : structure multipages, grille responsive (CSS Grid), charte cohérente.
- **JavaScript** : DOM, événements, `localStorage` (panier persistant), `closest()`.
- **PHP** : connexion PDO, `include`, affichage avec `foreach` et `<?= ?>`.
- **SQL** : `SELECT`, `INSERT` et `DELETE` en **requêtes préparées** (`prepare`/`execute`).
- **Sécurité** : `htmlspecialchars()` à l'affichage, requêtes préparées contre les injections SQL.

## Remarques

- Pas de système de login (conformément au sujet : CRUD allégé, on se concentre sur Create/Read/Delete).
- Le bonus UPDATE (modification) n'est volontairement pas inclus ici : il fait partie des bonus que les étudiants peuvent tenter.
- Les couvertures sont des images générées (placeholders) : les étudiants peuvent utiliser leurs propres images ou des placeholders en ligne.
