---
type: champion
id: Samira
key: 360
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Samira, the Desert Rose

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 148 apparitions : **10% de dégâts magiques**, soins 278/min, contrôle 0.1 s/min, encaisse 1302/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 108 |
| Régén PV | 3.25 | 0.55 |
| Mana | 349 | 38 |
| Régén ressource | 8.2 | 0.7 |
| Armure | 26 | 4.7 |
| RM | 33 | 1.1 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.658 | 3.3% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Daredevil Impulse
Samira builds a combo by hitting attacks or abilities unique from the previous hit. Samira's attacks in melee range deal additional magic damage. Samira's attacks against enemies affected by Immobilizing effects will dash her to her attack range. If the enemy is Knocked Up, she also keeps them Knocked Up briefly.

- **Portée** : 0
- `QueenMaxDashRange` = ByCharLevelBreakpoints
- `BonusMeleeDamage` = ByCharLevelBreakpoints + StatBySubPart
- `MSBonusNew` = ByCharLevelBreakpoints
- Valeurs : `SwordRange` 200 · `VisualBonusRange` 400 · `DurationTOOLTIP` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Flair
Samira fires a shot or swings her sword, dealing damage. If cast during Wild Rush, strike all enemies in her path upon completion.

**Infobulle** : Samira fires a shot, dealing {{ damagecalc }} physical damage to the first enemy hit.

If this Ability is cast towards an enemy in melee range, Samira will instead slash with her sword, dealing {{ damagecalc }} physical damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5 / 4 / 3 / 2 s
- **Coût** : 30
- **Portée** : 950
- `DamageCalc` = 0 / 5 / 10 / 15 / 20 + 110% AD
- Valeurs : `BaseDamage` 0 / 5 / 10 / 15 / 20 · `CheatingThreshold` 20 · `CritDamageMod` 0.5 · `LifestealMod` 1 · `QADRatio` 1.1

### W · Blade Whirl
Samira slashes around her, damaging enemies and destroying enemy missiles.

**Infobulle** : Samira slashes around her for {{ slashduration }} seconds, damaging enemies twice for {{ damagecalc }} physical damage each and destroying any enemy missiles that enter the area.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 30 / 28 / 26 / 24 / 22 s
- **Coût** : 60
- **Portée** : 325
- `DamageCalc` = 20 / 35 / 50 / 65 / 80 + 50% bonus AD
- Valeurs : `BaseDamage` 20 / 35 / 50 / 65 / 80 · `SlashDuration` 0.75

### E · Wild Rush
Samira dashes through an enemy (including structures), slashing enemies she passes through and gaining Attack Speed. Killing an enemy champion refreshes this ability's cooldown.

**Infobulle** : Samira dashes through an enemy (including structures), slashing enemies she passes through dealing {{ dashdamage }} magic damage and gaining {{ bonusattackspeed*100 }}% Attack Speed for {{ attackspeedduration }} seconds. 

If an enemy champion is killed within 3 seconds of Samira damaging them, This Ability's Cooldown is reset.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 40
- **Portée** : 600
- `DashDamage` = 50 / 60 / 70 / 80 / 90 + 20% bonus AD
- Valeurs : `BaseDamage` 50 / 60 / 70 / 80 / 90 · `BonusAttackSpeed` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `DashSpeed` 1600 · `DashTotalDistance` 650 · `AttackSpeedDuration` 5

### R · Inferno Trigger
Samira unleashes a torrent of shots from her weapons, wildly shooting all enemies surrounding her.

**Infobulle** : Samira can only use this Ability if her current Style rating is S. Using this Ability consumes all Style rating.

Samira unleashes a torrent of shots from her weapons, wildly shooting all enemies surrounding her 10 times over 2 seconds, each shot dealing {{ damagecalc }} physical damage and applying Life Steal at {{ lifestealmod*100 }}% effectiveness. Each shot can also critically strike.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Portée** : 600
- `DamageCalc` = 20 / 40 / 60 + 30% AD
- Valeurs : `BaseDamage` 20 / 40 / 60 · `BaseMSBonus` 0.02 · `LifestealMod` 1 · `MinionDamageMod` 0.25 · `ADRatio` 0.3

## Builds observés (haut niveau)
Source : 106 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 106 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 87 | 82% | 47% |
| 1er objet : [[Infinity Edge]] | 14 | 13% | 71% |
| 1er objet : [[Hubris]] | 3 | 3% | 67% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 45 | 42% | 56% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 10 | 9% | 50% |
| Core : [[Infinity Edge]] → [[Lord Dominik's Regards]] → [[The Collector]] | 9 | 8% | 67% |
| Bottes : [[Gluttonous Greaves]] | 50 | 47% | 54% |
| Bottes : [[Plated Steelcaps]] | 19 | 18% | 47% |
| Bottes : [[Mercury's Treads]] | 17 | 16% | 59% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 59 | 56% | 59% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 28 | 26% | 54% |
| Sorts : Flash + Barrier | 58 | 55% | 62% |
| Sorts : Exhaust + Flash | 33 | 31% | 39% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 104 | 98% | 52% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Bloodline]] · [[Last Stand]] / [[Taste of Blood]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 22 | 21% | 46% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Tenacity & Slow Resist | 18 | 17% | 72% |

**Objets les plus achetés** : [[The Collector]] 98% (50% V) · [[Infinity Edge]] 89% (54% V) · [[Lord Dominik's Regards]] 58% (61% V) · [[Immortal Shieldbow]] 31% (61% V) · [[Bloodthirster]] 10% (73% V) · [[Guardian Angel]] 6% (33% V) · [[Mortal Reminder]] 6% (50% V) · [[Hubris]] 3% (67% V) · [[Serpent's Fang]] 2% (0% V) · [[Maw of Malmortius]] 1% (0% V) · [[Mercurial Scimitar]] 1% (0% V) · [[Death's Dance]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 46% V

**Face à (même poste)** : [[Jhin]] 65% (17) · [[Ezreal]] 64% (11) · [[Kai'Sa]] 30% (10) · [[Jinx]] 67% (6) · [[Corki]] 60% (5) · [[Aphelios]] 60% (5) · [[Nilah]] 50% (4) · [[Yunara]] 75% (4) · [[Swain]] 25% (4) · [[Lucian]] 0% (4)

## Conseils
**Avec :**
-

**Contre :**
-
