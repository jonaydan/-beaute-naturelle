# 🎯 Template Engines pour Code Court

## Syntaxe `<% %>`

### 1. **EJS (Embedded JavaScript)** - Le plus populaire avec `<% %>`

```ejs
<!-- EJS Template -->
<!DOCTYPE html>
<html>
<head>
    <title><%= title %></title>
</head>
<body>
    <h1><%= heading %></h1>
    
    <!-- Boucle sur les produits -->
    <% products.forEach(product => { %>
        <div class="product-card">
            <h3><%= product.name %></h3>
            <p><%= product.price %>€</p>
            <img src="<%= product.image %>" alt="<%= product.name %>">
        </div>
    <% }); %>
    
    <!-- Condition -->
    <% if (user.isLoggedIn) { %>
        <p>Bienvenue <%= user.name %></p>
    <% } else { %>
        <a href="/login">Se connecter</a>
    <% } %>
</body>
</html>
```

**Installation EJS :**
```bash
npm install ejs
```

**Utilisation avec Node.js :**
```javascript
// server.js
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index', {
        title: 'Beauté Naturelle',
        products: [
            { name: 'Crème Bio', price: 24.99, image: 'product1.jpg' },
            { name: 'Sérum', price: 49.99, image: 'product2.jpg' }
        ]
    });
});
```

---

### 2. **ERB (Embedded Ruby)** - Pour Ruby/Rails

```erb
<!-- ERB Template -->
<h1><%= @title %></h1>

<% @products.each do |product| %>
    <div class="product">
        <h3><%= product.name %></h3>
        <p><%= product.price %> €</p>
    </div>
<% end %>
```

---

### 3. **ASP.NET Razor** - Pour C# (syntaxe `@`)

```razor
<!-- Razor Template -->
<h1>@Model.Title</h1>

@foreach (var product in Model.Products)
{
    <div class="product">
        <h3>@product.Name</h3>
        <p>@product.Price €</p>
    </div>
}
```

---

## Alternatives Modernes (syntaxe différente)

### 4. **Handlebars** - Syntaxe `{{ }}`

```handlebars
<!-- Handlebars Template -->
<h1>{{title}}</h1>

{{#each products}}
    <div class="product">
        <h3>{{name}}</h3>
        <p>{{price}} €</p>
    </div>
{{/each}}
```

---

### 5. **Pug (ex-Jade)** - Syntaxe indentation

```pug
//- Pug Template
doctype html
html
    head
        title= title
    body
        h1= heading
        each product in products
            .product-card
                h3= product.name
                p= product.price + '€'
```

---

### 6. **Nunjucks** - Syntaxe `{{ }}` et `{% %}`

```nunjucks
<!-- Nunjucks Template -->
<h1>{{ title }}</h1>

{% for product in products %}
    <div class="product">
        <h3>{{ product.name }}</h3>
        <p>{{ product.price }} €</p>
    </div>
{% endfor %}
```

---

## 🎯 Recommandation pour votre projet

### Pour **Beauté Naturelle**, je recommande **EJS** parce que :

✅ Syntaxe `<% %>` que vous cherchez
✅ Compatible avec votre code HTML existant
✅ Facile à apprendre (JavaScript pur)
✅ Parfait pour Node.js/Express
✅ Pas besoin de tout réécrire

---

## 📦 Setup Rapide EJS pour votre projet

### 1. Créer un serveur Node.js

```bash
# Initialiser le projet
cd c:\Users\barna\Desktop\full-beauty
npm init -y

# Installer les dépendances
npm install express ejs
```

### 2. Créer `server.js`

```javascript
const express = require('express');
const app = express();
const PORT = 3000;

// Configurer EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Servir les fichiers statiques
app.use(express.static('public'));

// Données produits
const products = [
    {
        id: 1,
        name: "Sérum Anti-Âge Luxe",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop",
        category: "soins-visage"
    },
    {
        id: 2,
        name: "Fond de Teint Mat",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&h=600&fit=crop",
        category: "maquillage"
    }
];

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Beauté Naturelle',
        products: products
    });
});

app.get('/produits', (req, res) => {
    res.render('produits', {
        title: 'Nos Produits',
        products: products
    });
});

app.listen(PORT, () => {
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
```

### 3. Restructurer le projet

```
full-beauty/
├── server.js              # Serveur Node.js
├── package.json
├── views/                 # Templates EJS
│   ├── index.ejs
│   ├── produits.ejs
│   ├── produit.ejs
│   ├── contact.ejs
│   └── partials/
│       ├── header.ejs
│       ├── footer.ejs
│       └── product-card.ejs
├── public/                # Fichiers statiques
│   ├── css/
│   ├── js/
│   └── images/
└── node_modules/
```

### 4. Exemple `views/index.ejs`

```ejs
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title><%= title %></title>
    <link rel="stylesheet" href="/css/style.css">
</head>
<body>
    <%- include('partials/header') %>
    
    <section class="hero">
        <h1>La beauté <span>naturelle</span> à portée de main</h1>
    </section>
    
    <section class="products">
        <h2>Nos Best-Sellers</h2>
        <div class="product-grid">
            <% products.forEach(product => { %>
                <%- include('partials/product-card', { product: product }) %>
            <% }); %>
        </div>
    </section>
    
    <%- include('partials/footer') %>
    
    <script src="/js/script.js"></script>
</body>
</html>
```

### 5. Exemple `views/partials/product-card.ejs`

```ejs
<div class="product-card" data-id="<%= product.id %>">
    <img src="<%= product.image %>" alt="<%= product.name %>" loading="lazy">
    <div class="product-info">
        <h3><%= product.name %></h3>
        <p class="price"><%= product.price %>€</p>
        <button onclick="ajouterAuPanier({
            nom: '<%= product.name %>',
            prix: <%= product.price %>
        })" class="btn">Ajouter au panier</button>
    </div>
</div>
```

### 6. Démarrer le serveur

```bash
node server.js
```

Puis ouvrir : `http://localhost:3000`

---

## 🔥 Avantages d'utiliser EJS

### Avant (HTML répétitif) :
```html
<div class="product-card">
    <h3>Sérum Anti-Âge</h3>
    <p>49.99€</p>
</div>
<div class="product-card">
    <h3>Fond de Teint</h3>
    <p>34.99€</p>
</div>
<div class="product-card">
    <h3>Parfum</h3>
    <p>63.99€</p>
</div>
```

### Après (EJS court) :
```ejs
<% products.forEach(p => { %>
    <div class="product-card">
        <h3><%= p.name %></h3>
        <p><%= p.price %>€</p>
    </div>
<% }); %>
```

---

## 📚 Syntaxes EJS

| Syntaxe | Usage |
|---------|-------|
| `<%= variable %>` | Affiche et échappe le HTML |
| `<%- variable %>` | Affiche sans échapper (HTML brut) |
| `<% code %>` | Exécute du code JavaScript |
| `<%# commentaire %>` | Commentaire (non affiché) |
| `<%- include('partial') %>` | Inclut un partial |

---

## 🚀 Autres Options Légères

### **Lit-html** (Frontend, sans serveur)
```javascript
import {html, render} from 'lit-html';

const template = (products) => html`
    ${products.map(p => html`
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>${p.price}€</p>
        </div>
    `)}
`;

render(template(products), document.body);
```

### **Alpine.js** (Frontend, inline templates)
```html
<div x-data="{ products: [...] }">
    <template x-for="product in products">
        <div class="product-card">
            <h3 x-text="product.name"></h3>
            <p x-text="product.price + '€'"></p>
        </div>
    </template>
</div>
```

---

## 💡 Question pour toi

Tu veux que je :

1. ✅ **Convertir ton site actuel en EJS** ?
2. ✅ Créer le `server.js` avec Express ?
3. ✅ Restructurer en `views/` avec partials ?
4. ✅ Garder le HTML statique mais ajouter un système de build ?

Dis-moi ce que tu préfères ! 🚀
