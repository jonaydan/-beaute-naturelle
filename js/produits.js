// ==================== PRODUITS.JS - LOGIQUE DES PRODUITS ====================

// ==================== BASE DE DONNÉES PRODUITS ÉTENDUE ====================
const allProducts = [
    {
        id: 1,
        name: "Sérum Anti-Âge Luxe",
        description: "Formule concentrée pour une peau éclatante et rajeunie",
        fullDescription: "Notre Sérum Anti-Âge Luxe est formulé avec des ingrédients naturels de haute qualité pour offrir des résultats visibles. Ce traitement intensif cible les signes du vieillissement.",
        price: 49.99,
        category: "soins-visage",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop",
        rating: 4.5,
        reviews: 156,
        badge: "Nouveau",
        inStock: true,
        isNew: true
    },
    {
        id: 2,
        name: "Fond de Teint Mat",
        description: "Couvrance parfaite longue durée",
        fullDescription: "Un fond de teint mat qui offre une couvrance impeccable tout en laissant votre peau respirer.",
        price: 34.99,
        category: "maquillage",
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=600&h=600&fit=crop",
        rating: 4.0,
        reviews: 89,
        inStock: true
    },
    {
        id: 3,
        name: "Parfum Élégance",
        description: "Notes florales et boisées",
        fullDescription: "Une fragrance sophistiquée qui allie notes florales délicates et boisées profondes.",
        price: 63.99,
        oldPrice: 79.99,
        category: "parfums",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=600&fit=crop",
        rating: 5.0,
        reviews: 203,
        badge: "-20%",
        inStock: true,
        onSale: true
    },
    {
        id: 4,
        name: "Crème Corps Hydratante",
        description: "Douceur et confort 24h",
        fullDescription: "Une crème riche qui hydrate intensément et laisse votre peau douce toute la journée.",
        price: 29.99,
        category: "soins-corps",
        image: "https://images.unsplash.com/photo-1556228852-80c3ae2d4cfa?w=600&h=600&fit=crop",
        rating: 4.6,
        reviews: 142,
        inStock: true
    },
    {
        id: 5,
        name: "Masque Purifiant",
        description: "Nettoie en profondeur",
        fullDescription: "Un masque à l'argile qui purifie les pores et élimine les impuretés.",
        price: 24.99,
        category: "soins-visage",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop",
        rating: 4.2,
        reviews: 97,
        inStock: true
    },
    {
        id: 6,
        name: "Rouge à Lèvres Velours",
        description: "Tenue longue durée",
        fullDescription: "Un rouge à lèvres velours qui offre une couleur intense et une tenue exceptionnelle.",
        price: 19.99,
        category: "maquillage",
        image: "https://images.unsplash.com/photo-1596704017254-9b121068f9d5?w=600&h=600&fit=crop",
        rating: 4.8,
        reviews: 178,
        badge: "Nouveau",
        inStock: true,
        isNew: true
    },
    // Produits supplémentaires pour remplir la page
    {
        id: 7,
        name: "Crème de Nuit Régénérante",
        description: "Réparation intensive nocturne",
        fullDescription: "Une crème riche qui régénère votre peau pendant la nuit.",
        price: 54.99,
        category: "soins-visage",
        image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=600&h=600&fit=crop",
        rating: 4.7,
        reviews: 134,
        inStock: true
    },
    {
        id: 8,
        name: "Palette Yeux Nude",
        description: "12 teintes neutres",
        fullDescription: "Une palette complète de fards à paupières aux teintes naturelles.",
        price: 39.99,
        category: "maquillage",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=600&fit=crop",
        rating: 4.5,
        reviews: 267,
        inStock: true
    },
    {
        id: 9,
        name: "Eau de Toilette Florale",
        description: "Fraîcheur printanière",
        fullDescription: "Une eau de toilette légère aux notes florales printanières.",
        price: 45.99,
        category: "parfums",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&h=600&fit=crop",
        rating: 4.3,
        reviews: 112,
        inStock: true
    },
    {
        id: 10,
        name: "Gommage Corps Exfoliant",
        description: "Peau douce et lisse",
        fullDescription: "Un gommage doux qui élimine les cellules mortes et révèle une peau éclatante.",
        price: 27.99,
        category: "soins-corps",
        image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=600&h=600&fit=crop",
        rating: 4.4,
        reviews: 98,
        inStock: true
    }
];

// ==================== GESTION PAGE PRODUITS.HTML ====================
if (document.getElementById('products-container')) {
    let filteredProducts = [...allProducts];

    // Afficher les produits
    function displayProducts(products) {
        const container = document.getElementById('products-container');
        const count = document.getElementById('products-count');
        
        if (!container) return;

        count.textContent = `${products.length} produit${products.length > 1 ? 's' : ''}`;

        container.innerHTML = products.map(product => `
            <article class="product-card fade-in" data-category="${product.category}" data-id="${product.id}" itemscope itemtype="https://schema.org/Product">
                <div class="product-image">
                    <a href="produit.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}" itemprop="image" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=Full+Beauty'">
                    </a>
                    ${product.badge ? `<div class="product-badge${product.onSale ? ' promo' : ''}">${product.badge}</div>` : ''}
                    <button class="wishlist-btn" data-id="${product.id}" aria-label="Ajouter aux favoris">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <h3 itemprop="name"><a href="produit.html?id=${product.id}">${product.name}</a></h3>
                    <p class="product-description" itemprop="description">${product.description}</p>
                    <div class="product-rating">
                        ${generateStars(product.rating)}
                        <span>(${product.rating})</span>
                    </div>
                    <div class="product-footer">
                        <span class="price">
                            ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)}€</span>` : ''}
                            ${product.price.toFixed(2)}€
                        </span>
                        <button class="add-to-cart-btn" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> Ajouter
                        </button>
                    </div>
                </div>
            </article>
        `).join('');

        // Réattacher les événements
        attachProductEvents();
    }

    // Générer les étoiles
    function generateStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        if (hasHalf) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        return stars;
    }

    // Filtrage
    function applyFilters() {
        let products = [...allProducts];

        // Filtre par catégorie
        const categoryChecks = document.querySelectorAll('input[name="category"]:checked');
        if (categoryChecks.length > 0 && !Array.from(categoryChecks).some(c => c.value === 'all')) {
            const selectedCategories = Array.from(categoryChecks).map(c => c.value);
            products = products.filter(p => selectedCategories.includes(p.category));
        }

        // Filtre par prix
        const priceMin = parseFloat(document.getElementById('price-min')?.value || 0);
        const priceMax = parseFloat(document.getElementById('price-max')?.value || 100);
        products = products.filter(p => p.price >= priceMin && p.price <= priceMax);

        // Filtre par note
        const ratingSelected = document.querySelector('input[name="rating"]:checked');
        if (ratingSelected && ratingSelected.value !== 'all') {
            const minRating = parseInt(ratingSelected.value);
            products = products.filter(p => p.rating >= minRating);
        }

        // Filtre par disponibilité
        const availChecks = document.querySelectorAll('input[name="availability"]:checked');
        availChecks.forEach(check => {
            if (check.value === 'in-stock') {
                products = products.filter(p => p.inStock);
            }
            if (check.value === 'on-sale') {
                products = products.filter(p => p.onSale);
            }
            if (check.value === 'new') {
                products = products.filter(p => p.isNew);
            }
        });

        filteredProducts = products;
        displayProducts(products);
    }

    // Tri des produits
    function sortProducts(sortBy) {
        let sorted = [...filteredProducts];

        switch (sortBy) {
            case 'name-asc':
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                sorted.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
        }

        displayProducts(sorted);
    }

    // Événements pour les filtres
    document.querySelectorAll('input[name="category"], input[name="rating"], input[name="availability"]').forEach(input => {
        input.addEventListener('change', applyFilters);
    });

    // Événements pour les sliders de prix
    const priceMinSlider = document.getElementById('price-min');
    const priceMaxSlider = document.getElementById('price-max');
    const priceMinLabel = document.getElementById('price-min-label');
    const priceMaxLabel = document.getElementById('price-max-label');

    if (priceMinSlider && priceMaxSlider) {
        priceMinSlider.addEventListener('input', function() {
            priceMinLabel.textContent = this.value + '€';
            applyFilters();
        });

        priceMaxSlider.addEventListener('input', function() {
            priceMaxLabel.textContent = this.value + '€';
            applyFilters();
        });
    }

    // Tri
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }

    // Bouton reset
    const resetBtn = document.querySelector('.reset-filters-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            document.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = c.value === 'all' || c.name === 'availability');
            document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = r.value === 'all');
            if (priceMinSlider) priceMinSlider.value = 0;
            if (priceMaxSlider) priceMaxSlider.value = 100;
            if (priceMinLabel) priceMinLabel.textContent = '0€';
            if (priceMaxLabel) priceMaxLabel.textContent = '100€';
            applyFilters();
        });
    }

    // Vue grille/liste
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.dataset.view;
            const container = document.getElementById('products-container');
            if (view === 'list') {
                container.style.gridTemplateColumns = '1fr';
            } else {
                container.style.gridTemplateColumns = '';
            }
        });
    });

    // Affichage initial
    displayProducts(allProducts);
}

// ==================== GESTION PAGE PRODUIT.HTML (DÉTAIL) ====================
if (window.location.pathname.includes('produit.html')) {
    // Récupérer l'ID du produit depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    const product = allProducts.find(p => p.id === productId);

    if (product) {
        // Mettre à jour les informations du produit
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-breadcrumb').textContent = product.name;
        document.getElementById('product-description').textContent = product.fullDescription;
        document.getElementById('product-price').textContent = product.price.toFixed(2) + '€';
        
        if (product.oldPrice) {
            document.getElementById('product-old-price').innerHTML = `<span class="old-price">${product.oldPrice.toFixed(2)}€</span>`;
            const discount = Math.round((1 - product.price / product.oldPrice) * 100);
            document.getElementById('discount-badge').textContent = `-${discount}%`;
        }

        if (product.badge) {
            document.getElementById('product-badge').textContent = product.badge;
            document.getElementById('product-badge').style.display = 'block';
        }

        // Étoiles de notation
        document.getElementById('product-rating').innerHTML = generateStars(product.rating);
        document.querySelector('.rating-text').textContent = `(${product.rating}/5)`;
        document.querySelector('.reviews-count').textContent = `${product.reviews} avis`;

        // Image principale
        document.getElementById('main-product-image').src = product.image;
        document.getElementById('main-product-image').alt = product.name;

        // Galerie de miniatures
        document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
            thumb.addEventListener('click', function() {
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                document.getElementById('main-product-image').src = this.src;
            });
        });

        // Boutons de taille
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Sélecteur de quantité
        const quantityInput = document.getElementById('quantity');
        document.getElementById('decrease-qty').addEventListener('click', function() {
            if (quantityInput.value > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
            }
        });

        document.getElementById('increase-qty').addEventListener('click', function() {
            if (quantityInput.value < 10) {
                quantityInput.value = parseInt(quantityInput.value) + 1;
            }
        });

        // Ajouter au panier depuis la page détail
        document.getElementById('add-to-cart-detail').addEventListener('click', function() {
            const quantity = parseInt(quantityInput.value);
            for (let i = 0; i < quantity; i++) {
                if (typeof addToCart === 'function') {
                    addToCart(product.id);
                }
            }
        });

        // Onglets
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
                
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });

        // Produits similaires
        const relatedProducts = allProducts
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4);

        const relatedContainer = document.getElementById('related-products');
        if (relatedContainer && relatedProducts.length > 0) {
            relatedContainer.innerHTML = relatedProducts.map(p => `
                <article class="product-card" data-id="${p.id}">
                    <div class="product-image">
                        <a href="produit.html?id=${p.id}">
                            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=Full+Beauty'">
                        </a>
                        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
                    </div>
                    <div class="product-info">
                        <h3><a href="produit.html?id=${p.id}">${p.name}</a></h3>
                        <p class="product-description">${p.description}</p>
                        <div class="product-rating">
                            ${generateStars(p.rating)}
                            <span>(${p.rating})</span>
                        </div>
                        <div class="product-footer">
                            <span class="price">${p.price.toFixed(2)}€</span>
                            <button class="add-to-cart-btn" data-id="${p.id}">
                                <i class="fas fa-cart-plus"></i> Ajouter
                            </button>
                        </div>
                    </div>
                </article>
            `).join('');

            attachProductEvents();
        }
    }
}

// ==================== FONCTIONS UTILITAIRES ====================
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalf) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

function attachProductEvents() {
    // Événements pour les boutons d'ajout au panier
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            if (typeof addToCart === 'function') {
                addToCart(productId);
            }
        });
    });

    // Événements pour les boutons wishlist
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id || this.closest('.product-card').dataset.id);
            if (typeof toggleWishlist === 'function') {
                toggleWishlist(productId);
            }
            this.classList.toggle('active');
        });
    });
}

// ==================== GESTION PAGE CONTACT ====================
if (document.getElementById('contact-form')) {
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();

        // Récupérer les valeurs du formulaire
        const nom = document.getElementById('nom').value;
        const prenom = document.getElementById('prenom').value;
        const email = document.getElementById('email').value;
        const sujet = document.getElementById('sujet').value;
        const message = document.getElementById('message').value;

        // Vérifier le RGPD
        if (!document.getElementById('rgpd').checked) {
            alert('Vous devez accepter le traitement de vos données pour envoyer le message.');
            return;
        }

        // Simuler l'envoi du formulaire
        console.log('Formulaire envoyé:', { nom, prenom, email, sujet, message });

        if (typeof showNotification === 'function') {
            showNotification('Votre message a été envoyé avec succès !');
        } else {
            alert('Votre message a été envoyé avec succès !');
        }

        // Réinitialiser le formulaire
        this.reset();
    });
}

console.log('Produits.js chargé avec succès!');
