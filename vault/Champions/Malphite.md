---
type: champion
id: Malphite
key: 54
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, Tank]
resource: Mana
attack: 5
defense: 9
magic: 7
difficulty: 2
---
# Malphite, Shard of the Monolith

Classes : [[Tank]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 428 apparitions : **72% de dégâts magiques**, soins 131/min, contrôle 1.1 s/min, encaisse 2496/min.
Tags : #AP · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 665 | 104 |
| Régén PV | 7 | 0.55 |
| Mana | 280 | 60 |
| Régén ressource | 7.3 | 0.55 |
| Armure | 40 | 4.95 |
| RM | 28 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.736 | 3.4% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Granite Shield
Malphite is shielded by a layer of rock which absorbs damage up to 10% of his maximum Health. If Malphite has not been hit for a few seconds, this effect recharges.

- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `TotalShield` = 10% Current HP

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Seismic Shard
Malphite sends a shard of the earth through the ground at his foe, dealing damage upon impact and stealing Move Speed for 3 seconds.

**Infobulle** : Malphite launches a shard of earth at an enemy, dealing {{ qdamagecalc }} magic damage and Slowing them by {{ speedsteal }}% for {{ slowduration }} seconds. Malphite also steals the amount Slowed, gaining it as Move Speed for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 625
- `QDamageCalc` = 70 / 120 / 170 / 220 / 270 + 60% AP
- Valeurs : `SpeedSteal` 20 / 25 / 30 / 35 / 40 · `SlowDuration` 3 · `BaseDamage` 70 / 120 / 170 / 220 / 270

### W · Thunderclap
Malphite attacks with such force that it creates a sonic boom. For the next few seconds, his attacks create aftershocks in front of him.

**Infobulle** : Passive: Malphite gains {{ bonusarmorpassive*100 }}% Armor (%i:scaleArmor%{{ f1 }}). This effect is increased to {{ bonusarmorpassive*300 }}% (%i:scaleArmor%{{ f2 }}) while Granite Shield is active.

Active: Malphite's next Attack deals an additional {{ totalbonusdamage }} physical damage and creates an aftershock which deals {{ thunderclapsplash }} physical damage %i:OnHit% On-Hit in their direction. His Attacks continue to create aftershocks %i:OnHit% On-Hit for the next {{ thunderclapbuffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- `TotalBonusDamage` = 30 / 40 / 50 / 60 / 70 + 20% AP + 15% Armor
- `ThunderclapSplash` = 15 / 25 / 35 / 45 / 55 + 30% AP + 15% Armor
- `{71941255}` = ProductOfSubParts
- Valeurs : `ThunderclapBuffDuration` 5 · `ThunderclapBaseDamage` 30 / 40 / 50 / 60 / 70 · `ThunderclapSlowDamage` 2 · `ThunderclapSplashAP` 0.3 · `ThunderclapSplashArmor` 0.15 · `ThunderclapBaseDamageAPRatio` 0.2 · `ThunderclapBaseDamageArmorRatio` 0.15 · `ThunderclapSplashDamage` 15 / 25 / 35 / 45 / 55 · `BonusArmorPassive` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `BonusArmorPassiveMultiplier` 3 · `ThunderClapSplashRange` 400 · `MonsterDamageMod` 1.8

### E · Ground Slam
Malphite slams the ground, sending out a shockwave that deals magic damage based on his Armor and reduces the Attack Speed of enemies for a short duration.

**Infobulle** : Malphite slams the ground, dealing {{ edamagecalc }} magic damage and reducing Attack Speed by {{ asreduction }}% for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- `EDamageCalc` = 60 / 95 / 130 / 165 / 200 + 40% Armor + 60% AP
- Valeurs : `BaseDamage` 60 / 95 / 130 / 165 / 200 · `ASReduction` 30 / 35 / 40 / 45 / 50 · `Duration` 3

### R · Unstoppable Force
Malphite launches himself to a location at high speed, damaging enemies and knocking them into the air.

**Infobulle** : Malphite charges with the force of a landslide, dashing Unstoppably. At the end of the dash, Malphite Knocks Up for {{ knockupduration }} seconds and deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 1000
- `TotalDamage` = 200 / 300 / 400 + 90% AP
- Valeurs : `BaseDamage` 200 / 300 / 400 · `KnockupDuration` 1.5

## Builds observés (haut niveau)
Source : 225 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 197 parties · 57% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Sunfire Aegis]] | 69 | 35% | 61% |
| 1er objet : [[Malignance]] | 39 | 20% | 62% |
| 1er objet : [[Frozen Heart]] | 32 | 16% | 53% |
| Core : [[Sunfire Aegis]] → [[Kaenic Rookern]] → [[Frozen Heart]] | 6 | 3% | 50% |
| Core : [[Sunfire Aegis]] → [[Frozen Heart]] → [[Jak'Sho, The Protean]] | 5 | 2% | 60% |
| Core : [[Sunfire Aegis]] → [[Thornmail]] → [[Frozen Heart]] | 4 | 2% | 100% |
| Bottes : [[Plated Steelcaps]] | 112 | 57% | 57% |
| Bottes : [[Mercury's Treads]] | 53 | 27% | 58% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 5% | 70% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 72 | 36% | 60% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 61 | 31% | 52% |
| Sorts : Flash + Teleport | 163 | 83% | 58% |
| Sorts : Flash + Ignite | 31 | 16% | 55% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWR) | 97 | 49% | 61% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEERE) | 37 | 19% | 54% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Overgrowth]] · [[Second Wind]] · Attack Speed, Health Scaling, Health Scaling | 45 | 23% | 56% |
| Runes : [[Grasp of the Undying]] · [[Shield Bash]] · [[Conditioning]] · [[Overgrowth]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Health Scaling, Health Scaling | 33 | 17% | 46% |

**Objets les plus achetés** : [[Sunfire Aegis]] 43% (63% V) · [[Frozen Heart]] 39% (60% V) · [[Thornmail]] 28% (61% V) · [[Kaenic Rookern]] 23% (52% V) · [[Malignance]] 23% (60% V) · [[Jak'Sho, The Protean]] 18% (64% V) · [[Zeke's Convergence]] 15% (48% V) · [[Hollow Radiance]] 14% (56% V) · [[Randuin's Omen]] 10% (58% V) · [[Unending Despair]] 6% (75% V) · [[Stormsurge]] 5% (40% V) · [[Abyssal Mask]] 4% (57% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Hollow Radiance]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 65% V, ×4.5 plus souvent, **acheté en 1er**
- [[Kaenic Rookern]] si ≥ 3 AP ennemis : vs magic damage, 25 parties, 36% V, ×1.9 plus souvent
- [[Frozen Heart]] si ≥ 3 AD ennemis : vs physical damage, 53 parties, 60% V, ×1.9 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 37 parties, 51% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 75 parties, 55% V

**Face à (même poste)** : [[Jayce]] 72% (18) · [[Sylas]] 40% (10) · [[Camille]] 44% (9) · [[Jax]] 62% (8) · [[Renekton]] 57% (7) · [[Gnar]] 71% (7) · [[Yone]] 43% (7) · [[Fiora]] 86% (7) · [[Sett]] 33% (6) · [[Dr. Mundo]] 100% (6)

### Mid : 16 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 10 | 62% | 30% |
| 1er objet : [[Zhonya's Hourglass]] | 1 | 6% | 100% |
| 1er objet : [[Abyssal Mask]] | 1 | 6% | 100% |
| Core : [[Malignance]] → [[Shadowflame]] → [[Stormsurge]] | 3 | 19% | 0% |
| Core : [[Malignance]] → [[Zeke's Convergence]] → [[Abyssal Mask]] | 1 | 6% | 100% |
| Core : [[Zhonya's Hourglass]] → [[Malignance]] → [[Shadowflame]] | 1 | 6% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 5 | 31% | 40% |
| Bottes : [[Mercury's Treads]] | 4 | 25% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 25% | 25% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 44% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 7 | 44% | 57% |
| Sorts : Flash + Teleport | 9 | 56% | 56% |
| Sorts : Flash + Ignite | 7 | 44% | 43% |
| Compétences : Q>E>W (QWQEQRQEQEREEW) | 12 | 75% | 42% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEER) | 2 | 12% | 50% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Overgrowth]] · [[Bone Plating]] · Adaptive Force, Adaptive Force, Health | 2 | 12% | 50% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 1 | 6% | 100% |

**Objets les plus achetés** : [[Malignance]] 75% (33% V) · [[Stormsurge]] 38% (17% V) · [[Shadowflame]] 31% (40% V) · [[Zeke's Convergence]] 19% (67% V) · [[Abyssal Mask]] 12% (100% V) · [[Zhonya's Hourglass]] 12% (50% V) · [[Unending Despair]] 12% (100% V) · [[Thornmail]] 12% (100% V) · [[Frozen Heart]] 12% (100% V) · [[Randuin's Omen]] 6% (100% V) · [[Jak'Sho, The Protean]] 6% (100% V) · [[Luden's Echo]] 6% (0% V)

### Jungle : 12 parties · 67% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Malignance]] | 7 | 58% | 57% |
| 1er objet : [[Dusk and Dawn]] | 3 | 25% | 100% |
| 1er objet : [[Thornmail]] | 1 | 8% | 0% |
| Core : [[Dusk and Dawn]] → [[Bandlepipes]] → [[Zeke's Convergence]] | 2 | 17% | 100% |
| Core : [[Thornmail]] → [[Kaenic Rookern]] → [[Randuin's Omen]] | 1 | 8% | 0% |
| Core : [[Zeke's Convergence]] → [[Dusk and Dawn]] → [[Abyssal Mask]] | 1 | 8% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 6 | 50% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 17% | 100% |
| Bottes : [[Plated Steelcaps]] | 2 | 17% | 100% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 50% | 50% |
| Départ : [[Scorchclaw Pup]] | 2 | 17% | 100% |
| Sorts : Flash + Smite | 11 | 92% | 73% |
| Sorts : Smite + Ignite | 1 | 8% | 0% |
| Compétences : W>E>Q (WEWQWRWEWEREEQQRQQ) | 5 | 42% | 100% |
| Compétences : W>Q>E (WEQQQRWWWWRQQ) | 3 | 25% | 0% |
| Runes : [[Electrocute]] · [[Cheap Shot]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 4 | 33% | 50% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 3 | 25% | 100% |

**Objets les plus achetés** : [[Malignance]] 58% (57% V) · [[Dusk and Dawn]] 50% (83% V) · [[Zeke's Convergence]] 33% (100% V) · [[Zhonya's Hourglass]] 25% (67% V) · [[Thornmail]] 17% (50% V) · [[Kaenic Rookern]] 17% (50% V) · [[Bandlepipes]] 17% (100% V) · [[Death's Dance]] 17% (100% V) · [[Shadowflame]] 17% (100% V) · [[Stormsurge]] 17% (50% V) · [[Randuin's Omen]] 8% (0% V) · [[Abyssal Mask]] 8% (100% V)

## Conseils
**Avec :**
- Armor naturally reduces the rate that attacks go through Granite Shield, so Brutal Strikes will strengthen the shield against physical damage.
- Despite his abilities scaling on Armor, some games require Malphite to get Magic Resist. When those games occur, try getting Aegis of the Legion, Mercury's Treads, and Guardian Angel.

**Contre :**
- If you're a physical damage character stay behind your allies when fighting Malphite. Ground Slam can significantly reduce your damage output.
- Malphite is one of a couple tanks who are capable of jungling. Watch out if he gets Smite.
