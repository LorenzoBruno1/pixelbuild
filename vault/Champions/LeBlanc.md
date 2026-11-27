---
type: champion
id: Leblanc
key: 7
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 1
defense: 4
magic: 10
difficulty: 9
---
# LeBlanc, the Deceiver

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 407 apparitions : **93% de dégâts magiques**, soins 132/min, contrôle 0.6 s/min, encaisse 1135/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 598 | 108 |
| Régén PV | 7.5 | 0.55 |
| Mana | 400 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 22 | 4.2 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 1.5% |
| Portée | 525 | |
| Vitesse | 340 | |

## Passif · Mirror Image
When LeBlanc drops below 40% Health, she becomes invisible for 1 second and creates a Mirror Image that deals no damage and lasts for up to 8 seconds.

- **Cooldown** : 60 s
- **Portée** : 0
- Valeurs : `TooltipCooldown` 60 · `Cooldown` 60

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Sigil of Malice
LeBlanc projects a sigil, dealing damage and marking the target for 3.5 seconds. Damaging the marked target with an ability detonates the sigil, dealing additional damage. If either part kills the target, Leblanc refunds the Mana cost and part of this spell's remaining Cooldown.

**Infobulle** : LeBlanc projects a sigil to an enemy, dealing {{ damage }} magic damage and marking them for {{ markduration }} seconds.

Damaging the marked enemy with an Ability detonates the sigil, dealing {{ markdamage }} magic damage.

If either part kills the target, Leblanc refunds {{ manarefund*100 }}% of the Mana cost and {{ cooldownrefund*100 }}% of this spell's remaining Cooldown.

The initial sigil deals an additional {{ bonusminiondamage }} damage to minions. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50
- **Portée** : 700
- `Damage` = 65 / 90 / 115 / 140 / 165 + 35% AP
- `MarkDamage` = 65 / 90 / 115 / 140 / 165 + 35% AP
- `BonusMinionDamage` = ByCharLevelBreakpoints
- Valeurs : `BaseDamage` 65 / 90 / 115 / 140 / 165 · `BaseMarkDamage` 65 / 90 / 115 / 140 / 165 · `MarkDuration` 3.5 · `CooldownRefund` 0.3 · `ManaRefund` 1 · `APRatio` 0.35

### W · Distortion
LeBlanc dashes to a location, dealing damage to enemies near her destination. For the next 4 seconds, activate Distortion again to return LeBlanc to her starting location.

**Infobulle** : LeBlanc dashes then deals {{ totaldamage }} magic damage to nearby enemies. For {{ snapbacktimeallowed }} seconds after dashing, LeBlanc can Recast.

Recast: LeBlanc returns to her starting location.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 13.8 / 12.5 / 11.2 / 10 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 600
- `TotalDamage` = 75 / 115 / 155 / 195 / 235 + 90% AP
- Valeurs : `WAPRatio` 0.9 · `BaseDamage` 75 / 115 / 155 / 195 / 235 · `SnapbackTimeAllowed` 4 · `SnapbackDelay` 0.2 · `SnapbackQueueWindow` 0.2 · `SpellMaxRange` 600

### E · Ethereal Chains
LeBlanc launches a chain that shackles the first enemy hit. If the target remains shackled for 1.5 seconds, LeBlanc roots them and deals additional damage.

**Infobulle** : LeBlanc launches a chain that shackles the first enemy hit, dealing {{ initialdamage }} magic damage and granting True Sight.

If they remain shackled for {{ tetherduration }} seconds, LeBlanc Roots them for {{ rootduration }} seconds and deals an additional {{ delayeddamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13.2 / 12.5 / 11.8 / 11 s
- **Coût** : 50
- **Portée** : 925
- `InitialDamage` = 50 / 70 / 90 / 110 / 130 + 40% AP
- `DelayedDamage` = 80 / 120 / 160 / 200 / 240 + 85% AP
- Valeurs : `BaseInitialDamage` 50 / 70 / 90 / 110 / 130 · `BaseDelayedDamage` 80 / 120 / 160 / 200 / 240 · `InitialAPRatio` 0.4 · `DelayedAPRatio` 0.85 · `TetherDuration` 1.5 · `RootDuration` 1.5 · `TetherDistance` 865

### R · Mimic
LeBlanc casts a mimicked version of one of her basic spells.

**Infobulle** : LeBlanc mimics her most recent Ability, using it again. The mimicked Ability deals increased damage.

Mimicked Sigil of Malice deals {{ rq1damage }} magic damage when applied, and {{ rq2damage }} magic damage when consumed.
Mimicked Distortion deals {{ rwdamage }} magic damage.
Mimicked Ethereal Chains deals {{ re1damage }} magic damage when shackled and {{ re2damage }} magic damage when Rooting.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 45 / 35 / 25 s
- `RQ1Damage` = 70 / 150 / 230 + 40% AP
- `RQ2Damage` = 140 / 300 / 460 + 80% AP
- `RWDamage` = 150 / 315 / 480 + 90% AP
- `RE1Damage` = 70 / 150 / 230 + 40% AP
- `RE2Damage` = 140 / 300 / 460 + 85% AP
- Valeurs : `RQ1Base` 70 / 150 / 230 · `RQ2Base` 140 / 300 / 460 · `RWBase` 150 / 315 / 480 · `RE1Base` 70 / 150 / 230 · `RE2Base` 140 / 300 / 460 · `RQMarkDuration` 3.5 · `RQ1RE1BaseAPRatio` 0.4

## Builds observés (haut niveau)
Source : 232 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 196 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 151 | 77% | 44% |
| 1er objet : [[Stormsurge]] | 16 | 8% | 62% |
| 1er objet : [[Blackfire Torch]] | 13 | 7% | 23% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 19 | 10% | 47% |
| Core : [[Luden's Echo]] → [[Shadowflame]] → [[Stormsurge]] | 14 | 7% | 50% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 12 | 6% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 150 | 76% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 22 | 11% | 50% |
| Bottes : [[Mercury's Treads]] | 20 | 10% | 35% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 105 | 54% | 40% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 86 | 44% | 46% |
| Sorts : Flash + Ignite | 173 | 88% | 44% |
| Sorts : Flash + Teleport | 20 | 10% | 40% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEE) | 191 | 97% | 44% |
| Compétences : Q>W>E (WQEQQRQWQWRWW) | 4 | 2% | 50% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Gathering Storm]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 27 | 14% | 37% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Absorb Life]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 13 | 7% | 31% |

**Objets les plus achetés** : [[Luden's Echo]] 78% (43% V) · [[Shadowflame]] 58% (46% V) · [[Stormsurge]] 31% (55% V) · [[Rabadon's Deathcap]] 27% (49% V) · [[Zhonya's Hourglass]] 14% (43% V) · [[Void Staff]] 11% (52% V) · [[Banshee's Veil]] 10% (37% V) · [[Cryptbloom]] 9% (47% V) · [[Blackfire Torch]] 7% (23% V) · [[Hextech Gunblade]] 5% (40% V) · [[Malignance]] 3% (33% V) · [[Liandry's Torment]] 2% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blackfire Torch]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 22% V, ×5.4 plus souvent, **acheté en 1er**
- [[Void Staff]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 46% V, ×2.1 plus souvent
- [[Shadowflame]] si ≥ 3 AD ennemis : vs physical damage, 68 parties, 46% V, ×1.5 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 54% V

**Face à (même poste)** : [[Syndra]] 50% (18) · [[Galio]] 56% (9) · [[Twisted Fate]] 25% (8) · [[Orianna]] 38% (8) · [[Vladimir]] 29% (7) · [[Zed]] 43% (7) · [[Viktor]] 14% (7) · [[Fizz]] 57% (7) · [[Locke]] 14% (7) · [[Ekko]] 43% (7)

### Support : 36 parties · 36% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 18 | 50% | 28% |
| 1er objet : [[Stormsurge]] | 14 | 39% | 43% |
| 1er objet : [[Blackfire Torch]] | 2 | 6% | 100% |
| Core : [[Stormsurge]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 3 | 8% | 33% |
| Core : [[Stormsurge]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 1 | 3% | 100% |
| Core : [[Luden's Echo]] → [[Cryptbloom]] → [[Zhonya's Hourglass]] | 1 | 3% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 23 | 64% | 35% |
| Bottes : [[Ionian Boots of Lucidity]] | 7 | 19% | 43% |
| Bottes : [[Mercury's Treads]] | 1 | 3% | 0% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 15 | 42% | 47% |
| Départ : [[Health Potion]] + [[Health Potion]] | 7 | 19% | 14% |
| Sorts : Flash + Ignite | 32 | 89% | 34% |
| Sorts : Exhaust + Ignite | 2 | 6% | 50% |
| Compétences : W>Q>E (WEQWWRWQWQRQQE) | 29 | 81% | 38% |
| Compétences : Q>W>E (WEQQQRQWQWRWWEE) | 4 | 11% | 25% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Gathering Storm]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 4 | 11% | 0% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Deep Ward]] · [[Treasure Hunter]] / [[Manaflow Band]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 4 | 11% | 25% |

**Objets les plus achetés** : [[Stormsurge]] 50% (39% V) · [[Luden's Echo]] 50% (28% V) · [[Shadowflame]] 36% (38% V) · [[Zhonya's Hourglass]] 25% (33% V) · [[Cryptbloom]] 8% (100% V) · [[Rabadon's Deathcap]] 6% (100% V) · [[Blackfire Torch]] 6% (100% V) · [[Void Staff]] 3% (0% V) · [[Liandry's Torment]] 3% (100% V) · [[Lich Bane]] 3% (100% V) · [[Hextech Rocketbelt]] 3% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shadowflame]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 22% V, ×1.6 plus souvent

**Face à (même poste)** : [[Nautilus]] 33% (3) · [[Bard]] 67% (3)

## Conseils
**Avec :**
- Distortion allows you to be aggressive with your other spells while being able to return to safety.
- Using Distortion can help your positioning to land Ethereal Chains.
- You can chain Sigil of Malice and Ethereal Chains to prevent characters with blink from escaping for up to 4 seconds.

**Contre :**
- LeBlanc's ultimate can create fake LeBlancs during her spellcast or, rarely, at a distant position. 
- The fake LeBlanc created at a distance will always run at the nearest Champion, cast a harmless spell, then immediately disappear.
- Attacking LeBlanc first avoids most of her tricks, especially if she's recently used her dash, Distortion.
- Stunning or silencing LeBlanc will prevent her from activating the return part of Distortion.
