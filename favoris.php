<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mes Favoris</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<header class="site-header">
    <h1>Mes Favoris ❤️</h1>

    <nav>
        <a href="index.php">Accueil</a>
        <a href="catalogue.php">Catalogue</a>
        <a href="favoris.php">Favoris</a>
        <a href="catalogue.php#panier">Panier (<span id="compteur-panier">0</span>)</a>
        <a href="gestion.php" class="lien-gestion">Gestion</a>
       
    </nav>
</header>

<main>

    <section class="favoris-section">
        <h2>Liste de mes livres favoris</h2>

        <!-- 🔥 ICI le JS va afficher les favoris -->
        <div id="liste-favoris"></div>

    </section>

</main>

<script src="js/panier.js"></script>

</body>
</html>