---
type: projet
maj: 2026-11-27
---
# Book des idées

Toutes les idées du projet, validées ou non. Chaque idée : statut, version visée, pourquoi, limites.
Statuts : 💡 idée · ✅ retenue · 🗓️ planifiée · ❌ abandonnée

## ❌ Reco en temps réel pendant la partie (overlay ou clic « qui est fed »)
- **Abandonnée** le 2026-11-27 : pas de conseil pendant la partie.
- Raisons : app desktop nécessaire pour l'overlay, et règles Riot à risque (« game-session-specific information », « apps that dictate player decisions »).

## 🗓️ V2 : build adapté aux habitudes des adversaires
- **Idée** : au chargement, identifier les 5 adversaires, prédire leur build à partir de leurs habitudes, et adapter notre build en conséquence.
- **Pourquoi** : personne ne relie le profil des adversaires (Porofessor) aux builds (U.GG, Mobalytics). Le gain est fort sur les builds hors méta (Shaco AP/AD, Varus létalité/on-hit, Ekko AP/tank…).
- **Étapes** :
  1. V2.0 : **runes adverses + champion → build prédit**. Spectator-v5 donne les runes, donc zéro requête d'historique.
  2. V2.1 : affiner avec l'historique du joueur sur ce champion.
- **Limites** :
  - Adversaires anonymes en sélection des champions : on ne les connaît qu'au **chargement**, donc tout calculer en quelques secondes.
  - Environ 100 appels API par utilisateur et par partie : cache par joueur, mise à jour en tâche de fond, parties récentes sur ce champion uniquement.
  - Signal faible chez la plupart des joueurs : mélanger le profil avec la moyenne de son niveau, pondéré par le nombre de parties. N'afficher que les écarts nets.
- **Règles Riot** : défendable (l'historique est visible dans le client, Porofessor fait pareil). Ne jamais traiter les joueurs masqués (mode streamer). Décrire la fonction dans la demande de clé de production. Voir [[Règles Riot]].
- **À préparer dès maintenant** : l'analyse doit sortir ses résultats par joueur et par champion.
- **Vérifié le 2026-11-27** : spectator-v5 ne donne que la **rune principale** (keystone) et les 2 arbres, pas les runes secondaires. Les joueurs masqués n'ont pas de PUUID. Aucun rôle n'est fourni. V2.0 repose donc sur rune principale + arbres + sorts d'invocateur.

## ✅ Le produit est un tracker (comme OP.GG / dpm.lol), pas un simple site de guides
- Décidé le 2026-11-27. Chaque joueur a son profil et son dashboard, avec connexion **100 % Riot (RSO)** plus tard. Au lancement : pages statiques, sans login.
- Conséquences :
  - pages profil dynamiques, des millions d'URL possibles, rendues à la demande et mises en cache ;
  - base de données des joueurs et des parties, et rafraîchissement en tâche de fond (quotas Riot) ;
  - abonnement plus tard (offre gratuite obligatoire, voir [[Règles Riot]]).
- **Stack retenue** : Next.js + TypeScript + Tailwind, hébergé sur Cloudflare (OpenNext). Score : Next.js 70 %, Astro 30 % pour un tracker, à cause des dashboards, des profils dynamiques et de l'authentification. Pubs dès le départ, avec des emplacements de taille réservée.

## 💡 Profils d'adversaires tirés des vraies parties (soins, CC)
- Noté le 2026-11-27 pendant la V1 UI. Data Dragon n'indique ni les soins ni le contrôle (CC) d'un champion : la V1 utilise une liste faite à la main (`HEALERS`, `HEAVY_CC` dans `web/lib/recommend.ts`).
- **Idée** : calculer ces profils depuis match-v5 (`totalHeal`, `timeCCingOthers`, part de dégâts AD/AP par champion) et les livrer avec les builds. `recommend()` les lit au lieu des listes.

## 💡 Cache partagé des appels Riot (Cloudflare KV ou Cache API)
- V1 : cache en mémoire par instance de Worker (30 s pour la partie, 10 min pour les rangs). Suffit avec une clé de dev.
- Avec du trafic réel, passer à un cache partagé pour qu'une même partie consultée par 10 joueurs ne coûte qu'un appel.

## 💡 JS de l'accueil sous 80 Ko
- Mesuré le 2026-11-27 : 141 Ko gzip, dont environ 120 Ko pour le runtime Next.js et React. Notre code pèse quelques Ko. L'objectif de 80 Ko n'est pas atteignable avec Next.js App Router.
- Pistes si ça devient prioritaire : accueil en HTML statique avec un petit formulaire sans React (moins de 5 Ko), ou attendre que Cache Components fonctionne sur Cloudflare. Lighthouse donne déjà 100 en performance (LCP 0,9 s).

## 💡 Vrais archétypes « agressif / safe » et conseils de lane tirés des parties
- Depuis le 2026-11-27 le site affiche deux builds (Aggressive, Safe) et un bloc « How to play this lane » (`web/lib/plan.ts`).
- **Limite actuelle des builds** : le style vient des stats des objets (part de dégâts dans les stats Data Dragon), pas de la façon dont les parties ont été jouées. L'ordre des objets suit leur popularité.
- **Limite actuelle des conseils** : ce sont des phrases-types choisies selon le profil mesuré de l'adversaire (Assassin, HeavyCC, Healer, Tank) et le taux de victoire du matchup. Elles ne connaissent pas les sorts précis.
- **Idée** : que la session données sorte (1) des groupes de builds réels par champion et rôle (clustering des 4 premiers objets) avec leur taux de victoire selon le matchup de lane, (2) des stats de lane par matchup (or à 10 min, kills avant 6, premier sang) pour dire « lane gagnante avant le niveau 6 » avec des chiffres, (3) en botlane, le matchup en duo (ADC + support contre ADC + support).

## ✅ Build selon l'avance en lane (devant / derrière)
- Décidé le 2026-11-27. Pour chaque champion, rôle et matchup : quel 2e et 3e objet prennent les pros quand ils sont **devant** (≥ +1000 or face à l'adversaire direct au moment de l'achat), à égalité ou **derrière**.
- Exemples : Aatrox derrière → Maw of Malmortius (20 % contre 7 % devant) ; Ahri devant → Rabadon's plus tôt.
- Affiché **avant la partie**, comme un plan conditionnel. Ce n'est pas un conseil en direct, qui reste abandonné.
- Limite : par matchup précis, les échantillons sont encore petits (seuil de 5 décisions). La grande collecte en cours va les remplir.

## Matchups mesurés (demande pour la session données, 2026-11-27)
La carte de matchup affiche aujourd'hui : taux de victoire mesuré + objet « si tu es en avance / en retard » (mesurés), et des notes + 3 notes sur 5 (pression early, menace de kill, scaling) **éditoriales**, une fiche par champion adverse (`web/data/sheets.json`), pas par paire de champions.
Pour arriver au niveau d'un guide écrit à la main :
- Remplacer les 3 notes éditoriales par des mesures par champion-rôle : écart d'or à 15 min, kills en solo avant 15 min, taux de victoire par durée de partie (scaling).
- Plus de parties par matchup : la plupart ont moins de 10 parties, donc pas de verdict.
- Notes par paire (ex. Diana contre Lee Sin) : à écrire à la main par un joueur expert, ou générées puis relues. Non fait.
