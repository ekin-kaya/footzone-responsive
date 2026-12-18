# FootZone

## Fiche de cadrage

FootZone est une application web responsive pour les amateurs de football européen. Elle permet de retrouver rapidement les derniers résultats d’un club, de situer ce club dans le classement et de consulter les autres équipes de son championnat.

Le projet couvre la Ligue 1 (`FL1`), la Premier League (`PL`), la Liga (`PD`), la Bundesliga (`BL1`) et la Serie A (`SA`).

### Parcours utilisateur principal

1. Depuis l’accueil (`/`), choisir un championnat.
2. Sur la page du championnat (`/championnats/[code]`), consulter le classement général et les derniers matchs terminés.
3. Dans la liste des clubs, rechercher une équipe par son nom ou filtrer la liste par initiale.

### Données prévues

| Endpoint Football-Data.org v4 | Données affichées | Vérification avec la clé |
| --- | --- | --- |
| `GET /v4/competitions` | Les cinq championnats sur l’accueil | `200`, avec les cinq codes attendus. |
| `GET /v4/competitions/{code}/standings` | Classement général du championnat | `200` pour les cinq ligues. Chaque réponse contient un classement général. |
| `GET /v4/competitions/{code}/teams` | Liste des clubs et données pour la recherche | `200` pour les cinq ligues. Chaque club a une URL d’écusson. |
| `GET /v4/competitions/{code}/matches?status=FINISHED` | Dates, équipes et scores des derniers matchs terminés | `200` pour les cinq ligues. Chaque match renvoyé a un score final complet. |

Sans clé, le catalogue public est accessible. Les trois requêtes sur la Ligue 1 ont renvoyé `403` lors du test dans Chrome. Le test authentifié a utilisé la variable `FOOTBALL_API_KEY` dans `.env.local` pour envoyer la clé dans l’en-tête `X-Auth-Token`. `.gitignore` exclut ce fichier et permet de versionner `.env.example`, qui contient uniquement le nom de la variable.

L’offre gratuite couvre les cinq championnats, avec des scores différés et une limite de 10 appels par minute. Les requêtes authentifiées passeront par le serveur avec `X-Auth-Token` et une mise en cache adaptée au quota. [Documentation v4](https://docs.football-data.org/general/v4/competition.html) · [Couverture](https://www.football-data.org/coverage) · [Tarifs](https://www.football-data.org/pricing)

L’attribution « Football data provided by the Football-Data.org API » sera visible dans le pied de page. Les écussons pourront être affichés si leur utilisation est autorisée par les ayants droit. Les maquettes peuvent employer les initiales des clubs. [Conditions de Football-Data.org, sections 7 et 9](https://www.football-data.org/about)

### Choix du framework CSS

Le projet utilisera le starter officiel Next.js avec App Router et TypeScript, ainsi que Tailwind CSS v4. Les classes sans préfixe définissent la présentation mobile. Les variantes responsive de Tailwind permettent ensuite d’adapter la grille, la navigation et la disposition des résultats là où le contenu a besoin de plus d’espace. [Documentation Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

### Hypothèses pour les maquettes

| Largeur de départ | Mise en page proposée | Justification à vérifier |
| --- | --- | --- |
| 320 px | Menu repliable, sections empilées et classement compact | Garder le rang, le nom du club et ses points visibles sur un petit écran. |
| 768 px (`md`) | Grille de clubs à deux colonnes et classement en tableau | Utiliser l’espace pour comparer les statistiques et laisser de la place aux noms longs. |
| 1024 px (`lg`) | Navigation visible, classement et résultats côte à côte | Utiliser deux zones de lecture si le tableau et les scores tiennent sans débordement. |

Les maquettes Stitch couvriront au minimum un petit et un grand écran. Les seuils définitifs seront vérifiés avec des noms de clubs réels, aux largeurs intermédiaires et à un zoom de 200 %.
