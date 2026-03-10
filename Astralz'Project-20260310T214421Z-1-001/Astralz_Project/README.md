# 🚀 Astralz'Project - Site Web Officiel

Site web professionnel pour **Astralz'Project**, un projet d'innovation technologique fondé en 2026 par Antonio Cimmino.

## 📋 Table des Matières

- [À propos](#à-propos)
- [Structure du Projet](#structure-du-projet)
- [Démarrage Rapide](#démarrage-rapide)
- [Guide de Modification](#guide-de-modification)
- [Technologies Utilisées](#technologies-utilisées)
- [Personnalisation](#personnalisation)
- [Déploiement](#déploiement)
- [Support & Contact](#support--contact)

---

## 📖 À propos

Astralz'Project est une initiative d'innovation centrée sur :
- ⚡ **Électronique** - Conception et prototypage
- 💻 **Programmation** - Développement full-stack
- 🤖 **Robotique & IA** - Intelligence artificielle et automatisation
- 🎨 **Créativité** - Solutions technologiques originales

Ce site serve de portfolio, plateforme de présentation et hub communautaire.

---

## 📁 Structure du Projet

```
Astralz'Project/
├── index.html                      # Page d'accueil principale
├── 404.html                        # Page d'erreur 404
├── README.md                       # Ce fichier
├── css/
│   └── styles.css                  # Feuille de styles principale
├── js/
│   └── script.js                   # Script JavaScript interactif
├── assets/
│   └── images/                     # Dossier pour les images
└── pages/
    ├── about.html                  # Page "À propos"
    ├── projects.html               # Page des projets détaillés
    ├── technologies.html           # Page des technologies
    └── contact.html                # Page de contact
```

### Explication des dossiers

**`css/`** - Contient toutes les feuilles de style CSS
- `styles.css` : Styles principaux avec variables CSS, responsive design

**`js/`** - Contient le code JavaScript
- `script.js` : Navigation, animations, interactions utilisateur

**`pages/`** - Pages supplémentaires
- `about.html` : Timeline et informations sur le projet
- `projects.html` : Détails complets des projets
- `technologies.html` : Stack technologique détaillée
- `contact.html` : Formulaire et informations de contact

**`assets/images/`** - Emplacements pour les images personnalisées

---

## 🚀 Démarrage Rapide

### 1. Ouvrir le site localement

**Option A : Directement dans le navigateur**
- Double-cliquez sur `index.html`
- Ou glissez-déposez `index.html` dans le navigateur

**Option B : Avec un serveur local (recommandé)**

```bash
# Avec Python 3
python -m http.server 8000

# Ou avec Python 2
python -m SimpleHTTPServer 8000

# Ou avec Node.js (si installed)
npx http-server
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

### 2. Explorer le site

- **Page d'accueil** : Présentation générale et appel à l'action
- **À propos** : Histoire, mission, valeurs et présentation du fondateur
- **Projets** : Détails techniques des projets en cours
- **Technologies** : Stack complète et expertise
- **Contact** : Formulaire et réseaux sociaux

---

## ✏️ Guide de Modification

### Modification du contenu

#### 1. Changer le texte ou les images

**Dans `index.html` :**
- Trouvez la section que vous voulez modifier
- Changez le texte directement
- Remplacez les emojis par des icônes ou images

Exemple :
```html
<!-- Original -->
<h1 class="hero-title">Astralz'Project</h1>

<!-- Modifié -->
<h1 class="hero-title">Mon Nouveau Titre</h1>
```

#### 2. Ajouter des projets

Dans `pages/projects.html`, dupliquez une carte de projet :

```html
<!-- Trouver une existante et copier cette structure -->
<div class="project-detailed-card" data-category="robotics">
    <div class="project-header">
        <span class="project-category">Robotique</span>
        <span class="project-status">En cours</span>
    </div>
    <div class="project-icon-large">🤖</div>
    <h3>Votre Projet</h3>
    <!-- ... reste du contenu ... -->
</div>
```

#### 3. Modifier les liens de contact

**Adresse email :**
- Dans `index.html`, trouvez `astralz.project@outlook.fr`
- Remplacez par votre email
- Rechercher dans tous les fichiers pour modifier partout

**Réseaux sociaux :**
- Dans `pages/contact.html`, modifiez les URLs dans les liens
- Trouvez `https://www.tiktok.com` et remplacez par votre lien

### Modification du design et couleurs

#### Changer les couleurs principales

Éditez `css/styles.css` au début du fichier :

```css
:root {
    --color-primary: #0f172a;        /* Bleu très foncé */
    --color-accent: #6366f1;         /* Violet/Indigo - MODIFIER CETTE LIGNE */
    --color-accent-bright: #a78bfa;  /* Violet brillant */
    /* ... autres variables ... */
}
```

**Couleurs proposées :**
- Bleu : `#3b82f6`
- Vert : `#10b981`
- Rose : `#ec4899`
- Orange : `#f97316`

#### Changer les fonts

Modifiez les imports dans `index.html` et les fichiers `pages/*.html` :

```html
<!-- Actuel -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap">

<!-- Nouvelle font -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;600;700&display=swap">
```

Puis mettez à jour dans `styles.css` :

```css
:root {
    --font-primary: 'Roboto', sans-serif;  /* Changé */
}
```

### Modification du responsive design

Les breakpoints se trouvent à la fin de `css/styles.css` :

```css
/* Tablets - 768px et moins */
@media (max-width: 768px) { ... }

/* Mobile - 480px et moins */
@media (max-width: 480px) { ... }
```

Vous pouvez ajouter d'autres breakpoints :

```css
@media (max-width: 1024px) {
    /* Changements pour tablettes larges */
}
```

---

## 🛠️ Technologies Utilisées

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Design responsive, animations, flexbox/grid
- **JavaScript Vanilla** - Interactions sans dépendances externes

### Librairies CDN utilisées
- **Google Fonts** - Typographie moderne

### Pas de framework lourd
Le site est optimisé pour être léger et rapide, sans React, Vue ou similaire.

---

## 🎨 Personnalisation

### 1. Ajouter un favicon

Créez un fichier `favicon.ico` et ajoutez dans le `<head>` de chaque HTML :

```html
<link rel="icon" type="image/x-icon" href="assets/favicon.ico">
```

### 2. Ajouter des images

1. Placez vos images dans `assets/images/`
2. Référencez-les dans les fichiers HTML

Exemple :
```html
<img src="assets/images/project-1.jpg" alt="Description">
```

### 3. Ajouter Google Analytics

Dans la balise `</body>`, avant la fin du fichier :

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-XXXXXXXXX-X"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'UA-XXXXXXXXX-X');
</script>
```

### 4. Utiliser Tailwind CSS (optionnel)

Si vous préférez Tailwind à la place du CSS personnalisé :

```html
<script src="https://cdn.tailwindcss.com"></script>
```

Remplacez les classes CSS par Tailwind.

---

## 🚀 Déploiement

### Option 1 : GitHub Pages (Gratuit & Simple)

1. Créez un repo GitHub
2. Poussez les fichiers
3. Allez dans Settings → Pages
4. Sélectionnez la branche `main`
5. Le site sera disponible à `https://votre-username.github.io/repo-name`

### Option 2 : Netlify (Gratuit & Facile)

1. Visitez https://netlify.com
2. Connectez votre GitHub
3. Sélectionnez votre repo
4. Cliquez sur "Deploy"

### Option 3 : Vercel (Gratuit & Rapide)

1. Visitez https://vercel.com
2. Importez votre repo GitHub
3. Cliquez sur "Deploy"

### Option 4 : Hébergement Web Traditionnel

1. Uploadez via FTP les fichiers vers votre hébergeur
2. Configurez votre domaine vers le serveur

---

## 📝 Commentaires du Code

Le code est largement commenté pour faciliter les modifications :

### Structure des commentaires CSS

```css
/* ============================================================================
   NOM DE LA SECTION
   Description brève
   ============================================================================ */
```

### Structure des commentaires JavaScript

```javascript
// ============================================================================
// NUMÉRO. DESCRIPTION DE LA FONCTIONNALITÉ
// ============================================================================
```

Chaque section comprend des explications étape par étape.

---

## 🐛 Troubleshooting

### Les styles ne s'appliquent pas

- Vérifiez que le chemin du CSS est correct
- Videz le cache du navigateur (Ctrl+Shift+R ou Cmd+Shift+R)
- Vérifiez que le fichier CSS existe et n'a pas d'erreur de syntaxe

### Le menu mobile ne fonctionne pas

- Vérifiez que le JavaScript est chargé
- Ouvrez la console (F12) pour voir les erreurs
- Vérifiez que la balise `.menu-toggle` existe

### Les liens ne mènent nulle part

- Vérifiez que le chemin relatif est correct
- Les chemins relatifs commencent par `../` pour remonter
- Les chemins absolus commencent par `/`

---

## 📞 Support & Contact

**Email Principal :** astralz.project@outlook.fr

**Réseaux Sociaux :**
- TikTok : https://tiktok.com
- GitHub : https://github.com
- Discord : https://discord.gg

**Questions ou Suggestions :**
Consultez la page de contact du site ou envoyez un email.

---

## 📄 Licence

Ce projet est créé pour Astralz'Project. Utilisez-le pour votre usage personnel ou commercial.

---

## ✨ Dernières Notes

- **Ne supprimez pas les commentaires** - Ils aident pour les modifications futures
- **Testez sur mobile** - Le responsive design est important
- **Gardez un backup** - Archivez une version avant des modifications majeures
- **Utilisez Git** - Si possible, versionez vos changements

---

**Créé avec passion pour Astralz'Project ⚡**

*Dernière mise à jour : Mars 2026*
