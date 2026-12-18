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

## Branchement à Football-Data.org

### 1. Spécification préalable

Le [cadrage](README.md#fiche-de-cadrage), les quatre endpoints déjà testés et le rendu Stitch validé existaient avant la demande. Une spécification séparée peut être ajoutée à cette entrée si elle a été rédigée avant le prompt.

### 2. Prompt réellement utilisé

```text
Je valide le rendu visuel de FootZone. Nous allons maintenant connecter l'application à l'API réelle Football-Data.org.

- Utilise la clé FOOTBALL_API_KEY présente dans .env.local exclusivement côté serveur.
- Remplace les données simulées par les données réelles.
- Exploite les quatre endpoints précédemment validés : competitions, standings, teams et matches.
- Récupère les vrais logos des clubs et des championnats.
- Conserve le design Stitch actuel.
- Conserve les fonctionnalités de recherche, de filtrage et de navigation.
- Adapte les types TypeScript aux réponses réelles de l'API, sans any.
- Mets en place une stratégie de cache compatible avec la version de Next.js installée et les quotas de l'API.
- Ajoute les états de chargement, d'erreur et d'absence de résultats.
- Évite les requêtes redondantes.
- Ne présente jamais des données simulées comme des données réelles.
- Vérifie la sécurité de la clé API.
- Vérifie le responsive avec les véritables noms et logos des équipes.
- Exécute npm run build et npm run lint.
- Effectue des commits Git explicites.
- Consigne les vérifications réellement effectuées dans AI_LOG.md, sans inventer d'analyses ou de tests.

Ne déploie pas encore sur Vercel. Attends ma validation finale.
```

### 3. Analyse technique du résultat

| Élément | Décision | Justification |
| --- | --- | --- |
| Contrats entre les pages et `lib/` | Conservé | Les composants continuent à recevoir des objets `Team`, `Match` et `StandingRow`. Le service normalise les valeurs nulles et ajoute les emblèmes des ligues. |
| Catalogue public et appels authentifiés | Séparés | Le catalogue fournit les cinq ligues et leurs logos sans utiliser le quota de la clé. Les classements et les résultats mis en cache servent à plusieurs écrans. |
| Données simulées de l’étape précédente | Retirées | Une absence de données affiche un état vide. Une panne affiche un message et une commande de relance. |
| Monogrammes des équipes et ligues | Conservés comme repli | Ils restent lisibles si une URL de logo est absente ou si l’image ne se charge pas. Un fond clair dans le badge améliore la lisibilité des emblèmes foncés. |
| Prérendu et quota | Ajustés | `connection()` reporte les appels au moment d’une visite. `use cache` et `cacheLife` réutilisent les réponses par ressource. Le délai local protège le quota lors d’un cache froid. |

### 4. Vérifications réellement effectuées

| Test ou commande | Conditions du test | Résultat observé |
| --- | --- | --- |
| `npm run build` et `npm run lint` | Version compilée avec trace des appels sortants | Les deux commandes terminent avec le code `0`. Aucun appel à Football-Data.org pendant le build. |
| Endpoints et cache | Visite de l’accueil, des matchs, des cinq championnats et de l’annuaire sur un serveur compilé démarré à froid, puis nouvelles navigations | 16 appels distincts et `200`, dont un catalogue public et 15 appels authentifiés. Aucun doublon. Les traces restent sous la limite de dix appels authentifiés dans une minute glissante. Au premier passage, l’annuaire a attendu 58 s pour obtenir un créneau. |
| Logos et responsive | Chrome, données et images réelles, huit routes à 320, 360, 390, 639, 640, 767, 768, 1023, 1024, 1280, 1440 et 1920 px | Aucun défilement horizontal. Les cinq emblèmes de ligue et les 96 écussons de l’annuaire se chargent. Les initiales de Ligue 1 et du PSG apparaissent si leurs deux fichiers image sont bloqués dans le navigateur de test. |
| Clavier, navigation et zoom | Chrome, vrai zoom de page à 200 % dans un profil de test séparé | Huit routes sans débordement à 631 px CSS. Recherche par nom sans accent, filtres, Tab, Entrée, Échap, lien d’évitement et navigation vérifiés. |
| Chargement, erreur et absence de données | Serveur de test isolé, délai de 850 ms et réponse `503` injectés avant de rétablir un catalogue vide | Le chargement puis l’erreur apparaissent. « Réessayer » fait une nouvelle requête. L’accueil, les clubs et les matchs affichent leurs états vides. |
| Protection de la clé | Règles Git, contenu des sources et ressources compilées, HTML de `/clubs` et requêtes du navigateur | `.env.local` est ignoré. La clé est absente du contenu inspecté et le navigateur n’appelle pas l’API Football-Data.org. |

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
