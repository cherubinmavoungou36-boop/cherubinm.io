
  document.addEventListener("DOMContentLoaded", function () {
    // ==========================================
    // 1. SÉLECTION DES ÉLÉMENTS DU DOM
    // ==========================================
    const filterCategory = document.getElementById("filter-category");
    const filterBrand = document.getElementById("filter-brand");
    const sortPrice = document.getElementById("sort-price");
    const productsContainer = document.getElementById("products-container");
    const noProductsMessage = document.getElementById("no-products-message");

    // Récupérer uniquement les cartes de produits valides (on exclut les cartes vides sans prix)
    const productCards = Array.from(document.querySelectorAll(".product-card")).filter(card => {
        return card.getAttribute("data-price") !== "" && card.getAttribute("data-price") !== null;
    });

    // Masquer définitivement les cartes vides de la grille HTML d'origine
    document.querySelectorAll(".product-card").forEach(card => {
        const price = card.getAttribute("data-price");
        if (!price || price === "") {
            card.remove();
        }
    });

    // ==========================================
    // 2. FONCTION PRINCIPALE DE FILTRAGE ET TRI
    // ==========================================
    function appliquerFiltresEtTri() {
        const catValue = filterCategory.value.toLowerCase().trim();
        const brandValue = filterBrand.value.toLowerCase().trim();
        const sortValue = sortPrice.value;

        let produitsVisiblesCount = 0;

        // ÉTAPE A : FILTRAGE
        productCards.forEach(card => {
            // Récupération et normalisation des attributs
            const cardCategory = (card.getAttribute("data-category") || "").toLowerCase().trim();
            const cardBrand = (card.getAttribute("data-brand") || "").toLowerCase().trim();

            // Vérification des conditions
            const matchCategory = (catValue === "all" || cardCategory === catValue);
            const matchBrand = (brandValue === "all" || cardBrand === brandValue);

            if (matchCategory && matchBrand) {
                card.style.display = "flex";
                produitsVisiblesCount++;
            } else {
                card.style.display = "none";
            }
        });

        // Gestion du message "Aucun produit trouvé"
        if (produitsVisiblesCount === 0) {
            noProductsMessage.style.display = "block";
        } else {
            noProductsMessage.style.display = "none";
        }

        // ÉTAPE B : TRI PAR PRIX (Uniquement si un tri est demandé)
        if (sortValue !== "default") {
            // On trie le tableau temporaire de cartes
            productCards.sort((cardA, cardB) => {
                const priceA = parseFloat(cardA.getAttribute("data-price")) || 0;
                const priceB = parseFloat(cardB.getAttribute("data-price")) || 0;

                if (sortValue === "asc") {
                    return priceA - priceB; // Du - cher au + cher
                } else if (sortValue === "desc") {
                    return priceB - priceA; // Du + cher au - cher
                }
                return 0;
            });

            // On réinjecte les cartes triées dans le conteneur parent
            // JavaScript ne duplique pas les éléments, il déplace simplement les nœuds existants
            productCards.forEach(card => {
                productsContainer.appendChild(card);
            });
        }
    }

    // ==========================================
    // 3. ÉCOUTEURS D'ÉVÉNEMENTS (LISTENERS)
    // ==========================================
    filterCategory.addEventListener("change", appliquerFiltresEtTri);
    filterBrand.addEventListener("change", appliquerFiltresEtTri);
    sortPrice.addEventListener("change", appliquerFiltresEtTri);
});