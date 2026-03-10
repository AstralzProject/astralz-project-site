# 🚀 Guide Rapide - Astralz'Project

**Démarrage en 3 secondes !**

## Option 1 : Ouvrir directement (Le plus simple)
Double-cliquez sur `index.html`

## Option 2 : Avec un serveur local (Recommandé)

### Sur Windows (PowerShell) :
```powershell
python -m http.server 8000
```
Puis ouvrez `http://localhost:8000`

### Sur Mac/Linux (Terminal) :
```bash
python3 -m http.server 8000
```
Puis ouvrez `http://localhost:8000`

### Avec npm :
```bash
npm install
npm start
```

---

## 📝 Pour Modifier le Site

### Texte et contenu
1. Ouvrez `index.html` dans un éditeur (VS Code, Notepad, etc.)
2. Trouvez le texte à modifier
3. Changez-le
4. Sauvegardez (Ctrl+S)
5. Rafraîchissez le navigateur (F5)

### Couleurs & Design
1. Ouvrez `css/styles.css`
2. Trouvez `:root {` au début
3. Changez les valeurs des variables (ex: `--color-accent: #6366f1;`)
4. Sauvegardez et rafraîchissez

### Ajouter une section
- Dupliquez une section existante dans `index.html`
- Modifiez le contenu
- Sauvegardez

### Ajouter une nouvelle page
- Copiez `pages/about.html`
- Renommez-la (ex: `pages/galerie.html`)
- Modifiez le contenu
- Ajouter un lien dans la navigation

---

## 🎨 Astuces Utiles

**Changer l'email de contact :**

Dans tous les fichiers HTML, cherchez `astralz.project@outlook.fr` et remplacez par votre email.

**Changer les réseaux sociaux :**

Dans `pages/contact.html` et `index.html`, modifiez les URLs des liens sociaux.

**Ajouter des images :**

1. Placez l'image dans `assets/images/`
2. Insérez dans le HTML : `<img src="assets/images/nom.jpg" alt="Description">`

**Tester sur mobile :**

Ouvrez le navigateur, appuyez sur F12, puis Ctrl+Shift+M

---

## 🌐 Déployer Gratuitement

### GitHub Pages (Gratuit)
1. Créez un compte GitHub
2. Créez un nouveau repo
3. Uploadez les fichiers
4. Settings → Pages → Deploy from branch main
5. Accédez à `https://votre-username.github.io/astralz-project`

### Netlify (Gratuit)
1. Allez sur https://netlify.com
2. Connectez votre GitHub
3. Sélectionnez ce repo
4. Cliquez sur Deploy
5. Votre site est en ligne !

### Vercel (Gratuit)
1. Allez sur https://vercel.com
2. Importez ce repo GitHub
3. Cliquez sur Deploy
4. Votre site est en ligne !

---

## ⚠️ Erreurs Courantes

**"Le CSS ne s'affiche pas"**
- Vérifiez le chemin : `<link rel="stylesheet" href="css/styles.css">`
- Videz le cache (Ctrl+Shift+Suppr ou Cmd+Shift+Suppr)

**"Les images ne s'affichent pas"**
- Vérifiez le chemin correct de l'image
- Utilisez des chemins relatifs : `assets/images/nom.jpg`

**"Les liens ne fonctionnent pas"**
- Vérifiez que le chemin commence par `../` si vous montez un dossier
- Vérifiez l'extension `.html`

---

## 💡 Prochaines Étapes

✅ Customizer les couleurs
✅ Modifier le texte et images
✅ Ajouter vos réseaux sociaux
✅ Déployer en ligne
✅ Partager le site !

---

**Besoin d'aide ?** Consultez `README.md` pour plus de détails ou l'email : `astralz.project@outlook.fr`

---

*Créé pour Astralz'Project ⚡*
