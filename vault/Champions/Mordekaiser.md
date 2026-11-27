---
type: champion
id: Mordekaiser
key: 82
patch: "16.23.1"
classes: [Fighter, Mage]
profile: [AP, Tank]
resource: Shield
attack: 4
defense: 6
magic: 7
difficulty: 4
---
# Mordekaiser, the Iron Revenant

Classes : [[Fighter]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 276 apparitions : **87% de dégâts magiques**, soins 325/min, contrôle 0.3 s/min, encaisse 2243/min.
Tags : #AP · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 104 |
| Régén PV | 5 | 0.75 |
| Shield | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 37 | 4.2 |
| RM | 32 | 2.05 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.625 | 1% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · Darkness Rise
Mordekaiser gains a powerful damage aura and Move Speed after landing 3 attacks or spells against champions or monsters.

- **Cooldown** : 0 s
- **Portée** : 0
- `AuraDamagePerStack` = 5 + 30% AP
- `PercentHealthForAura` = 1→5 (niv. 1→18)
- `MaxAuraMonsterDamage` = 40→200 (niv. 1→18)
- `BonusAPAuto` = 40% AP
- `PassiveMovementSpeed` = ByCharLevelBreakpoints
- Valeurs : `CombatTrackingDuration` 4 · `MaximumStacks` 3 · `PercentAPAddedToAutos` 0.4 · `FuryForQHit` 1 · `FuryForAutoHit` 1 · `FuryForEHit` 1 · `DoTRadius` 375 · `MovementSpeed` 0.03

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Obliterate
Mordekaiser smashes the ground with his mace dealing damage to each enemy struck. Damage is increased when hitting a single enemy.

**Infobulle** : Mordekaiser smashes the ground with Nightfall dealing {{ qdamage }} magic damage, increased to {{ empowereddamagetooltip }} if it hits only a single enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Portée** : 675
- `QDamage` = 80 / 115 / 150 / 185 / 220 + ByCharLevelBreakpoints + 120% bonus AD + 70% AP
- Valeurs : `QBaseDamage` 80 / 115 / 150 / 185 / 220 · `APRatio` 0.7 · `IsolationScalar` 1.3 / 1.35 / 1.4 / 1.45 / 1.5 · `IsolationTooltip` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `MaceStartDistance` 400 · `MaceLength` 625 · `RectangleWidth` 160 · `ADRatio` 1.2

### W · Indestructible
Mordekaiser stores damage he deals and takes to create a shield. He may consume the shield to heal.

**Infobulle** : Passive: Mordekaiser stores {{ damageconversion*100 }}% of the damage he deals and {{ damagetakenconversion*100 }}% of the damage he takes.

Active: Mordekaiser gains the stored damage as Shield. He may Recast this Ability to restore {{ healingpercent*100 }}% of the remaining Shield as Health.

Minimum Shield: {{ minhealthtooltip }}
Maximum Shield: {{ maxhealthtooltip }}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- `HealthDecay` = 0.5% Current HP
- `MaxHealthTooltip` = 30% Current HP
- `MinHealthTooltip` = 5% Current HP
- Valeurs : `Duration` 5 · `DamageConversion` 0.45 · `BaseShield` 0.05 · `HealingPercent` 0.35 / 0.375 / 0.4 / 0.425 / 0.45 · `MinionPenalty` 0.25 · `DamageTakenConversion` 0.075 · `MaxHealthCap` 0.3 · `TimeBeforeDecay` 1 · `DecayPerSecond` 0.005

### E · Death's Grasp
Mordekaiser pulls all enemies in an area.

**Infobulle** : Passive: Mordekaiser gains {{ magicpen*100 }}% Magic Penetration.

Active: Pulls enemies in his direction, dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16 / 14 / 12 / 10 s
- **Portée** : 700
- `TotalDamage` = 60 / 80 / 100 / 120 / 140 + 45% AP
- Valeurs : `Damage` 60 / 80 / 100 / 120 / 140 · `DelayBeforeMovement` 0.5 · `MaxDistance` 550 · `KnockTowardsDistance` 250 · `StandAsideRange` 900 · `MagicPen` 0.05 / 0.075 / 0.1 / 0.125 / 0.15

### R · Realm of Death
Mordekaiser drags his victim to a different dimension with him and steals a portion of their stats. If he kills them, he keeps the stats until the victim respawns.

**Infobulle** : Mordekaiser banishes a champion to the Death Realm with him for {{ spiritrealmduration }}s, stealing {{ statstealpercentscalar*100 }}% of their core stats for the duration.

If Mordekaiser kills that enemy in the Death Realm he consumes their soul, keeping the stats he stole until the target respawns.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Portée** : 650
- Valeurs : `SpiritRealmDuration` 7 · `StatStealPercentScalar` 0.1 · `ZoneRadius` 1200 · `GhostAPRatio` 0.6

## Builds observés (haut niveau)
Source : 161 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 147 parties · 56% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 71 | 48% | 58% |
| 1er objet : [[Riftmaker]] | 33 | 22% | 61% |
| 1er objet : [[Rylai's Crystal Scepter]] | 31 | 21% | 58% |
| Core : [[Dusk and Dawn]] → [[Randuin's Omen]] → [[Riftmaker]] | 5 | 3% | 40% |
| Core : [[Dusk and Dawn]] → [[Zhonya's Hourglass]] → [[Riftmaker]] | 4 | 3% | 50% |
| Core : [[Dusk and Dawn]] → [[Spirit Visage]] → [[Riftmaker]] | 4 | 3% | 100% |
| Bottes : [[Plated Steelcaps]] | 100 | 68% | 54% |
| Bottes : [[Mercury's Treads]] | 32 | 22% | 69% |
| Bottes : [[Boots of Swiftness]] | 5 | 3% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 80 | 54% | 57% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 17 | 12% | 59% |
| Sorts : Flash + Ignite | 118 | 80% | 58% |
| Sorts : Flash + Teleport | 15 | 10% | 60% |
| Compétences : Q>E>W (QWEQQRQEQEEERWWR) | 137 | 93% | 57% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEEREE) | 10 | 7% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Second Wind]] · Adaptive Force, Health Scaling, Tenacity & Slow Resist | 22 | 15% | 68% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Last Stand]] / [[Bone Plating]] · [[Revitalize]] · Attack Speed, Adaptive Force, Health Scaling | 20 | 14% | 65% |

**Objets les plus achetés** : [[Riftmaker]] 65% (62% V) · [[Dusk and Dawn]] 55% (58% V) · [[Rylai's Crystal Scepter]] 33% (62% V) · [[Liandry's Torment]] 15% (68% V) · [[Hextech Rocketbelt]] 15% (68% V) · [[Zhonya's Hourglass]] 12% (56% V) · [[Randuin's Omen]] 9% (38% V) · [[Experimental Hexplate]] 8% (58% V) · [[Spirit Visage]] 8% (75% V) · [[Bloodletter's Curse]] 7% (40% V) · [[Thornmail]] 5% (71% V) · [[Kaenic Rookern]] 3% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Randuin's Omen]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 46% V, ×5.6 plus souvent
- [[Liandry's Torment]] si ≥ 2 healers ennemis : Anti-heal, 10 parties, 80% V, ×1.8 plus souvent
- [[Hextech Rocketbelt]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 67% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 23 parties, 74% V
- [[Mercury's Treads]] si ≥ 2 healers ennemis : Anti-heal, 13 parties, 77% V

**Face à (même poste)** : [[Ambessa]] 44% (9) · [[Olaf]] 38% (8) · [[Renekton]] 88% (8) · [[Camille]] 43% (7) · [[Jayce]] 86% (7) · [[Darius]] 50% (6) · [[Jax]] 17% (6) · [[Aatrox]] 60% (5) · [[Zaahen]] 20% (5) · [[Illaoi]] 80% (5)

### Mid : 14 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 11 | 79% | 55% |
| 1er objet : [[Hextech Rocketbelt]] | 3 | 21% | 33% |
| Core : [[Dusk and Dawn]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 3 | 21% | 33% |
| Core : [[Hextech Rocketbelt]] → [[Dusk and Dawn]] → [[Zhonya's Hourglass]] | 2 | 14% | 50% |
| Core : [[Dusk and Dawn]] → [[Rylai's Crystal Scepter]] → [[Force of Nature]] | 1 | 7% | 0% |
| Bottes : [[Mercury's Treads]] | 7 | 50% | 57% |
| Bottes : [[Plated Steelcaps]] | 4 | 29% | 50% |
| Bottes : [[Gluttonous Greaves]] | 1 | 7% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 50% | 57% |
| Départ : [[Doran's Shield]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 36% | 40% |
| Sorts : Flash + Ignite | 13 | 93% | 46% |
| Sorts : Flash + Ghost | 1 | 7% | 100% |
| Compétences : Q>E>W (QWEQQRQEQEEERWWRW) | 14 | 100% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Second Wind]] · Adaptive Force, Health Scaling, Tenacity & Slow Resist | 8 | 57% | 62% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Shield Bash]] · [[Bone Plating]] · Adaptive Force, Adaptive Force, Health | 2 | 14% | 50% |

**Objets les plus achetés** : [[Dusk and Dawn]] 100% (50% V) · [[Hextech Rocketbelt]] 50% (29% V) · [[Zhonya's Hourglass]] 50% (57% V) · [[Riftmaker]] 21% (67% V) · [[Rylai's Crystal Scepter]] 7% (0% V) · [[Force of Nature]] 7% (0% V)

## Conseils
**Avec :**
- Offense is your defense. Keep fighting to build up larger Indestructible shields.
- Hitting multiple champions with the same ability can help quickly activate Darkness Rise.
- Use Realm of Death on a low health enemy to guarantee the kill and keep their stats for the rest of a teamfight.

**Contre :**
- Mordekaiser builds up a powerful damage aura when fighting champions, so keep your distance.
- Damage he deals can be converted into a large shield, and consumed for health
- Realm of Death will cut you off from your teammates completely. Try to save mobility spells to escape Mordekaiser once inside
