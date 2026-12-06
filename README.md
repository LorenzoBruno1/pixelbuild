# thebuild.gg

Le build parfait pour chaque situation sur League of Legends : profils de joueurs, parties en direct, tier list et builds par champion.

- `web/` : le site (Next.js, déployé sur Cloudflare). Détails techniques dans [web/README.md](web/README.md).
- `collect.py`, `analyze.py`, `comp_model.py` : la collecte et l'analyse des parties qui alimentent les builds.
- `DESIGN.md`, `PRODUCT.md` : les règles de design et le cadrage produit.

## Travailler à deux

Deux personnes travaillent sur ce dépôt, chacune avec son Claude.

| Qui | Domaine | Dossiers |
|---|---|---|
| Emma | Design et interface | `web/components/`, `web/app/globals.css`, l'affichage des pages dans `web/app/` |
| Lorenzo | Données et serveur | `web/lib/`, `web/app/api/`, `web/migrations/`, `web/wrangler.jsonc`, les scripts Python |

Chacun peut toucher au domaine de l'autre quand c'est nécessaire, mais le prévient avant.

### Les quatre règles

1. **`main` est la version propre.** Personne n'écrit dedans directement. Elle doit toujours fonctionner.
2. **Chaque sujet a sa branche.** Une branche est une copie de travail à part. Son nom commence par le domaine : `front/courbe-lp`, `back/connexion-riot`.
3. **Une branche est courte.** Un sujet, quelques jours au plus, puis elle rejoint `main`. Les longues branches créent des conflits.
4. **On rejoint `main` par une demande de fusion** (« pull request ») sur GitHub. Lorenzo la valide.

### Une journée type, sans connaître Git

Tu n'as aucune commande à taper. Tu dis à Claude ce que tu veux, avec ces phrases :

| Tu dis | Ce que Claude fait |
|---|---|
| « On commence » | Récupère la dernière version de `main` et ouvre une branche pour le sujet du jour. |
| « Sauvegarde » | Enregistre l'état actuel (un « commit ») avec une description de ce qui a changé. |
| « Envoie » | Envoie ta branche sur GitHub. Ton travail est alors à l'abri, même si le Mac tombe en panne. |
| « C'est fini, propose-le » | Envoie la branche et ouvre la demande de fusion pour Lorenzo. |

Si tu oublies « Envoie », ce n'est pas grave : l'envoi se fait tout seul (voir plus bas), et Claude envoie toujours à la fin d'une session.

### Les automatismes

Trois sécurités tournent sans qu'on y pense. Elles ne laissent aucun programme ouvert en mémoire : elles s'exécutent une seconde au moment d'une sauvegarde, puis s'arrêtent.

- **Envoi automatique.** Dès qu'une branche compte 10 sauvegardes non envoyées, elle part sur GitHub en arrière-plan. Une nouvelle branche part dès sa première sauvegarde. Git n'envoie que ce qui a changé, donc c'est rapide même avec de gros fichiers.
- **Pas d'accident sur `main`.** Une sauvegarde faite directement sur `main` est refusée.
- **Pas de fichier dangereux.** Les fichiers de secrets (`.env`, `.dev.vars`) et les fichiers de plus de 5 Mo sont refusés.

À faire une seule fois sur chaque ordinateur, après avoir récupéré le dépôt :

```sh
git config core.hooksPath .githooks
```

Pour changer le rythme d'envoi : `git config thebuild.pushEvery 5` (0 pour le couper).

### Quand vos deux travaux se touchent

- **Une nouvelle donnée à afficher.** Vous vous mettez d'accord sur sa forme : un type TypeScript dans `web/lib/`. Lorenzo la fournit, Emma l'affiche. En attendant la vraie donnée, le mode fictif (`RIOT_MOCK=1`) permet de dessiner l'écran.
- **La base de données.** Seul Lorenzo crée les fichiers de `web/migrations/`. Un fichier fusionné n'est plus jamais modifié : on en ajoute un nouveau.
- **La mise en ligne.** Seul Lorenzo déploie, et toujours depuis `main`.
- **Un conflit.** Si Git signale que vous avez modifié les mêmes lignes, Claude s'arrête et vous montre les deux versions. Il ne choisit pas à votre place quand le conflit est dans le domaine de l'autre.

### Les secrets

Les clés ne vont jamais dans le dépôt, qui est public. Copie `web/.env.example` en `web/.env.local` et demande les valeurs à Lorenzo par un canal privé.

### Vérifier avant de proposer

Depuis `web/` :

```sh
npx tsc --noEmit -p .   # les types
npm test                # les tests
npx next build          # la compilation
```

## Données attendues par l'interface

Les parties brutes sont trop lourdes pour passer d'un ordinateur à l'autre : elles restent sur le PC de Lorenzo. Cette liste dit ce que l'interface attend et où le déposer. Emma produit ces fichiers depuis le PC de Lorenzo, puis les envoie sur une branche comme le reste. Quand un besoin est rempli, cocher sa case.

Seuls les fichiers résumés vont dans le dépôt (quelques Ko à quelques Mo, dans `web/data/`), jamais les parties brutes. Les formats ci-dessous sont des propositions : s'ils changent, le dire dans la demande de fusion pour que l'interface suive.

### 1. Tier list par rang

- [ ] **Besoin** : sur la page d'accueil, choisir le rang d'où la tier list est vue (Fer, Bronze, Argent, Or, Platine, Émeraude, Diamant, Master+), avec Platine présélectionné.
- **Aujourd'hui** : `collect.py` ne récupère que des parties Challenger, Grandmaster et Master. `web/data/tierlist.json` ne décrit donc que le Master+.
- **Ce qu'il faut produire** : des parties classées par rang (collecte), puis un fichier par rang avec exactement le format de `web/data/tierlist.json` :
  - `web/data/tierlist/IRON.json`, `BRONZE.json`, `SILVER.json`, `GOLD.json`, `PLATINUM.json`, `EMERALD.json`, `DIAMOND.json`, `MASTER.json` (Master et au-dessus).
  - Chaque fichier : `{ patch, games, minGames, rows: [{ id, role, g, wr, pr, score, counters, rank, tier }], picks }`.
- **Comment** : `web/scripts/tierlist.mjs` sait déjà calculer ce fichier à partir de `web/data/builds/*.json`. Il faut des builds calculés par rang (`analyze.py` sur les parties d'un seul rang), puis le lancer une fois par rang.
- **Tant que c'est vide** : l'accueil n'affiche que la tier list Master+ et ne propose pas de choix de rang.

### 2. Chemins de jungle

- [ ] **Besoin** : sur la fiche d'un jungler, dessiner sur la carte par quel camp il commence, dans quel ordre il fait ses camps, et où il va gank en premier.
- **Aujourd'hui** : `web/data/builds/_junglers.json` donne par champion `games`, `firstKill`, `before4`, `lanes` et `byKeystone`. La carte montre donc seulement la part des kills par lane avant 10:00.
- **Ce qu'il faut ajouter** dans `_junglers.json`, pour chaque champion, à partir des timelines des parties :
  - `routes` : les 3 chemins les plus joués, du plus fréquent au moins fréquent. Chaque chemin : `{ "camps": ["red", "krugs", "raptors", ...], "games": 412, "winRate": 0.521 }`.
  - Noms de camps attendus par la carte : `blue`, `gromp`, `wolves`, `raptors`, `red`, `krugs`, `scuttleTop`, `scuttleBot`. L'ordre est celui dans lequel les camps sont tués, jusqu'au premier retour à la base ou au premier gank.
  - `firstGank` : pour chaque lane, la part des parties où le premier gank y va et le taux de victoire qui suit : `{ "TOP": { "share": 0.24, "winRate": 0.512 }, "MIDDLE": {...}, "BOTTOM": {...} }`.
- **Tant que c'est vide** : la carte reste comme aujourd'hui, sans chemin dessiné. Le composant `web/components/JungleMap.tsx` accepte déjà des chemins (`routes`) ; la page `/jungle-demo` les montre avec des exemples inventés.
- **Livré (Lorenzo, 7 décembre)** : dans `_junglers.json`, chaque champion a maintenant `firstGank` (comme demandé, `{ share, winRate }` par lane) et `starts` : le camp de départ, nommé comme côté bleu (`blue`, `gromp`, `wolves`, `raptors`, `red`, `krugs`), avec `{ share, winRate }`. Le type est `Ganks` dans `web/lib/plan.ts`.
  - `firstGank` est le premier kill auquel le jungler participe avant 10:00 : un gank réussi. Un gank raté ne laisse aucune trace dans les données de Riot.
  - **`routes` n'est pas livré, et ne peut pas l'être** : Riot n'enregistre pas les camps tués et ne donne la position des joueurs qu'une fois par minute. À 2:00 et 3:00, la moitié des junglers sont entre deux camps, donc l'ordre des camps ne se mesure pas. Le camp de départ, lui, est fiable : à 1:00, 94 % des junglers sont à un camp.
