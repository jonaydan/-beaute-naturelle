// ==================== SYSTÈME DE PANIER FRANÇAIS ====================

// Initialiser le panier depuis localStorage
let panier = JSON.parse(localStorage.getItem('panier')) || [];

/**
 * Ajouter un produit au panier
 * @param {Object} produit - {nom, prix, quantite}
 */
function ajouterAuPanier(produit) {
    // Vérifier si le produit existe déjà dans le panier
    const indexExistant = panier.findIndex(item => item.nom === produit.nom);
    
    if (indexExistant !== -1) {
        // Le produit existe déjà, on augmente la quantité
        panier[indexExistant].quantite += produit.quantite || 1;
    } else {
        // Nouveau produit, on l'ajoute avec quantité par défaut 1
        panier.push({
            nom: produit.nom,
            prix: produit.prix,
            quantite: produit.quantite || 1
        });
    }
    
    // Sauvegarder dans localStorage
    localStorage.setItem('panier', JSON.stringify(panier));
    
    // Afficher notification
    if (typeof showNotification === 'function') {
        showNotification(`${produit.nom} ajouté au panier !`);
    } else {
        alert(`✅ ${produit.nom} ajouté au panier !`);
    }
    
    // Mettre à jour l'affichage du panier (si la fonction existe)
    if (typeof updateCartUI === 'function') {
        updateCartUI();
    }
    
    // Mettre à jour le compteur du panier
    mettreAJourCompteurPanier();
}

/**
 * Retirer un produit du panier
 * @param {string} nomProduit - Nom du produit à retirer
 */
function retirerDuPanier(nomProduit) {
    panier = panier.filter(item => item.nom !== nomProduit);
    localStorage.setItem('panier', JSON.stringify(panier));
    mettreAJourCompteurPanier();
    if (typeof updateCartUI === 'function') {
        updateCartUI();
    }
}

/**
 * Vider le panier complètement
 */
function viderPanier() {
    panier = [];
    localStorage.setItem('panier', JSON.stringify(panier));
    mettreAJourCompteurPanier();
    if (typeof updateCartUI === 'function') {
        updateCartUI();
    }
}

/**
 * Obtenir le total du panier
 * @returns {number} - Total en euros
 */
function obtenirTotalPanier() {
    return panier.reduce((total, item) => {
        return total + (item.prix * item.quantite);
    }, 0);
}

/**
 * Obtenir le nombre total d'articles
 * @returns {number} - Nombre d'articles
 */
function obtenirNombreArticles() {
    return panier.reduce((total, item) => total + item.quantite, 0);
}

/**
 * Mettre à jour le compteur du panier dans l'interface
 */
function mettreAJourCompteurPanier() {
    const compteur = document.querySelector('.cart-count');
    if (compteur) {
        const nombreArticles = obtenirNombreArticles();
        compteur.textContent = nombreArticles;
        compteur.style.display = nombreArticles > 0 ? 'block' : 'none';
    }
}

/**
 * Afficher le contenu du panier dans la console (debug)
 */
function afficherPanier() {
    console.log('=== CONTENU DU PANIER ===');
    console.log('Nombre d\'articles:', obtenirNombreArticles());
    console.log('Articles:', panier);
    console.log('Total:', obtenirTotalPanier().toFixed(2), '€');
    console.log('========================');
}

// Charger le panier au démarrage
document.addEventListener('DOMContentLoaded', () => {
    mettreAJourCompteurPanier();
    console.log('🛒 Système de panier français initialisé');
    console.log('Articles dans le panier:', obtenirNombreArticles());
});

// Exposer les fonctions globalement
window.ajouterAuPanier = ajouterAuPanier;
window.retirerDuPanier = retirerDuPanier;
window.viderPanier = viderPanier;
window.obtenirTotalPanier = obtenirTotalPanier;
window.obtenirNombreArticles = obtenirNombreArticles;
window.afficherPanier = afficherPanier;
window.panier = panier;
