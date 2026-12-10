# FTTH Training

**EN:** FTTH deployment training app with a 48-question bank, timed exam and power budget calculator. Open `index.html`.

**AR:** تطبيق للتدرب على نشر شبكة FTTH: بنك من 48 سؤالاً وامتحان موقّت وحاسبة الميزانية البصرية. افتح الملف `index.html`.

Application web d'entraînement au déploiement FTTH. HTML, CSS et JavaScript purs, sans installation.

## Fonctionnalités

- 48 questions réparties en 6 thèmes, avec explications
- Mode entraînement (correction immédiate)
- Mode examen chronométré
- Révision des erreurs
- Calculateur de bilan optique
- Rubrique « Fibres » : monomode, multimode et types de câbles
- Progression enregistrée dans le navigateur
- Mode sombre automatique
- Aspect d'application mobile, installable et utilisable hors ligne (PWA)
- Français, English, العربية (affichage de droite à gauche)

## Lancer l'application

Téléchargez tous les fichiers dans un même dossier, puis ouvrez `index.html` dans un navigateur.

## Mettre en ligne avec GitHub Pages

1. Créez un dépôt **public** (par exemple `ftth-training`).
2. **Add file → Upload files**, ajoutez tous les fichiers, puis **Commit changes**.
3. **Settings → Pages → Source : Deploy from a branch**, choisissez `main` et `/ (root)`, puis **Save**.
4. Après quelques minutes : `https://VOTRE-NOM.github.io/ftth-training/`

## Installer sur un téléphone

Après publication sur GitHub Pages, ouvrez l'adresse sur le téléphone :

- **Android (Chrome)** : menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil »
- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil »

## Ajouter une question

Dans `questions.js`, ajoutez une ligne dans un thème :

```js
["Ma question ?", ["Bonne réponse", "Faux 1", "Faux 2", "Faux 3"], 0, "Explication."],
```

Ajoutez la question à la même position dans `questions.en.js` et `questions.ar.js`.

Séparez les lignes par des virgules. Le chiffre indique la position de la bonne réponse (0 = la première). Les choix sont mélangés à l'affichage.

## Idées d'évolution

- [ ] Questions avec images (traces OTDR, boîtiers)

## Avertissement

Contenu pédagogique. Les valeurs sont indicatives : appliquez les normes et le cahier des charges de votre opérateur.

## Licence

MIT, voir `LICENSE`.
