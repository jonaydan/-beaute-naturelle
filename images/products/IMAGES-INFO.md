# 🖼️ Images des Produits Full Beauty

## Images actuellement disponibles

Toutes les images ont été créées au format SVG pour une qualité optimale et un chargement rapide.

### Liste des images de produits :

1. ✅ **product1.svg** - Sérum Anti-Âge Luxe (Soins Visage)
   - Icône : 💧
   - Couleur : Rose pâle (#FFE4E1)
   - Dimensions : 600x600px

2. ✅ **product2.svg** - Fond de Teint Mat (Maquillage)
   - Icône : 💄
   - Couleur : Beige (#F5DEB3)
   - Dimensions : 600x600px

3. ✅ **product3.svg** - Parfum Élégance (Parfums)
   - Icône : 🌸
   - Couleur : Lavande (#E6E6FA)
   - Dimensions : 600x600px

4. ✅ **product4.svg** - Crème Corps Hydratante (Soins Corps)
   - Icône : ✨
   - Couleur : Jaune doux (#F0E68C)
   - Dimensions : 600x600px

5. ✅ **product5.svg** - Masque Purifiant (Soins Visage)
   - Icône : 🌿
   - Couleur : Vert pâle (#98FB98)
   - Dimensions : 600x600px

6. ✅ **product6.svg** - Rouge à Lèvres Velours (Maquillage)
   - Icône : 💋
   - Couleur : Rose (#FFB6C1)
   - Dimensions : 600x600px

## Caractéristiques des images

### Format SVG
- ✅ Qualité vectorielle (ne pixelise jamais)
- ✅ Poids léger (< 5KB par image)
- ✅ Compatible tous navigateurs
- ✅ Responsive automatique
- ✅ Chargement ultra-rapide

### Design
- Dégradé harmonieux
- Cercles décoratifs subtils
- Icône emoji représentative
- Nom du produit
- Catégorie
- Logo "FULL BEAUTY"

## Réutilisation des images

Les produits 7-10 réutilisent les images 1-4 :
- Produit 7 utilise product1.svg
- Produit 8 utilise product2.svg
- Produit 9 utilise product3.svg
- Produit 10 utilise product4.svg

## Comment remplacer par vos propres images

### Option 1 : Utiliser le générateur HTML
1. Ouvrez `generate-images.html` dans votre navigateur
2. Cliquez sur "Télécharger" sous chaque image
3. Sauvegardez les images dans `images/products/`

### Option 2 : Remplacer par vos photos
1. Préparez vos photos de produits (600x600px recommandé)
2. Nommez-les product1.jpg, product2.jpg, etc.
3. Placez-les dans `images/products/`
4. Les images SVG seront automatiquement remplacées si vous utilisez .jpg

### Option 3 : Utiliser des images en ligne
Remplacez les chemins dans `js/produits.js` :
```javascript
image: "https://votresite.com/images/produit1.jpg"
```

## Formats recommandés pour vos propres images

### Photos de produits professionnelles
- Format : JPG ou PNG
- Dimensions : 600x600px minimum (carré)
- Fond : Blanc ou transparent
- Poids : < 200KB par image (optimisé)
- Qualité : 85-90%

### Outils de compression recommandés
- TinyPNG.com
- Squoosh.app
- ImageOptim (Mac)
- RIOT (Windows)

## Structure des dossiers images

```
images/
├── products/
│   ├── product1.svg  ✅
│   ├── product2.svg  ✅
│   ├── product3.svg  ✅
│   ├── product4.svg  ✅
│   ├── product5.svg  ✅
│   ├── product6.svg  ✅
│   └── README.md     ✅
└── (autres dossiers à venir)
```

## Sources d'images gratuites

Si vous avez besoin d'images temporaires ou d'inspiration :

### Photos de cosmétiques gratuites
- **Unsplash** : https://unsplash.com/s/photos/cosmetics
- **Pexels** : https://www.pexels.com/search/beauty-products/
- **Pixabay** : https://pixabay.com/images/search/cosmetics/
- **Freepik** : https://www.freepik.com/free-photos-vectors/cosmetics

### Générateurs de mockups
- **Smartmockups** : Pour créer des présentations de produits
- **Placeit** : Mockups de cosmétiques
- **Canva** : Templates de produits beauté

## Conseils pour de belles photos produits

1. **Éclairage** : Lumière naturelle ou softbox
2. **Fond** : Blanc uni ou dégradé subtil
3. **Angle** : Vue de face légèrement en perspective
4. **Contexte** : Ajouter des éléments décoratifs (fleurs, feuilles)
5. **Cohérence** : Même style pour tous les produits

## Fallback automatique

Le site inclut un système de fallback automatique :
- Si une image SVG ne charge pas → placeholder via.placeholder.com
- Les images sont en lazy loading pour optimiser les performances
- Attributs alt pour l'accessibilité et le SEO

## Questions fréquentes

**Q : Puis-je utiliser des images de différentes tailles ?**
R : Oui, mais privilégiez le format carré (1:1) pour un rendu optimal.

**Q : Les SVG fonctionnent-ils partout ?**
R : Oui, tous les navigateurs modernes supportent le SVG.

**Q : Comment ajouter plus de produits ?**
R : Créez de nouvelles images (product7.svg, product8.svg...) et mettez à jour `js/produits.js`

---

**Note** : Les images SVG actuelles sont des placeholders élégants. Pour une boutique en production, utilisez des photos professionnelles de vos vrais produits.

Besoin d'aide ? Consultez le README.md principal ! 📚
