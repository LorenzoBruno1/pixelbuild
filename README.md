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
