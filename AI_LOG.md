# Journal d’utilisation de l’IA — FootZone

J’ai défini les parcours de FootZone, fourni les huit maquettes Stitch et organisé le projet en plusieurs étapes. J’ai fixé les contraintes de navigation, de données et de sécurité, puis choisi les points à vérifier avant de passer à l’étape suivante. L’assistant IA m’a aidé à implémenter ces choix et a exécuté les tests techniques détaillés dans ce journal.

## Entrée 1 — Interface Stitch avec des données simulées

### 1. Spécification préalable

La [fiche de cadrage](README.md#fiche-de-cadrage) décrivait déjà les principaux parcours. Le visiteur devait pouvoir consulter les cinq championnats, voir les classements et les résultats, puis rechercher des clubs. Les huit maquettes Stitch et le [système de design](design/stitch_footzone_european_football_dashboard/footzone_design_system.md) servaient de référence. J’avais prévu de construire l’interface avec des données simulées avant de brancher l’API réelle.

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

J’ai défini les parcours de FootZone, fourni les maquettes et demandé une navigation en bas sur mobile et sur le côté sur ordinateur. Pour l’annuaire, j’ai demandé une recherche et des filtres par championnat. J’ai choisi de valider la navigation et la mise en page avec des données simulées avant de connecter l’API. L’IA a converti les maquettes en composants React et adapté le classement aux petits écrans.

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

## Entrée 2 — Branchement à Football-Data.org

### 1. Spécification préalable

J’avais fixé les quatre ressources à exploiter dans la [fiche de cadrage](README.md#fiche-de-cadrage) et demandé une couche de service dans `lib/`, des réponses typées et une clé utilisée côté serveur. Les quatre endpoints avaient été testés et le rendu visuel validé. La demande précédente fixait aussi le principe de changer la source de données en réutilisant les composants de l’interface.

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

J’ai défini les données que le passage à l’API devait apporter, notamment les vrais écussons. J’ai demandé de préserver la recherche, les filtres et la navigation, de protéger la clé côté serveur et de traiter les erreurs et les réponses vides. L’IA a adapté les types, connecté les endpoints et testé les réponses réelles.

| Élément | Décision | Justification |
| --- | --- | --- |
| Contrats entre les pages et `lib/` | Conservé | Les composants continuent à recevoir des objets `Team`, `Match` et `StandingRow`. Le service normalise les valeurs nulles et ajoute les emblèmes des ligues. |
| Catalogue public et appels authentifiés | Corrigé | Le catalogue fournit les cinq ligues et leurs logos sans utiliser le quota de la clé. Les classements et les résultats mis en cache servent à plusieurs écrans. |
| Données simulées de l’étape précédente | Rejeté | Une absence de données affiche un état vide. Une panne affiche un message et une commande de relance. |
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

## Entrée 3 — Performance de l’annuaire et audits locaux

### 1. Spécification préalable

La [fiche de cadrage](README.md#fiche-de-cadrage) prévoyait une mise en cache adaptée au quota de l’API et des audits de la version compilée. Le test du sprint précédent avait mesuré une attente de 58 secondes dans l’annuaire à froid. Le rendu et les interactions étaient déjà validés.

### 2. Prompt réellement utilisé

```text
Je valide le rendu visuel et l'intégration de l'API réelle de FootZone.



Passe maintenant à la phase de finalisation du projet.

- Optimise la gestion du cache et des quotas API pour éviter les 58 secondes d'attente dans l'annuaire.
- Vérifie la compatibilité de cette stratégie avec Vercel.
- Effectue un audit Lighthouse mobile sur la version compilée.
- Effectue un audit EcoIndex si possible.
- Finalise le README.md avec les instructions d'installation, l'architecture, les endpoints utilisés, la justification de Tailwind CSS et des breakpoints.
- Vérifie que AI_LOG.md respecte les consignes du professeur.
- Vérifie la sécurité de la clé API et les exclusions Git.
- Exécute npm run build et npm run lint.
- Effectue les commits nécessaires.

Ne modifie pas le design actuel. N'invente aucun résultat de test. Indique-moi les tâches que je dois effectuer manuellement.



Ne publie pas encore sur GitHub et ne déploie pas encore sur Vercel.
```

### 3. Analyse technique du résultat

Le premier test avait relevé 58 secondes d’attente. J’ai choisi de faire de l’annuaire la priorité de la finalisation et demandé des mesures sur la version compilée. L’IA a ajusté le cache et mesuré 415 ms sur le parcours testé, de l’accueil vers l’annuaire. Cette mesure permet de comparer les deux versions sur ce parcours.

| Élément | Décision | Justification |
| --- | --- | --- |
| File d’attente de l’endpoint des équipes | Corrigé | Quand le quota est atteint, l’annuaire réutilise le classement `TOTAL` déjà chargé par l’accueil. Les deux ressources renvoient les identifiants, les noms et les écussons des équipes. |
| Regroupement des équipes et des matchs via des endpoints globaux | Rejeté | Dans les essais, `/teams` a ignoré le filtre par compétition et `/matches` a refusé la période de plus de dix jours. Les regroupements testés ne couvraient pas le besoin existant. |
| Mise en cache par ressource | Conservé | Les appels aux quatre ressources restent traçables. Les pages qui réutilisent une donnée se partagent la même entrée de cache. |
| Cache distant natif de Next.js | Corrigé | Vercel documente un stockage partagé entre les instances d’une même région pour `use cache: remote`. La compatibilité a été vérifiée sur la documentation et le build local. Le comportement du quota global sur Vercel reste à contrôler après mise en ligne. |

### 4. Vérifications réellement effectuées

| Test ou commande | Conditions du test | Résultat observé |
| --- | --- | --- |
| Départ à froid et quota | `npm start`, accueil puis clic vers `/clubs` dans Chrome. Trace des appels Football-Data.org. | L’accueil a fait 11 appels dont dix authentifiés. L’annuaire a affiché les 96 clubs en 415 ms après le clic, avec zéro appel supplémentaire. La recherche et le filtre La Liga fonctionnent aussi sur les données de repli. |
| Retour à la source principale | Nouvelle visite de `/clubs` après libération du quota, sur le même serveur compilé | Les cinq requêtes `/teams` ont répondu `200` une fois chacune. La trace cumule 16 chemins distincts et ne dépasse pas dix appels authentifiés sur une minute glissante. |
| Compilation et lint | `npm run build`, trace des appels sortants, et `npm run lint` | Les deux commandes terminent avec le code `0`. Aucun appel à Football-Data.org pendant le build. |
| Lighthouse mobile | Lighthouse 13.9.0, serveur compilé local, quatre routes | Performances de 100, 100, 96 et 94 pour accueil, Ligue 1, clubs et matchs. Les trois autres catégories auditées obtiennent 100 pour chaque route. |
| EcoIndex | Plugin Lighthouse EcoIndex 7.4.2, desktop 1920 × 1080, session de navigateur distincte par route | Accueil 78/B, Ligue 1 73/B, clubs 43/D et matchs 36/E. |
| Captures responsive | Chrome sur l’accueil à 390 × 1050, 768 × 1024 et 1280 × 900 | Aucun débordement horizontal et toutes les images visibles ont été chargées au moment des captures. Les trois captures sont liées dans le README. |
| Clé API | Règles d’exclusion, historique de `.env.local`, fichiers suivis, ressources compilées et HTML de `/clubs` | `.env.local` est ignoré et absent de l’historique Git. La valeur de la clé est absente des contenus analysés. |
