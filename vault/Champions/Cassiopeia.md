---
type: champion
id: Cassiopeia
key: 69
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 3
magic: 9
difficulty: 10
---
# Cassiopeia, the Serpent's Embrace

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 299 apparitions : **98% de dégâts magiques**, soins 253/min, contrôle 1.0 s/min, encaisse 1388/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 98 |
| Régén PV | 5.5 | 0.5 |
| Mana | 450 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 4.7 |
| RM | 32 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.647 | 1.5% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Serpentine Grace
All Move Speed bonuses are more effective on Cassiopeia.

- **Portée** : 0
- `PercentHasteMod` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Noxious Blast
Cassiopeia blasts an area with Poison after a brief delay, granting her increased Move Speed if she hits an enemy champion.

**Infobulle** : Cassiopeia blasts noxious gas, Poisoning enemies and dealing {{ tooltiptotaldamage }} magic damage over {{ poisonduration }} seconds. Hitting a champion grants Cassiopeia {{ champhitmsbonus }}% Move Speed decaying over {{ champhitmsduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 850
- `TooltipTotalDamage` = 65 / 100 / 135 / 170 / 205 + 75% AP
- Valeurs : `BaseDamage` 65 / 100 / 135 / 170 / 205 · `PoisonDuration` 3 · `ChampHitMSBonus` 30 / 35 / 40 / 45 / 50 · `ChampHitMSDuration` 3 · `NumDamageTicks` 7

### W · Miasma
Cassiopeia releases several clouds of poison, slowing, grounding, and lightly damaging enemies that pass through them. Grounded enemies cannot use Movement abilities.

**Infobulle** : Cassiopeia spews venom, leaving toxic clouds for {{ cloudduration }} seconds. Enemies in the clouds take {{ damagepersecond }} magic damage per second, are Poisoned, Grounded, and Slowed by {{ slowpercent }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 22 / 20 / 18 / 16 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 700
- `DamagePerSecond` = 20 / 25 / 30 / 35 / 40 + 10% AP
- Valeurs : `BaseDamage` 20 / 25 / 30 / 35 / 40 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `PoisonDuration` 1 · `CloudDuration` 5

### E · Twin Fang
Cassiopeia lets loose an attack that deals increased damage to Poisoned targets and heals her for a percentage of the damage dealt. If the target dies from this attack, Cassiopeia regains Mana.

**Infobulle** : Cassiopeia launches deadly fangs, dealing {{ basicdamage }} magic damage. If the enemy is Poisoned, they take an additional {{ bonuspoisoneddamage }} magic damage and Cassiopeia restores {{ healcalc }} Health, reduced to {{ healcalcminion }} Health against lane minions and small monsters.

If this kills the target, Cassiopeia restores {{ cost }} Mana.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.75 s
- **Coût** : 40
- **Portée** : 700
- `HealCalc` = 10% / 11.5% / 13% / 14.5% / 16% AP
- `BonusPoisonedDamage` = 20 / 45 / 70 / 95 / 120 + 45% AP
- `BasicDamage` = ByCharLevelBreakpoints + 20% AP
- Valeurs : `BasicAPRatio` 0.2 · `BonusDamage` 20 / 45 / 70 / 95 / 120 · `BonusAPRatio` 0.45 · `HealRatio` 0.1 / 0.115 / 0.13 / 0.145 / 0.16 · `MinionReductionModifier` 0.25

### R · Petrifying Gaze
Cassiopeia releases a swirl of magical energy from her eyes, stunning any enemies in front of her that are facing her and slowing any others with their back turned.

**Infobulle** : Cassiopeia unleashes a petrifying gaze, dealing {{ rdamage }} magic damage and Stunning enemies facing her for {{ rccduration }} seconds. Enemies facing away are Slowed by {{ rslowpercent }}% decaying over the same duration instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 825
- `RDamage` = 125 / 225 / 325 + 75% AP
- Valeurs : `RCCDuration` 2 · `RSlowPercent` 40 · `RBaseDamage` 125 / 225 / 325 · `APRatio` 0.75

## Builds observés (haut niveau)
Source : 226 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 146 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 124 | 85% | 56% |
| 1er objet : [[Archangel's Staff]] | 12 | 8% | 58% |
| 1er objet : [[Rylai's Crystal Scepter]] | 9 | 6% | 56% |
| Core : [[Rod of Ages]] → [[Rylai's Crystal Scepter]] → [[Hextech Rocketbelt]] | 20 | 14% | 85% |
| Core : [[Rod of Ages]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 13 | 9% | 62% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Rylai's Crystal Scepter]] | 11 | 8% | 82% |
| Bottes : [[Boots of Swiftness]] | 64 | 44% | 56% |
| Bottes : [[Ionian Boots of Lucidity]] | 39 | 27% | 62% |
| Bottes : [[Mercury's Treads]] | 31 | 21% | 58% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 78 | 53% | 64% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 64 | 44% | 48% |
| Sorts : Flash + Teleport | 93 | 64% | 58% |
| Sorts : Flash + Ghost | 28 | 19% | 43% |
| Compétences : E>Q>W (EQEWEREQEQRQQWWRWW) | 145 | 99% | 56% |
| Compétences : Q>E>W (QEQWQRQEQEREEWWRWW) | 1 | 1% | 100% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Move Speed, Health | 23 | 16% | 52% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Move Speed, Health | 12 | 8% | 75% |

**Objets les plus achetés** : [[Rod of Ages]] 85% (56% V) · [[Rylai's Crystal Scepter]] 67% (62% V) · [[Archangel's Staff]] 32% (59% V) · [[Hextech Rocketbelt]] 26% (74% V) · [[Liandry's Torment]] 22% (62% V) · [[Zhonya's Hourglass]] 13% (63% V) · [[Bloodletter's Curse]] 12% (41% V) · [[Rabadon's Deathcap]] 4% (33% V) · [[Cosmic Drive]] 3% (50% V) · [[Void Staff]] 1% (0% V) · [[Morellonomicon]] 1% (100% V) · [[Blackfire Torch]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 50% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 20 parties, 65% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 62% V

**Face à (même poste)** : [[Yone]] 64% (14) · [[Syndra]] 46% (13) · [[Ekko]] 50% (12) · [[Orianna]] 25% (12) · [[Locke]] 80% (5) · [[Ahri]] 40% (5) · [[LeBlanc]] 40% (5) · [[Sylas]] 80% (5) · [[Ryze]] 75% (4) · [[Azir]] 75% (4)

### ADC : 41 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 14 | 34% | 50% |
| 1er objet : [[Blackfire Torch]] | 14 | 34% | 57% |
| 1er objet : [[Archangel's Staff]] | 11 | 27% | 55% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 6 | 15% | 67% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Rylai's Crystal Scepter]] | 3 | 7% | 67% |
| Core : [[Rylai's Crystal Scepter]] → [[Archangel's Staff]] → [[Liandry's Torment]] | 2 | 5% | 100% |
| Bottes : [[Boots of Swiftness]] | 26 | 63% | 65% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 20% | 38% |
| Bottes : [[Sorcerer's Shoes]] | 3 | 7% | 67% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 22 | 54% | 41% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 16 | 39% | 69% |
| Sorts : Flash + Ghost | 13 | 32% | 54% |
| Sorts : Exhaust + Flash | 9 | 22% | 89% |
| Compétences : E>Q>W (QEEWEREQEQRQQWW) | 39 | 95% | 56% |
| Compétences : Q>E>W (EQEWERQQQQREE) | 2 | 5% | 50% |
| Runes : [[Conqueror]] · [[Presence of Mind]] · [[Legend Haste]] · [[Last Stand]] / [[Manaflow Band]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 4 | 10% | 75% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Move Speed, Health | 4 | 10% | 25% |

**Objets les plus achetés** : [[Rylai's Crystal Scepter]] 83% (56% V) · [[Archangel's Staff]] 46% (63% V) · [[Liandry's Torment]] 37% (67% V) · [[Blackfire Torch]] 37% (60% V) · [[Rod of Ages]] 34% (50% V) · [[Zhonya's Hourglass]] 24% (30% V) · [[Bloodletter's Curse]] 24% (60% V) · [[Hextech Rocketbelt]] 10% (50% V) · [[Banshee's Veil]] 7% (67% V) · [[Cosmic Drive]] 5% (100% V) · [[Rabadon's Deathcap]] 2% (100% V) · [[Force of Nature]] 2% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blackfire Torch]] si ≥ 3 AP ennemis : vs magic damage, 9 parties, 56% V, ×1.7 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Jhin]] 25% (4) · [[Ezreal]] 100% (3) · [[Zeri]] 67% (3)

### Top : 39 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rod of Ages]] | 23 | 59% | 48% |
| 1er objet : [[Archangel's Staff]] | 11 | 28% | 46% |
| 1er objet : [[Liandry's Torment]] | 1 | 3% | 100% |
| Core : [[Rod of Ages]] → [[Archangel's Staff]] → [[Rylai's Crystal Scepter]] | 6 | 15% | 67% |
| Core : [[Archangel's Staff]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 3 | 8% | 33% |
| Core : [[Rod of Ages]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 3 | 8% | 0% |
| Bottes : [[Boots of Swiftness]] | 26 | 67% | 46% |
| Bottes : [[Ionian Boots of Lucidity]] | 6 | 15% | 67% |
| Bottes : [[Gluttonous Greaves]] | 2 | 5% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 25 | 64% | 52% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 13 | 33% | 46% |
| Sorts : Flash + Teleport | 16 | 41% | 56% |
| Sorts : Flash + Ignite | 15 | 38% | 53% |
| Compétences : E>Q>W (EQEWEREQEQRQQWWRWW) | 39 | 100% | 49% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health | 4 | 10% | 75% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Coup de Grace]] · [[Presence of Mind]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 8% | 67% |

**Objets les plus achetés** : [[Archangel's Staff]] 62% (58% V) · [[Rod of Ages]] 62% (50% V) · [[Rylai's Crystal Scepter]] 51% (45% V) · [[Bloodletter's Curse]] 23% (22% V) · [[Liandry's Torment]] 18% (57% V) · [[Zhonya's Hourglass]] 15% (50% V) · [[Rabadon's Deathcap]] 8% (33% V) · [[Riftmaker]] 5% (50% V) · [[Blackfire Torch]] 5% (0% V) · [[Morellonomicon]] 3% (0% V) · [[Actualizer]] 3% (0% V)

**Face à (même poste)** : [[Akali]] 50% (4) · [[Ornn]] 33% (3) · [[Olaf]] 67% (3)

## Conseils
**Avec :**
- Use Twin Fang on poisoned stationary targets like monsters and units stunned by her Petrifying Gaze for maximum damage.
- Lead your enemy when targeting with Noxious Blast to ensure the hit.

**Contre :**
- Be wary of Cassiopeia's damage potential with Twin Fang when she has you poisoned.
- Turn away from Cassiopeia when she is casting Petrifying Gaze to get slowed instead of stunned.
