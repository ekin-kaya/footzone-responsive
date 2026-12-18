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

Le cache de Next.js (`use cache` et `cacheLife`) partage les réponses entre les pages. La compilation prépare les écrans de chargement, puis le serveur contacte l’API à la première visite. Il limite les appels authentifiés à dix par minute pour le processus local et tient compte du délai indiqué par l’API quand le quota est épuisé. Un cache froid peut donc prolonger le premier chargement si plusieurs écrans sont ouverts dans la même minute. La coordination du quota entre plusieurs instances reste à vérifier lors du déploiement. [Documentation v4](https://docs.football-data.org/general/v4/competition.html) · [Quota et scores différés](https://www.football-data.org/pricing)

Le pied de page affiche l’attribution « Football data provided by the Football-Data.org API ». Les logos viennent de `crests.football-data.org` et les initiales les remplacent si une image est indisponible. Les conditions de Football-Data.org demandent l’accord des ayants droit pour l’usage des graphismes. [Conditions de Football-Data.org, sections 7 et 9](https://www.football-data.org/about)

### Choix du framework CSS

Le projet utilise le starter officiel Next.js avec App Router et TypeScript, ainsi que Tailwind CSS v4. Les classes sans préfixe définissent la présentation mobile. Les variantes responsive de Tailwind permettent ensuite d’adapter la grille, la navigation et la disposition des résultats là où le contenu a besoin de plus d’espace. [Documentation Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

### Mise en page responsive

| Largeur de départ | Mise en page | Justification |
| --- | --- | --- |
| 320 px | Navigation inférieure, sections empilées et classement compact | Garder le rang, le nom du club et ses points visibles sur un petit écran. |
| 768 px (`md`) | Grilles de cartes à deux colonnes | Utiliser l’espace pour afficher plus de clubs et de résultats en parallèle. |
| 1024 px (`lg`) | Navigation visible, classement et résultats côte à côte | Utiliser deux zones de lecture si le tableau et les scores tiennent sans débordement. |

## Lancement local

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
