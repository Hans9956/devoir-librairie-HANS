<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>La Plume Numérique — Accueil</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header class="site-header">
        <h1>La Plume Numérique</h1>
        <nav>
            <a href="index.php">Accueil</a>
            <a href="catalogue.php">Catalogue</a>
            <a href="catalogue.php#panier">Panier (<span id="compteur-panier">0</span>)</a>
            <a href="gestion.php" class="lien-gestion">Gestion</a>
            <a href="favoris.php">
    Favoris (<span id="compteur-favoris">0</span>)
</a>
        </nav>
    </header>

    <main class="accueil">
        <section class="hero">
            <h2>Bienvenue dans votre librairie en ligne</h2>
            <p>
                La Plume Numérique vous propose une sélection de livres pour tous les goûts :
                romans, policiers, bandes dessinées et bien plus encore.
                Parcourez notre catalogue et composez votre panier en quelques clics.
            </p>
            <a href="catalogue.php" class="btn">Découvrir le catalogue</a>
        </section>
    </main>

    <footer class="site-footer">
        <p>La Plume Numérique — Librairie en ligne — 2026</p>
    </footer>

    <script src="js/panier.js"></script>
</body>
</html>
