// ==================== PRODUCT DATA ====================
const products = [
    {
        id: 1,
        name: "Sérum Anti-Âge Luxe",
        description: "Formule concentrée pour une peau éclatante",
        price: 49.99,
        category: "soins-visage",
        image: "images/products/product1.jpg",
        rating: 4.5,
        badge: "Nouveau"
    },
    {
        id: 2,
        name: "Fond de Teint Mat",
        description: "Couvrance parfaite longue durée",
        price: 34.99,
        category: "maquillage",
        image: "images/products/product2.jpg",
        rating: 4.0
    },
    {
        id: 3,
        name: "Parfum Élégance",
        description: "Notes florales et boisées",
        price: 63.99,
        oldPrice: 79.99,
        category: "parfums",
        image: "images/products/product3.jpg",
        rating: 5.0,
        badge: "-20%"
    },
    {
        id: 4,
        name: "Crème Corps Hydratante",
        description: "Douceur et confort 24h",
        price: 29.99,
        category: "soins-corps",
        image: "images/products/product4.jpg",
        rating: 4.6
    },
    {
        id: 5,
        name: "Masque Purifiant",
        description: "Nettoie en profondeur",
        price: 24.99,
        category: "soins-visage",
        image: "images/products/product5.jpg",
        rating: 4.2
    },
    {
        id: 6,
        name: "Rouge à Lèvres Velours",
        description: "Tenue longue durée",
        price: 19.99,
        category: "maquillage",
        image: "images/products/product6.jpg",
        rating: 4.8,
        badge: "Nouveau"
    }
];

// ==================== SHOPPING CART ====================
let cart = [];

// Alternative: Version française avec syntaxe simplifiée
let panier = JSON.parse(localStorage.getItem('panier')) || [];

function ajouterAuPanier(produit) {
    panier.push(produit);
    localStorage.setItem('panier', JSON.stringify(panier));
    showNotification('Produit ajouté au panier !');
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('fullBeautyCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
    // Charger aussi le panier français si existe
    const savedPanier = localStorage.getItem('panier');
    if (savedPanier) {
        panier = JSON.parse(savedPanier);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('fullBeautyCart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} ajouté au panier`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Calculate cart total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=Produit'">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price.toFixed(2)}€</div>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update cart total
    cartTotal.textContent = calculateTotal().toFixed(2) + '€';
}

// ==================== CART MODAL ====================
function toggleCartModal() {
    const cartModal = document.getElementById('cart-modal');
    cartModal.classList.toggle('active');
}

// ==================== PRODUCT FILTERING ====================
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
            card.classList.add('fade-in');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ==================== WISHLIST ====================
let wishlist = [];

function loadWishlist() {
    const savedWishlist = localStorage.getItem('fullBeautyWishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
        updateWishlistUI();
    }
}

function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    
    localStorage.setItem('fullBeautyWishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

function updateWishlistUI() {
    wishlist.forEach(id => {
        const btn = document.querySelector(`[data-id="${id}"] .wishlist-btn`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

// ==================== NOTIFICATIONS ====================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s;
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add animation styles for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== SMOOTH SCROLLING ====================
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ==================== MOBILE MENU ====================
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// ==================== NEWSLETTER ====================
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        showNotification('Merci pour votre inscription !');
        e.target.reset();
    }
}

// ==================== CHECKOUT ====================
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Votre panier est vide');
        return;
    }
    
    showNotification('Redirection vers le paiement...');
    // Here you would redirect to checkout page
    console.log('Proceeding to checkout with:', cart);
}

// ==================== IMAGE FALLBACK ====================
function handleImageError(img) {
    img.src = 'https://via.placeholder.com/300x300?text=Full+Beauty';
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', function() {
    // Load saved data
    loadCart();
    loadWishlist();

    // Cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', toggleCartModal);
    }

    // Close cart button
    const closeCart = document.querySelector('.close-cart');
    if (closeCart) {
        closeCart.addEventListener('click', toggleCartModal);
    }

    // Close cart when clicking outside
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                toggleCartModal();
            }
        });
    }

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            addToCart(productId);
        });
    });

    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.closest('.product-card').dataset.id);
            toggleWishlist(productId);
            this.classList.toggle('active');
        });
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Filter products
            const category = this.dataset.filter;
            filterProducts(category);
        });
    });

    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            // Scroll to products section
            smoothScroll('#produits');
            // Activate corresponding filter
            setTimeout(() => {
                const filterBtn = document.querySelector(`[data-filter="${category}"]`);
                if (filterBtn) {
                    filterBtn.click();
                }
            }, 500);
        });
    });

    // Navigation links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                smoothScroll(href);
            }
        });
    });

    // CTA button
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            smoothScroll('#produits');
        });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }

    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    // Image error handling
    document.querySelectorAll('.product-image img, .cart-item-image img').forEach(img => {
        img.addEventListener('error', function() {
            handleImageError(this);
        });
    });

    // Add fade-in animation to products on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
});

// ==================== SEARCH FUNCTIONALITY ====================
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', function() {
        const searchTerm = prompt('Rechercher un produit:');
        if (searchTerm) {
            const productCards = document.querySelectorAll('.product-card');
            let found = false;
            
            productCards.forEach(card => {
                const productName = card.querySelector('h3').textContent.toLowerCase();
                if (productName.includes(searchTerm.toLowerCase())) {
                    card.classList.remove('hidden');
                    card.classList.add('fade-in');
                    found = true;
                } else {
                    card.classList.add('hidden');
                }
            });

            if (!found) {
                showNotification('Aucun produit trouvé');
                filterProducts('all');
            } else {
                // Scroll to products
                smoothScroll('#produits');
                // Update filter buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
            }
        }
    });
}

// ==================== HEADER SCROLL ANIMATION ====================
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    }
});

// ==================== CONTACT FORM HANDLER ====================
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Merci pour votre message ! Nous vous répondrons sous 24h.');
            form.reset();
        });
    }
});

console.log('Full Beauty - Site chargé avec succès!');
