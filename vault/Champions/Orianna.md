---
type: champion
id: Orianna
key: 61
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 4
defense: 3
magic: 9
difficulty: 7
---
# Orianna, the Lady of Clockwork

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 396 apparitions : **94% de dégâts magiques**, soins 100/min, contrôle 0.9 s/min, encaisse 1147/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 565 | 110 |
| Régén PV | 7 | 0.55 |
| Mana | 418 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 20 | 4.2 |
| RM | 26 | 1.3 |
| AD | 44 | 0 |
| Vitesse d'attaque | 0.658 | 3.5% |
| Portée | 525 | |
| Vitesse | 325 | |

## Passif · Clockwork Windup
Orianna's Attacks deal additional magic damage. This damage increases the more Orianna Attacks the same target.

- **Portée** : 0
- `TotalDamage` = 10→50 (niv. 1→18) + 15% AP
- Valeurs : `StackMult` 0.15 · `StackCount` 2 · `StackDuration` 4 · `APRatio` 0.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Command: Attack
Orianna commands her Ball to fire toward a target location, dealing magic damage to targets along the way (deals less damage to subsequent targets). Her Ball remains at the target location after.

**Infobulle** : Orianna commands her Ball to move to an area, dealing {{ totaldamage }} magic damage to enemies it passes through and nearby enemies at the destination.

Damage is reduced to {{ reduceddamage }} magic damage for enemies after the first hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 35
- **Portée** : 815
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 60% AP
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `ReducedDamagePercent` 0.7

### W · Command: Dissonance
Orianna commands her Ball to release a pulse of energy, dealing magic damage around it. This leaves a field behind that speeds up allies and slows enemies.

**Infobulle** : Orianna commands her Ball to release an electric pulse, dealing {{ totaldamage }} magic damage to surrounding enemies.

The pulse leaves behind an energy field for {{ fieldduration }} seconds, Slowing enemies by {{ slowamount*100 }}% and granting allies {{ hasteamount*100 }}% Move Speed, decaying over {{ slowandhasteduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 225
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 85% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `APRatio` 0.85 · `SlowAmount` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `HasteAmount` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `FieldDuration` 3 · `SlowAndHasteDuration` 2

### E · Command: Protect
Orianna commands her Ball to attach to an allied champion, Shielding them and dealing magic damage to any enemies it passes through on the way. Additionally, the Ball grants additional Armor and Magic Resist to the champion it is attached to.

**Infobulle** : Passive: The Ball adds {{ defensebonus }} Armor and {{ defensebonus }} Magic Resist to the allied champion it is attached to.

Active: Orianna commands her Ball to attach to an allied champion, granting them {{ totalshieldtooltip }} Shield for {{ shieldduration }} seconds. Enemies the Ball passes through take {{ totaldamagetooltip }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 60
- **Portée** : 1095
- `TotalDamageTooltip` = 60 / 90 / 120 / 150 / 180 + 30% AP
- `TotalShieldTooltip` = 55 / 90 / 125 / 160 / 195 + 45% AP
- Valeurs : `ShieldAmount` 55 / 90 / 125 / 160 / 195 · `DefenseBonus` 6 / 12 / 18 / 24 / 30 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `ShieldDuration` 2.5

### R · Command: Shockwave
Orianna commands her Ball to unleash a shockwave, dealing magic damage and launching nearby enemies towards the Ball after a short delay.

**Infobulle** : Orianna commands her Ball to unleash a shockwave, dealing {{ totaldamage }} magic damage to nearby enemies and Knocking them in the direction of the Ball.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 95 / 80 s
- **Coût** : 100
- **Portée** : 410
- `TotalDamage` = 225 / 350 / 475 + 110% AP
- Valeurs : `Damage` 225 / 350 / 475 · `AoERadius` 415 · `StunDuration` 0.75

## Builds observés (haut niveau)
Source : 259 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 259 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 139 | 54% | 54% |
| 1er objet : [[Luden's Echo]] | 80 | 31% | 55% |
| 1er objet : [[Rod of Ages]] | 24 | 9% | 21% |
| Core : [[Blackfire Torch]] → [[Hextech Rocketbelt]] → [[Shadowflame]] | 10 | 4% | 60% |
| Core : [[Blackfire Torch]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 9 | 4% | 89% |
| Core : [[Blackfire Torch]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 8 | 3% | 75% |
| Bottes : [[Ionian Boots of Lucidity]] | 122 | 47% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 96 | 37% | 54% |
| Bottes : [[Mercury's Treads]] | 31 | 12% | 42% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 126 | 49% | 52% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 123 | 48% | 47% |
| Sorts : Flash + Teleport | 240 | 93% | 50% |
| Sorts : Flash + Ghost | 9 | 4% | 56% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 248 | 96% | 50% |
| Compétences : W>Q>E (QWWEQRQWWWRQQEERE) | 10 | 4% | 50% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 17 | 7% | 41% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 15 | 6% | 53% |

**Objets les plus achetés** : [[Blackfire Torch]] 54% (54% V) · [[Hextech Rocketbelt]] 37% (58% V) · [[Luden's Echo]] 31% (55% V) · [[Shadowflame]] 31% (57% V) · [[Rabadon's Deathcap]] 22% (54% V) · [[Zhonya's Hourglass]] 15% (67% V) · [[Cryptbloom]] 10% (48% V) · [[Rod of Ages]] 9% (21% V) · [[Archangel's Staff]] 8% (29% V) · [[Void Staff]] 7% (56% V) · [[Stormsurge]] 6% (44% V) · [[Liandry's Torment]] 4% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 50% V, ×1.9 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 24 parties, 67% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 21 parties, 48% V

**Face à (même poste)** : [[Syndra]] 50% (18) · [[Locke]] 50% (14) · [[Sylas]] 38% (13) · [[Ahri]] 42% (12) · [[Cassiopeia]] 75% (12) · [[Viktor]] 36% (11) · [[Yone]] 30% (10) · [[Twisted Fate]] 50% (10) · [[Galio]] 30% (10) · [[Yasuo]] 44% (9)

## Conseils
**Avec :**
- Command: Protect can be used on yourself to return the Ball back to you quickly. Combine this with Command: Attack for a quick harassment.
- Command: Dissonance is a very powerful escape tool if Orianna has the Ball. The combination of speed and leaving a slowing obstacle can be quite powerful.
- Command: Shockwave can be used to drag enemies towards you or away from you if you position the Ball properly.

**Contre :**
- Orianna can only affect the area the Ball is around. Use this to your advantage.
- Watch out for Orianna's Ball returning to her due to leashing. This may cause some unexpected situations.
