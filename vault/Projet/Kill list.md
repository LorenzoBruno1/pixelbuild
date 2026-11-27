---
type: projet
maj: 2026-11-27
---
# Kill list pixelbuild.gg

Principe : site web, interface latérale (second écran ou mobile). Le joueur saisit son Riot ID, la partie se charge, il clique sur qui est fed, et le build se recalcule. **Pas d'overlay ni d'app desktop pour le moment.**

## Phase 0 : cadrage
- [x] Lire les règles Riot → [[Règles Riot]]
- [ ] Faire valider la reco « en partie » auprès du support Riot
- [x] Clé de dev obtenue
- [ ] Clé de production (une fois le prototype en ligne)
- [ ] Nom de domaine pixelbuild.gg
- [ ] RSO : plus tard
- [ ] Analyse des concurrents (its-mino, Mobalytics, U.GG, OP.GG, LoLalytics, Porofessor web)

## Phase 1 : données fixes du jeu
- [x] Data Dragon → `Champions/`, `Items/`, `Runes/` (`gen_vault.py`)
- [ ] Mécaniques cachées et formules (wiki)
- [ ] Historique des notes de patch → `Patches/`
- [ ] Classement des objets par rôle (anti-soin, pénétration, anti-burst…)
- [ ] Classement des champions (part AD/AP, tank, soins, CC, dashs, courbe de puissance)

## Phase 2 : second brain
- [x] Vault créé
- [ ] Graphify sur le vault (dès qu'il y aura des Insights)

## Phase 3 : collecte
- [x] Script `collect.py`
- [ ] Top 100 EUW × 100 parties (en cours)
- [ ] Autres serveurs : KR, NA, BR, LAN, LAS, EUNE, TR, JP, OCE, VN, TW, SG, ME, RU
- [ ] Passer au stockage Parquet et au dédoublonnage multi-régions
- [ ] Élargir : top 1000 → Maître et plus → tous les rangs

## Phase 4 : analyse
- [ ] Ordre d'achat horodaté par joueur
- [ ] État de la partie à chaque achat (qui est fed, compo, minute)
- [ ] Définition mesurable de « fed » (en avance / très fed)
- [ ] Build de référence par champion/rôle/patch, et écarts expliqués
- [ ] Stats conditionnelles avec intervalles de confiance → V2 : modèle
- [ ] Backtest

## Phase 5 : moteur de reco
- [ ] Avant la partie : Riot ID → spectator-v5 → compo → runes, sorts, build de départ
- [ ] Pendant la partie : clic « fed » → prochain objet et suite du build, avec la raison (< 200 ms)

## Phase 6 : interface
- [ ] 5 adversaires, un clic par adversaire (neutre → en avance → très fed)
- [ ] Prochain objet en grand, suite du build, raison en une ligne, plusieurs options
- [ ] Mobile, second écran, mode sombre, utilisable d'un seul pouce
- [ ] Pages SEO champion × rôle, matchups, tier list

## Phase 7 : SEO
- [ ] Anglais uniquement au lancement
- [ ] Pages générées à grande échelle, sans pages trop pauvres en données
- [ ] Schema, sitemap par patch, page « nouveautés du patch » le jour même

## Phase 8 : exploitation
- [ ] Pipeline du jour de patch (`gen_vault.py` + réanalyse)
- [ ] Surveillance des quotas et des coûts
- [ ] Monétisation : pubs et premium (avec une offre gratuite obligatoire)
