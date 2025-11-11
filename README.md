# Full Beauty - Site E-Commerce de Produits de Beauté

## 📋 Description

Full Beauty est un site e-commerce moderne et responsive dédié à la vente de produits de beauté bio et naturels. Le site propose une expérience utilisateur complète avec navigation intuitive, filtres de recherche avancés, panier d'achat interactif et design élégant.

## ✨ Fonctionnalités

### Pages principales
- **Page d'accueil** (`index.html`) : Présentation des produits phares, catégories et hero section
- **Page Produits** (`produits.html`) : Catalogue complet avec filtres avancés et tri
- **Page Détail Produit** (`produit.html`) : Vue détaillée avec galerie d'images, avis et recommandations
- **Page Contact** (`contact.html`) : Formulaire de contact, carte et FAQ

### Fonctionnalités E-Commerce
- 🛒 Panier d'achat interactif avec localStorage
- ❤️ Liste de favoris (wishlist)
- 🔍 Recherche de produits
- 🏷️ Filtrage par catégorie, prix, note et disponibilité
- 📊 Tri des produits (prix, nom, note, nouveautés)
- ⭐ Système de notation et avis clients
- 📱 Design 100% responsive

### Optimisations
- ✅ SEO optimisé (balises meta, Open Graph, Schema.org)
- ✅ Images lazy loading
- ✅ Accessibilité (ARIA labels)
- ✅ Performance optimisée
- ✅ Compatible tous navigateurs modernes

## 📁 Structure du Projet

```
full-beauty/
│
├── index.html              # Page d'accueil
├── produits.html           # Page liste des produits
├── produit.html            # Page détail produit
├── contact.html            # Page de contact
│
├── css/
│   ├── style.css           # Styles globaux
│   └── produits.css        # Styles pages produits/contact
│
├── js/
│   ├── script.js           # Scripts globaux (panier, navigation)
│   └── produits.js         # Logique produits et filtres
│
├── images/                 # Images des produits
│   ├── products/
│   │   ├── product1.jpg
│   │   ├── product2.jpg
│   │   └── ...
│   └── README.md
│
└── ressources/             # Ressources diverses
    └── favicon.ico
```

## 🚀 Installation et Utilisation

### Méthode simple
1. Téléchargez tous les fichiers
2. Ouvrez `index.html` dans votre navigateur
3. Aucune installation requise !

### Pour le développement
```bash
# Cloner ou télécharger le projet
cd full-beauty

# Ouvrir avec un serveur local (optionnel mais recommandé)
# Avec Python 3
python -m http.server 8000

# Avec Node.js
npx serve

# Puis ouvrir http://localhost:8000
```

## 🎨 Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Design moderne avec Flexbox et Grid
- **JavaScript (Vanilla)** : Interactions dynamiques
- **Font Awesome 6.4** : Icônes
- **LocalStorage** : Sauvegarde panier et favoris

## 🎯 Fonctionnalités Détaillées

### Panier d'Achat
- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique du total
- Sauvegarde automatique (localStorage)
- Modal responsive

### Filtres et Recherche (produits.html)
- Filtre par catégorie (Soins visage, Maquillage, Parfums, Soins corps)
- Filtre par prix (slider)
- Filtre par note client
- Filtre par disponibilité (en stock, promo, nouveautés)
- Tri multiple (prix, nom, note, date)
- Vue grille/liste

### Page Produit (produit.html)
- Galerie d'images avec miniatures
- Sélection de taille
- Sélecteur de quantité
- Onglets informatifs (Description, Ingrédients, Utilisation, Avis)
- Système de notation détaillé
- Produits similaires
- Boutons de partage réseaux sociaux

### Page Contact (contact.html)
- Formulaire complet
- Validation des champs
- Carte Google Maps intégrée
- Informations de contact
- Section FAQ
- Liens réseaux sociaux

## 📱 Responsive Design

Le site s'adapte automatiquement à tous les écrans :
- 📱 Mobile (< 480px)
- 📱 Tablette (481px - 768px)
- 💻 Desktop (769px - 1024px)
- 🖥️ Large Desktop (> 1024px)

## 🎨 Personnalisation

### Couleurs (dans `css/style.css`)
```css
:root {
    --primary-color: #d4a574;      /* Doré */
    --secondary-color: #8b6f47;    /* Marron */
    --dark-color: #2c2c2c;         /* Noir */
    --light-color: #f8f8f8;        /* Gris clair */
}
```

### Ajouter des Produits
Modifiez le tableau `allProducts` dans `js/produits.js` :
```javascript
{
    id: 11,
    name: "Nom du produit",
    description: "Description courte",
    fullDescription: "Description complète",
    price: 29.99,
    category: "soins-visage",  // ou maquillage, parfums, soins-corps
    image: "images/products/product11.jpg",
    rating: 4.5,
    reviews: 100,
    inStock: true
}
```

## 📸 Images

Placez vos images de produits dans `images/products/` avec les formats recommandés :
- Format : JPG ou PNG
- Dimensions : 600x600px minimum
- Poids : < 200KB optimisé

## 🌐 SEO et Référencement

Le site inclut :
- Balises meta optimisées
- Open Graph pour réseaux sociaux
- Microdonnées Schema.org
- Sitemap friendly
- URLs propres
- Images avec attributs alt
- Chargement lazy des images

## 🔧 Compatibilité Navigateurs

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 📝 TODO / Améliorations Futures

- [ ] Backend pour gestion des commandes
- [ ] Système de paiement (Stripe/PayPal)
- [ ] Comptes utilisateurs
- [ ] Historique des commandes
- [ ] Notifications push
- [ ] Mode sombre
- [ ] Multilingue (FR/EN)
- [ ] Comparateur de produits

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 👤 Auteur

**Full Beauty Team**
- Website: https://fullbeauty.fr
- Email: contact@fullbeauty.fr

## 🙏 Remerciements

- Font Awesome pour les icônes
- Google Fonts pour les polices
- Unsplash/Pexels pour les images de démonstration

---

**Note**: Ce projet est un template/démo. Pour une utilisation en production, ajoutez un backend sécurisé et un système de paiement conforme.

Fait avec ❤️ par Full Beauty Team
