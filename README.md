# FootZone

## Fiche de cadrage

FootZone est une application web responsive pour les amateurs de football européen. Elle permet de retrouver rapidement les derniers résultats d’un club, de situer ce club dans le classement et de consulter les autres équipes de son championnat.

Le projet couvre la Ligue 1 (`FL1`), la Premier League (`PL`), la Liga (`PD`), la Bundesliga (`BL1`) et la Serie A (`SA`).

### Parcours utilisateur principal

1. Depuis l’accueil (`/`), choisir un championnat.
2. Sur la page du championnat (`/championnats/[code]`), consulter le classement général et les derniers matchs terminés.
3. Dans la liste des clubs, rechercher une équipe par son nom ou filtrer la liste par championnat.

### Données Football-Data.org

| Endpoint Football-Data.org v4 | Données affichées | Intervalle de revalidation |
| --- | --- | --- |
| `GET /v4/competitions` | Catalogue public des cinq championnats et leurs logos | 1 h |
| `GET /v4/competitions/{code}/standings` | Classement `TOTAL` et leaders sur l’accueil | 15 min |
| `GET /v4/competitions/{code}/teams` | Annuaire des clubs et écussons | 24 h |
| `GET /v4/competitions/{code}/matches?status=FINISHED` | Derniers matchs terminés et scores finaux | 10 min |

Le catalogue public est chargé sans clé. Pour les trois autres ressources, le service de `lib/` lit `FOOTBALL_API_KEY` dans `.env.local` et transmet la clé côté serveur dans l’en-tête `X-Auth-Token`. Git ignore `.env.local` et versionne le modèle `.env.example` sans valeur secrète.

Le cache de Next.js (`use cache: remote` et `cacheLife`) partage les réponses entre les pages. La compilation prépare les écrans de chargement, puis le serveur contacte l’API à la première visite. Il limite les appels authentifiés à dix par minute et tient compte du délai indiqué par Football-Data.org. L’annuaire utilise `/teams` lorsqu’une réponse est disponible. Si ce service est indisponible ou que le quota est atteint, il réutilise les équipes du classement `TOTAL`. Les deux ressources fournissent les champs nécessaires à l’annuaire. Ce parcours a affiché les 96 clubs en **415 ms** après un accueil chargé à froid, sans appel API en plus. [Documentation v4](https://docs.football-data.org/general/v4/competition.html) · [Quota et scores différés](https://www.football-data.org/pricing)

En local, Next.js utilise un cache mémoire. Vercel associe `use cache: remote` à son Runtime Cache, partagé entre les instances d’une même région. Privilégier une seule région de calcul et vérifier le nombre d’appels lors du premier déploiement. Le limiteur reste local à chaque processus et l’API conserve la maîtrise de son quota global. [Documentation Next.js](https://nextjs.org/docs/app/api-reference/directives/use-cache-remote) · [Runtime Cache Vercel](https://vercel.com/blog/simplifying-runtime-caching-on-vercel)

Le pied de page affiche l’attribution « Football data provided by the Football-Data.org API ». Les logos viennent de `crests.football-data.org` et les initiales les remplacent si une image est indisponible. Les conditions de Football-Data.org demandent l’accord des ayants droit pour l’usage des graphismes. [Conditions de Football-Data.org, sections 7 et 9](https://www.football-data.org/about)

### Choix du framework CSS

Le projet utilise le starter officiel Next.js avec App Router et TypeScript strict. Tailwind CSS v4 permet de définir la palette et la typographie Stitch dans `app/globals.css`, puis de réutiliser ces styles dans les composants. Les classes sans préfixe définissent la présentation mobile. Les variantes responsive adaptent la grille, la navigation et la disposition des résultats aux largeurs où le contenu a plus d’espace. [Documentation Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

### Mise en page responsive

| Largeur de départ | Mise en page | Justification |
| --- | --- | --- |
| 320 px | Navigation inférieure, sections empilées et classement compact | Garder le rang, le nom du club et ses points visibles sur un petit écran. |
| 640 px (`sm`) | Statistiques de victoires, nuls et défaites visibles dans le classement | Afficher les colonnes secondaires quand le nom du club dispose d’une largeur suffisante. |
| 768 px (`md`) | Grilles de cartes à deux colonnes | Utiliser l’espace pour afficher plus de clubs et de résultats en parallèle. |
| 1024 px (`lg`) | Navigation latérale, classement et résultats côte à côte | Utiliser deux zones de lecture si le tableau et les scores tiennent sans débordement. |

## Lancement local

Versions utilisées pour la validation locale : Node.js 24 et npm 11.

1. Installer les dépendances avec `npm ci`.
2. Créer `.env.local` à partir de `.env.example` et renseigner `FOOTBALL_API_KEY` avec sa propre clé. [Obtenir une clé Football-Data.org](https://www.football-data.org/client/register)
3. Lancer `npm run dev`, puis ouvrir [localhost:3000](http://localhost:3000).

Pour vérifier la version de production, exécuter `npm run lint`, `npm run build`, puis `npm start`.

## Architecture

| Route | Contenu |
| --- | --- |
| `/` | Championnats, leaders au classement et cinq résultats récents |
| `/championnats/[code]` | Classement et derniers résultats du championnat sélectionné |
| `/clubs` | Annuaire avec recherche et filtres par championnat |
| `/matchs` | Jusqu’à 12 résultats récents par championnat, regroupés par date |

`app/` contient les routes et les états de chargement et d’erreur. `components/` regroupe le layout, les cartes, les tableaux et les interactions. `lib/` contient les types, les requêtes serveur et les fonctions mises en cache. `design/` conserve les références Stitch.

## Audits locaux

Relevés du 18 décembre 2026 sur la version compilée servie par `npm start`. Lighthouse 13.9.0 a été lancé en mode mobile, une fois par route.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Accueil | 100 | 100 | 100 | 100 | 0,76 s |
| Ligue 1 | 100 | 100 | 100 | 100 | 0,83 s |
| Clubs | 96 | 100 | 100 | 100 | 2,63 s |
| Matchs | 94 | 100 | 100 | 100 | 2,91 s |

EcoIndex a été mesuré indépendamment pour chaque page avec le plugin du Collectif Conception Numérique Responsable (version 7.4.2) et un nouveau navigateur à chaque mesure. Le profil desktop est de 1920 × 1080. [Plugin Lighthouse EcoIndex](https://github.com/cnumr/lighthouse-plugin-ecoindex)

| Page | EcoIndex | Grade | Éléments DOM | Requêtes | Données transférées |
| --- | ---: | :---: | ---: | ---: | ---: |
| Accueil | 78/100 | B | 268 | 39 | 358 ko |
| Ligue 1 | 73/100 | B | 361 | 41 | 499 ko |
| Clubs | 43/100 | D | 653 | 112 | 1,21 Mo |
| Matchs | 36/100 | E | 838 | 121 | 1,29 Mo |

## Captures d’écran

L’accueil capturé dans Chrome sur la version compilée, avec les données réelles.

| Mobile, 390 px | Tablette, 768 px | Desktop, 1280 px |
| --- | --- | --- |
| ![Accueil mobile avec navigation inférieure](docs/captures/mobile.png) | ![Accueil tablette avec une grille à deux colonnes](docs/captures/tablette.png) | ![Accueil desktop avec navigation latérale](docs/captures/desktop.png) |
