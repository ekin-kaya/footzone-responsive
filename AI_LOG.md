# Journal d’utilisation de l’IA

Ce journal documente les usages significatifs de l’IA pendant le développement de FootZone. Le modèle ci-dessous est à dupliquer pour consigner au moins trois usages réels. La spécification est rédigée avant d’envoyer le prompt. L’analyse et les vérifications sont complétées ensuite à partir des résultats observés.

## Intégration de l’interface Stitch avec des données simulées

### 1. Spécification préalable

Les références disponibles avant cette demande étaient la [fiche de cadrage](README.md#fiche-de-cadrage), le [système de design](design/stitch_footzone_european_football_dashboard/footzone_design_system.md) et les huit exports Stitch. Le journal reste à compléter si une spécification distincte a été rédigée avant ce prompt.

### 2. Prompt réellement utilisé

```text
Je valide les fondations techniques. Nous allons maintenant développer l'interface complète de FootZone.



Utilise les huit maquettes Google Stitch et le système de design présents dans le dossier design comme références visuelles.



Respecte les couleurs, la typographie, les espacements, les cartes et la navigation des maquettes.



Développe les éléments suivants :

- Layout général de l'application.
- Navigation latérale sur desktop.
- Navigation inférieure sur mobile.
- Page d'accueil avec les cinq championnats et les résultats récents.
- Page dynamique /championnats/[code] avec classement et résultats.
- Page /clubs avec recherche et filtres par championnat.
- Page /matchs avec les résultats regroupés par championnat.

Crée des composants React réutilisables dans components/ et définis les types TypeScript dans lib/.



Pour cette étape, utilise des données simulées fondées sur les structures réelles de Football-Data.org. Nous brancherons l'API réelle dans un second temps, sans devoir modifier les composants.



Contraintes :

- Next.js App Router.
- Tailwind CSS v4 uniquement.
- TypeScript strict sans any.
- Composants serveur par défaut.
- Composants client uniquement pour les interactions.
- Approche mobile-first.
- Aucun défilement horizontal entre 320px et 1920px.
- Accessibilité au clavier.
- Navigation réellement fonctionnelle.
- Aucun bouton décoratif non fonctionnel.
- Pas de dépendances inutiles.
- Respect de AGENTS.md.

Vérifie les fichiers ignorés par Git, puis crée un premier commit des fondations techniques avant de développer l'interface.



Effectue ensuite des commits réguliers pour les différentes fonctionnalités.



Exécute npm run build et npm run lint. Vérifie les pages et le responsive. Indique précisément les tests effectués et ceux qui restent à faire.



Ne branche pas encore l'API réelle. Attends ma validation du rendu visuel.
```

### 3. Analyse technique du résultat

| Élément | Décision | Justification |
| --- | --- | --- |
| Palette, familles de polices et navigation des maquettes | Conservé | Les captures reproduisent le fond bleu nuit, les accents verts et le passage de la barre inférieure à la navigation latérale. |
| Présentation des scores sur l’accueil | Corrigé | La comparaison des premières captures avec Stitch a conduit à une carte par rencontre, avec deux lignes sur mobile et un score centré sur écran large. |
| Défilement horizontal du tableau dans l’export Stitch | Rejeté | Le tableau masque les statistiques secondaires aux plus petites largeurs et garde le rang, le club, les matchs joués et les points. |
| Liens fictifs des cartes de clubs | Rejeté | Les cartes documentent les clubs et les boutons de filtre modifient réellement la liste. |
| Appels API depuis les composants | Rejeté | Les pages consomment une couche de service typée. Le changement de source se fera dans `lib/`. |

### 4. Vérifications réellement effectuées

| Test ou commande | Conditions du test | Résultat observé |
| --- | --- | --- |
| `npm run build` et `npm run lint` | Version après les ajustements visuels | Les deux commandes terminent avec le code `0`. |
| Mise en page dans Chrome | Version compilée, huit routes à 320, 360, 390, 639, 640, 767, 768, 1023, 1024, 1280, 1440 et 1920 px | Aucun défilement horizontal dans les 96 combinaisons. Les menus correspondent aux largeurs testées. |
| Navigation et annuaire au clavier | Chrome, passage de l’accueil à la Ligue 1, ancre vers les résultats, lien d’évitement, Tab, Entrée et Échap, recherche `atletico`, filtres et état vide | Parcours, recherche, filtres et focus visible vérifiés. |
| Zoom de page à 200 % | Profil Chrome de test isolé, huit routes, puis recherche et navigation mobile | Aucun défilement horizontal avec une zone de lecture de 631 px CSS. Les interactions testées restent utilisables. |
| Championnat inconnu | `/championnats/INCONNU` sur la version compilée | L’écran « Page introuvable » et la balise `noindex` apparaissent. La réponse diffusée utilise le statut HTTP `200`. |
| Protection de `.env.local` | Règles Git, fichiers suivis et ressources publiques compilées | Le fichier est ignoré et la valeur de la clé est absente des fichiers examinés. |

## Modèle d’entrée à dupliquer

### 1. Spécification rédigée avant le prompt

- Fonctionnalité et objectif
- Comportement attendu sur mobile, tablette et ordinateur, si pertinent
- Contraintes de typage, d’accessibilité et de performance
- Critères d’acceptation

### 2. Prompt réellement utilisé

> Coller ici le texte exact du prompt envoyé.

### 3. Analyse du résultat

| Élément proposé | Décision (conservé, corrigé ou rejeté) | Justification |
| --- | --- | --- |
| | | |

### 4. Vérifications réellement effectuées

| Test ou commande | Conditions du test | Résultat observé |
| --- | --- | --- |
| | | |
