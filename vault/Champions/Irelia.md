---
type: champion
id: Irelia
key: 39
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Mana
attack: 7
defense: 4
magic: 5
difficulty: 5
---
# Irelia, the Blade Dancer

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 506 apparitions : **24% de dégâts magiques**, soins 419/min, contrôle 0.5 s/min, encaisse 2184/min.
Tags : #AD · #Healer · #Tank · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 115 |
| Régén PV | 3.5 | 0.85 |
| Mana | 350 | 50 |
| Régén ressource | 8 | 0.8 |
| Armure | 36 | 4.7 |
| RM | 30 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.656 | 2.5% |
| Portée | 200 | |
| Vitesse | 335 | |

## Passif · Ionian Fervor
When Irelia strikes enemies with spells she gains stacking bonus Attack Speed. At maximum stacks she also gains bonus damage on hit.

- **Cooldown** : 0 s
- **Portée** : 0
- `SingleStackAS` = 10→25 (niv. 1→18)
- `OnHitBonus` = {b22609db} + 20% bonus AD
- Valeurs : `BuffDuration` 6 · `MaxStacks` 4 · `OnHitStructureMod` 0.5 · `OnHitBaseDamage` 10 · `OnHitPerLevel` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bladesurge
Irelia dashes forward to strike her target, healing herself. If the target is Marked or dies to Bladesurge, its cooldown refreshes.

**Infobulle** : Irelia dashes to an enemy, dealing {{ championdamage }} physical damage and restoring {{ healamount }} Health to herself. If the enemy dies or was Unsteady, the Cooldown is refreshed.

Deals {{ miniondamage }} damage to minions.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 15
- **Portée** : 600
- `ChampionDamage` = 5 / 25 / 45 / 65 / 85 + 80% AD
- `MinionDamage` = 5 / 25 / 45 / 65 / 85 + ByCharLevelBreakpoints + 80% AD
- `HealAmount` = 9% / 10% / 11% / 12% / 13% AD
- Valeurs : `BaseDamage` 5 / 25 / 45 / 65 / 85 · `DashSpeedBonus` 1400 · `HealTADCoefficient` 0.09 / 0.1 / 0.11 / 0.12 / 0.13

### W · Defiant Dance
Irelia charges a strike that deals more damage as she charges. She takes reduced physical damage during the charge.

**Infobulle** : Begin Charging: Irelia enters a defensive stance for up to {{ maxduration }} seconds, becoming unable to act but reducing physical damage taken by {{ finalphysicaldr }}% and magic damage taken by {{ finalmagicdr }}%.

Release: Irelia lashes out with her blades, dealing {{ mindamagecalc }} physical damage increased up to {{ maxdamagecalc }} based on charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 825
- `FinalPhysicalDR` = 40→70 (niv. 1→18) + 8% AP
- `MinDamageCalc` = 10 / 20 / 30 / 40 / 50 + 40% AD + 50% AP
- `MaxDamageCalc` = 30 / 60 / 90 / 120 / 150 + 120% AD + 150% AP
- Valeurs : `BasePhysicalDR` 50 · `MaxDuration` 1.5 · `MinDamage` 10 / 20 / 30 / 40 / 50 · `MaxDamage` 30 / 60 / 90 / 120 / 150 · `MaxBonusRatio` 2 · `ChargeTimeForMax` 0.75 · `MRReductionAmount` 0.5

### E · Flawless Duet
Irelia sends out two blades which converge on each other. Enemies caught in between are damaged, stunned and Marked.

**Infobulle** : Irelia throws a blade into the ground and can Recast for up to {{ buffduration }} seconds. 

Recast: Irelia throws a second blade, then they fly towards each other Stunning for {{ stunduration }} seconds and dealing {{ totaldamage }} magic damage. Champions and large jungle monsters become Unsteady for {{ markduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 50
- **Portée** : 850
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 100% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `StunDuration` 0.75 · `RevTime` 0.35 · `BuffDuration` 3.5 · `CDBetweenCast` 0.25 · `MaxRange` 775 · `MinRange` 50 · `MarkDuration` 5 · `APRatio` 1

### R · Vanguard's Edge
Irelia fires a massive number of blades that explode outward upon hitting an enemy champion. Enemies hit by the blades are damaged and Marked. Afterwards the blades form a wall that will damage and slow enemies that walk through it.

**Infobulle** : Irelia launches a barrage of blades, dealing {{ missiledamage }} magic damage and making champions and large jungle monsters Unsteady for {{ markduration }} seconds. The barrage explodes into a cage around the first champion hit for {{ zoneduration }} seconds. The cage deals {{ zonedamage }} magic damage and Slows by {{ slowamount }}% for {{ ccduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 125 / 105 / 85 s
- **Coût** : 100
- **Portée** : 950
- `MissileDamage` = 125 / 200 / 275 + 100% AP
- `ZoneDamage` = 125 / 200 / 275 + 100% AP
- Valeurs : `BaseMissileDamage` 125 / 200 / 275 · `BaseZoneDamage` 125 / 200 / 275 · `CCDuration` 1.5 · `SlowAmount` 90 · `MarkDuration` 5 · `ZoneDuration` 2.5 · `CooldownAmount` 0.5 / 1 / 1.5 · `APRatio` 1

## Builds observés (haut niveau)
Source : 341 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 257 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blade of The Ruined King]] | 255 | 99% | 54% |
| 1er objet : [[Wit's End]] | 1 | 0% | 0% |
| Core : [[Blade of The Ruined King]] → [[Wit's End]] → [[Hullbreaker]] | 64 | 25% | 58% |
| Core : [[Blade of The Ruined King]] → [[Hullbreaker]] → [[Death's Dance]] | 23 | 9% | 56% |
| Core : [[Blade of The Ruined King]] → [[Death's Dance]] → [[Kraken Slayer]] | 18 | 7% | 67% |
| Bottes : [[Plated Steelcaps]] | 163 | 63% | 53% |
| Bottes : [[Mercury's Treads]] | 69 | 27% | 52% |
| Bottes : [[Gluttonous Greaves]] | 1 | 0% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 126 | 49% | 59% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 106 | 41% | 48% |
| Sorts : Flash + Ignite | 156 | 61% | 56% |
| Sorts : Exhaust + Flash | 71 | 28% | 49% |
| Compétences : Q>W>E (QEWQQRQWQWWRWEEERE) | 248 | 96% | 54% |
| Compétences : Q>E>W (QEWQQRQEQEEREWWW) | 9 | 4% | 44% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Triple Tonic]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Health | 89 | 35% | 55% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Jack Of All Trades]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 39 | 15% | 62% |

**Objets les plus achetés** : [[Blade of The Ruined King]] 100% (54% V) · [[Hullbreaker]] 56% (52% V) · [[Wit's End]] 42% (57% V) · [[Death's Dance]] 30% (56% V) · [[Kraken Slayer]] 24% (57% V) · [[Guardian Angel]] 12% (67% V) · [[Terminus]] 5% (50% V) · [[Maw of Malmortius]] 4% (44% V) · [[Sterak's Gage]] 3% (25% V) · [[Endless Hunger]] 3% (62% V) · [[Mortal Reminder]] 2% (40% V) · [[Randuin's Omen]] 2% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Kraken Slayer]] si ≥ 3 AD ennemis : vs physical damage, 39 parties, 56% V, ×1.9 plus souvent
- [[Wit's End]] si ≥ 3 AP ennemis : vs magic damage, 63 parties, 57% V, ×1.6 plus souvent
- [[Kraken Slayer]] si ≥ 2 assassins ennemis : vs burst, 35 parties, 60% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 59 parties, 58% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 16 parties, 56% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 105 parties, 61% V

**Face à (même poste)** : [[Jayce]] 71% (21) · [[Yone]] 38% (13) · [[Renekton]] 55% (11) · [[Gnar]] 70% (10) · [[Sett]] 40% (10) · [[Aatrox]] 33% (9) · [[Volibear]] 50% (8) · [[Zaahen]] 50% (8) · [[Fiora]] 62% (8) · [[Heimerdinger]] 71% (7)

### Mid : 84 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blade of The Ruined King]] | 80 | 95% | 52% |
| 1er objet : [[Stridebreaker]] | 2 | 2% | 50% |
| 1er objet : [[Hextech Gunblade]] | 1 | 1% | 0% |
| Core : [[Blade of The Ruined King]] → [[Death's Dance]] → [[Kraken Slayer]] | 19 | 23% | 58% |
| Core : [[Blade of The Ruined King]] → [[Hullbreaker]] → [[Death's Dance]] | 8 | 10% | 50% |
| Core : [[Blade of The Ruined King]] → [[Hullbreaker]] → [[Kraken Slayer]] | 4 | 5% | 50% |
| Bottes : [[Mercury's Treads]] | 34 | 40% | 53% |
| Bottes : [[Plated Steelcaps]] | 23 | 27% | 52% |
| Bottes : [[Gluttonous Greaves]] | 18 | 21% | 61% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 40 | 48% | 52% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 38 | 45% | 53% |
| Sorts : Flash + Ignite | 51 | 61% | 51% |
| Sorts : Flash + Teleport | 21 | 25% | 43% |
| Compétences : Q>W>E (QEWQQRQWQWWRWEEE) | 81 | 96% | 52% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 3 | 4% | 33% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Triple Tonic]] · [[Jack Of All Trades]] · Attack Speed, Adaptive Force, Health | 23 | 27% | 70% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Jack Of All Trades]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 11 | 13% | 18% |

**Objets les plus achetés** : [[Blade of The Ruined King]] 95% (52% V) · [[Kraken Slayer]] 46% (59% V) · [[Death's Dance]] 42% (54% V) · [[Hullbreaker]] 23% (58% V) · [[Wit's End]] 21% (61% V) · [[Guardian Angel]] 7% (67% V) · [[Endless Hunger]] 7% (67% V) · [[Maw of Malmortius]] 4% (33% V) · [[Terminus]] 4% (33% V) · [[Randuin's Omen]] 4% (67% V) · [[Stridebreaker]] 2% (50% V) · [[Zhonya's Hourglass]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Wit's End]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 55% V, ×3.0 plus souvent
- [[Death's Dance]] si ≥ 3 AD ennemis : vs physical damage, 23 parties, 44% V, ×1.7 plus souvent
- [[Kraken Slayer]] si ≥ 2 assassins ennemis : vs burst, 21 parties, 71% V, ×1.6 plus souvent
- [[Kraken Slayer]] si ≥ 3 AD ennemis : vs physical damage, 25 parties, 60% V, ×1.5 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 58% V
- [[Plated Steelcaps]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 55% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 47% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 62% V

**Face à (même poste)** : [[Syndra]] 38% (8) · [[Lissandra]] 75% (4) · [[Yone]] 75% (4) · [[Diana]] 67% (3) · [[Yasuo]] 33% (3) · [[Zed]] 67% (3) · [[Vladimir]] 67% (3) · [[Viktor]] 33% (3) · [[Aurora]] 0% (3) · [[Ekko]] 0% (3)

## Conseils
**Avec :**
- Use Bladesurge to cover great distances by targeting low life minions on your way to champion targets.
- Defiant Dance is not interrupted by crowd control, try timing it for incoming disables.
- Flawless Duet does not have a maximum travel distance, try using it in creative ways.

**Contre :**
- Pay attention to Ionian Fervor stacks and try to engage Irelia when it is down.
- Minion waves greatly enhance Irelia's mobility, beware fighting her inside one.
- Beware of wasting your high impact spells on Defiant Dance.
