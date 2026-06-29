document.addEventListener("DOMContentLoaded", function () {

    console.log("JS chargé OK");

    // =========================
    // DONNÉES
    // =========================
    let panier = JSON.parse(localStorage.getItem("panier")) || [];
    let favoris = JSON.parse(localStorage.getItem("favoris")) || [];

    // =========================
    // SAUVEGARDE
    // =========================
    function savePanier() {
        localStorage.setItem("panier", JSON.stringify(panier));
    }

    function saveFavoris() {
        localStorage.setItem("favoris", JSON.stringify(favoris));
    }

    // =========================
    // COMPTEUR FAVORIS
    // =========================
    function majCompteurFavoris() {
        const compteur = document.querySelector("#compteur-favoris");
        if (!compteur) return;

        compteur.textContent = favoris.length;
    }

    // =========================
    // PANIER
    // =========================
    function majPanier() {

        const compteur = document.querySelector("#compteur-panier");
        if (compteur) compteur.textContent = panier.length;

        const liste = document.querySelector("#liste-panier");
        const totalSpan = document.querySelector("#total-panier");

        if (!liste || !totalSpan) return;

        liste.innerHTML = "";
        let total = 0;

        panier.forEach((livre, index) => {

            const div = document.createElement("div");

            div.innerHTML = `
                ${livre.titre} - ${parseFloat(livre.prix).toFixed(2)} €
                <button class="supprimer" data-index="${index}">❌</button>
            `;

            liste.appendChild(div);
            total += parseFloat(livre.prix);
        });

        totalSpan.textContent = total.toFixed(2);

        savePanier();
    }

    // =========================
    // FAVORIS
    // =========================
    function majFavoris() {

        const liste = document.querySelector("#liste-favoris");
        if (liste) {

            liste.innerHTML = "";

            favoris.forEach((livre, index) => {

                const div = document.createElement("div");

                div.innerHTML = `
                    ${livre.titre}
                    <button class="retirer-favori" data-index="${index}">💔</button>
                `;

                liste.appendChild(div);
            });
        }

        saveFavoris();
        majCompteurFavoris();
    }

    // =========================
    // AJOUT PANIER
    // =========================
    document.querySelectorAll(".btn-ajouter").forEach(btn => {

        btn.addEventListener("click", () => {

            const carte = btn.closest(".carte-livre");
            if (!carte) return;

            panier.push({
                id: carte.dataset.id,
                titre: carte.dataset.titre,
                prix: carte.dataset.prix
            });

            majPanier();
        });
    });

    // =========================
    // AJOUT / RETRAIT FAVORIS
    // =========================
    document.querySelectorAll(".btn-favoris").forEach(btn => {

        btn.addEventListener("click", () => {

            const carte = btn.closest(".carte-livre");
            if (!carte) return;

            const id = carte.dataset.id;

            const index = favoris.findIndex(f => f.id === id);

            if (index === -1) {
                favoris.push({
                    id: carte.dataset.id,
                    titre: carte.dataset.titre,
                    prix: carte.dataset.prix
                });
                btn.textContent = "❤️";
            } else {
                favoris.splice(index, 1);
                btn.textContent = "🤍";
            }

            majFavoris();
        });
    });

    // =========================
    // SUPPRESSION
    // =========================
    document.addEventListener("click", function (e) {

        const btn = e.target.closest(".supprimer");
        if (btn) {

            panier.splice(btn.dataset.index, 1);
            majPanier();
        }

        const btnFav = e.target.closest(".retirer-favori");
        if (btnFav) {

            favoris.splice(btnFav.dataset.index, 1);
            majFavoris();
        }
    });

    // =========================
    // INIT
    // =========================
    majPanier();
    majFavoris();
});