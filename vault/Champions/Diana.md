---
type: champion
id: Diana
key: 131
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 7
defense: 6
magic: 8
difficulty: 4
---
# Diana, Scorn of the Moon

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 266 apparitions : **89% de dégâts magiques**, soins 208/min, contrôle 0.4 s/min, encaisse 1908/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 109 |
| Régén PV | 6.5 | 0.85 |
| Mana | 375 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 31 | 4.3 |
| RM | 32 | 2.05 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 150 | |
| Vitesse | 345 | |

## Passif · Moonsilver Blade
Every third strike cleaves nearby enemies for an additional magic damage. After casting a spell, Diana gains Attack Speed for 5 seconds.

- **Cooldown** : 28 s
- `CleaveDamage` = ByCharLevelBreakpoints + 50% AP
- `BonusAS` = 0.15→0.35 (niv. 1→18)
- Valeurs : `APRatio` 0.5 · `BuffDuration` 5 · `AttackSpeedValue` 0.3 · `AttackCount` 3 · `MonsterMod` 2.7

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Crescent Strike
Unleashes a bolt of lunar energy in an arc dealing magic damage.

Afflicts enemies struck with Moonlight, revealing them if they are not stealthed for 3 seconds.

**Infobulle** : Diana unleashes an arc of lunar energy, dealing {{ totaldamage }} magic damage and marking with Moonlight for {{ moonlightduration }} seconds. 

Moonlight reveals enemies that are not stealthed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 50
- **Portée** : 900
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 70% AP
- Valeurs : `MoonlightDuration` 3 · `BaseDamage` 70 / 105 / 140 / 175 / 210 · `APRatio` 0.7

### W · Pale Cascade
Diana creates three orbiting spheres that detonate on contact with enemies to deal damage in an area. She also gains a temporary shield that absorbs damage. If her third sphere detonates, the shield gains additional strength.

**Infobulle** : Diana creates three orbiting spheres for {{ shieldduration }} seconds that explode on contact, each dealing {{ totaldamage }} magic damage, up to a max of {{ totalmaxdamage }} damage.

Diana also gains {{ shieldvalue }} Shield for the same duration. When the last sphere detonates, she gains an additional {{ shieldvalue }} Shield and refreshes the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 13.5 / 12 / 10.5 / 9 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `ShieldValue` = 45 / 60 / 75 / 90 / 105 + 30% AP + 14% bonus Current HP
- `TotalDamage` = 20 / 32 / 44 / 56 / 68 + 18% AP
- Valeurs : `ShieldBase` 45 / 60 / 75 / 90 / 105 · `OrbDamage` 20 / 32 / 44 / 56 / 68 · `ShieldAPRatio` 0.3 · `ShieldDuration` 5 · `OrbAPRatio` 0.18 · `ShieldBHPRatio` 0.14

### E · Lunar Rush
Becomes the living embodiment of the vengeful moon, dashing to an enemy and dealing magic damage.

Lunar Rush has no cooldown when used to dash to an enemy afflicted with Moonlight. All other enemies will have the Moonlight debuff removed regardless of whether they were the target of Lunar Rush.

**Infobulle** : Diana becomes as the vengeful moon, dashing to an enemy and dealing {{ totaldamage }} magic damage. If the target is afflicted with Moonlight, this Ability's Cooldown is refreshed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 825
- `TotalDamage` = 50 / 70 / 90 / 110 / 130 + 60% AP
- Valeurs : `BaseDamage` 50 / 70 / 90 / 110 / 130 · `APRatio` 0.6 · `CDResetTime` 0.25

### R · Moonfall
Diana reveals and draws in all nearby enemies and slows them.

If Diana pulls in one or more enemy champions, the moonlight crashes down onto her after a short delay, dealing magic damage in an area around her, increased for each target beyond the first pulled.

**Infobulle** : Diana Pulls In, Slows by {{ slowtooltip }}%, and reveals nearby enemies for {{ slowduration }} seconds.

If Diana hits at least one enemy champion, she calls to the moon, dealing {{ rexplosiondamage }} magic damage plus {{ rmultihitamplification }} for each champion pulled beyond the first, up to a max of an additional {{ maxdamage }} damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 475
- `RExplosionDamage` = 200 / 300 / 400 + 60% AP
- `RMultiHitAmplification` = MultiHitAmp + 15% AP
- Valeurs : `Damage` 200 / 300 / 400 · `Delay` 1 · `SlowPotency` -0.4 / -0.5 / -0.6 · `SlowDuration` 2 · `SlowTooltip` 40 / 50 / 60 · `MultihitAmp` 35 / 60 / 85

## Builds observés (haut niveau)
Source : 146 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 98 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 55 | 56% | 51% |
| 1er objet : [[Hextech Rocketbelt]] | 17 | 17% | 41% |
| 1er objet : [[Nashor's Tooth]] | 15 | 15% | 67% |
| Core : [[Dusk and Dawn]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 16 | 16% | 50% |
| Core : [[Dusk and Dawn]] → [[Riftmaker]] → [[Bloodletter's Curse]] | 6 | 6% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 4 | 4% | 25% |
| Bottes : [[Sorcerer's Shoes]] | 32 | 33% | 47% |
| Bottes : [[Mercury's Treads]] | 28 | 29% | 54% |
| Bottes : [[Plated Steelcaps]] | 20 | 20% | 55% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 21 | 21% | 48% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 20 | 20% | 60% |
| Sorts : Flash + Smite | 98 | 100% | 52% |
| Compétences : Q>W>E (QWEQQRQWQWRWWE) | 83 | 85% | 54% |
| Compétences : W>Q>E (QEWWWRWQWQQRQEEER) | 12 | 12% | 42% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 17 | 17% | 59% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 8% | 50% |

**Objets les plus achetés** : [[Dusk and Dawn]] 67% (53% V) · [[Riftmaker]] 53% (56% V) · [[Zhonya's Hourglass]] 46% (53% V) · [[Hextech Rocketbelt]] 20% (45% V) · [[Nashor's Tooth]] 16% (62% V) · [[Shadowflame]] 10% (60% V) · [[Bloodletter's Curse]] 9% (67% V) · [[Rabadon's Deathcap]] 9% (78% V) · [[Lich Bane]] 9% (56% V) · [[Liandry's Torment]] 8% (62% V) · [[Abyssal Mask]] 3% (33% V) · [[Stormsurge]] 3% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 8 parties, 38% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 50% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 60% V

**Face à (même poste)** : [[Lee Sin]] 43% (7) · [[Graves]] 67% (6) · [[Qiyana]] 20% (5) · [[Jarvan IV]] 60% (5) · [[Cho'Gath]] 60% (5) · [[Nidalee]] 50% (4) · [[Kha'Zix]] 50% (4) · [[Rammus]] 100% (4) · [[Taliyah]] 100% (3) · [[Evelynn]] 0% (3)

### Mid : 48 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 30 | 62% | 50% |
| 1er objet : [[Stormsurge]] | 14 | 29% | 57% |
| 1er objet : [[Shadowflame]] | 2 | 4% | 100% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 10 | 21% | 70% |
| Core : [[Lich Bane]] → [[Shadowflame]] → [[Stormsurge]] | 3 | 6% | 67% |
| Core : [[Stormsurge]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 2 | 4% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 42 | 88% | 55% |
| Bottes : [[Mercury's Treads]] | 3 | 6% | 100% |
| Bottes : [[Gluttonous Greaves]] | 1 | 2% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 26 | 54% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 21 | 44% | 62% |
| Sorts : Flash + Ignite | 33 | 69% | 61% |
| Sorts : Flash + Teleport | 15 | 31% | 47% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEER) | 47 | 98% | 57% |
| Compétences : Q>E>W (QWEQQRQEEQR) | 1 | 2% | 0% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Shield Bash]] · Adaptive Force, Adaptive Force, Health | 9 | 19% | 44% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Bone Plating]] · [[Shield Bash]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 19% | 89% |

**Objets les plus achetés** : [[Shadowflame]] 67% (69% V) · [[Lich Bane]] 65% (52% V) · [[Stormsurge]] 44% (57% V) · [[Zhonya's Hourglass]] 40% (68% V) · [[Rabadon's Deathcap]] 15% (43% V) · [[Hextech Rocketbelt]] 6% (33% V) · [[Dusk and Dawn]] 4% (100% V) · [[Void Staff]] 4% (50% V) · [[Nashor's Tooth]] 4% (50% V) · [[Riftmaker]] 2% (100% V) · [[Banshee's Veil]] 2% (100% V) · [[Imperial Mandate]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 64% V, ×2.0 plus souvent

**Face à (même poste)** : [[Locke]] 60% (5) · [[Viktor]] 20% (5) · [[Ekko]] 25% (4) · [[Irelia]] 33% (3) · [[Sylas]] 67% (3) · [[Lissandra]] 100% (3)

## Conseils
**Avec :**
- Landing Crescent Strike is critically important, but don't be afraid to miss. The cooldown is short and the mana cost is low.
- Consider when to cast Lunar Rush without Moonlight and when to wait for another Crescent Strike.
- Use Moonfall and Lunar Rush to stay on targets and activate Moonsilver Blade for extra damage.

**Contre :**
- Dodge Crescent Strike, or move to safety if you are affected by Moonlight.
- Pale Cascade orbs only last a few seconds. Avoid Diana and engage her after the shield dissipates.
- Diana can play very aggressively if she uses Lunar Rush without Moonlight, but you can punish her by slowing or stunning her when she has no way to get back into position.
