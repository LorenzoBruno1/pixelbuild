---
type: champion
id: Naafiri
key: 950
patch: "16.23.1"
classes: [Assassin, Fighter]
profile: [AD, Healer, Assassin]
resource: Mana
attack: 9
defense: 5
magic: 0
difficulty: 2
---
# Naafiri, the Hound of a Hundred Bites

Classes : [[Assassin]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 425 apparitions : **2% de dégâts magiques**, soins 422/min, contrôle 0.3 s/min, encaisse 1634/min.
Tags : #AD · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 105 |
| Régén PV | 6.25 | 0.6 |
| Mana | 400 | 55 |
| Régén ressource | 7.5 | 1 |
| Armure | 28 | 4.2 |
| RM | 32 | 2.05 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.663 | 2.1% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · We Are More
Naafiri spawns packmates that attack the targets of her attacks and abilities.

- **Portée** : 0
- `PackmateSpawnCooldown` = ByCharLevelBreakpoints
- `PackmateCap` = ByCharLevelBreakpoints
- `PackmateTotalDamage` = 10→20 (niv. 1→18) + 4% bonus AD
- `MinionExecuteThreshold` = ByCharLevelBreakpoints
- `AOEDamageModifier` = ByCharLevelBreakpoints
- Valeurs : `CooldownReduceOnKill` 1 · `CooldownReduceOnAbilityHit` 4 · `PackmateBaseAS` 0.688 · `PackmateBaseMS` 340 · `PackmateModifierTooltipOnly` 0.08 · `LeapSpeed` 1250 · `LeapMin` 75 · `LeapMax` 1200 · `PackmateTowerModifier` 0.5 · `PackmateMonsterMod` 1.55 · `PackmateTauntDuration` 2 · `PackmateLastHitHelpCD` 10 · `PackmateCSHelpRadiusMax` 800 · `PackmateCSHelpRadiusMin` 300 · `PackmateFrenzyDuration` 3 · `PackmateFrenzyMaxCounters` 3 · `PackmateFrenzyDamageMult` 1.3 · `ProcDamageModifier` 0.5 · `HealthRegenDelay` 5 · `HealthRegenPercent` 0.25 · `NonChampDamageModifier` 0.5 · `MeleeAttackDamageModifier` 2 · `PackmateBonusADRatio` 0.04

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Darkin Daggers
Naafiri hurls up to two daggers, each inflicting bleed, or each inflicting bonus damage if the target is already bleeding.

Packmates leap to attack the first champion or monster hit by this skill.

**Infobulle** : Naafiri hurls Darkin-tainted blades, dealing {{ spell.naafiriq:totaldamagefirstcast }} physical damage and inflicting a bleed, dealing {{ spell.naafiriq:totalbleeddamage }} physical damage over {{ spell.naafiriq:bleedduration }} seconds.

Naafiri can Recast this Ability. If enemies hit are already bleeding from this Ability, it instead deals the remaining bleed damage plus between {{ spell.naafiriq:totalmindamagesecondcast }} and {{ spell.naafiriq:totalmaxdamagesecondcast }} physical damage, based on their missing Health. If that target was a champion or large monster, Naafiri restores {{ spell.naafiriq:totalhealsecondcast }} Health.

Packmates will leap at the first champion or monster hit and attack them for {{ spell.naafirip:packmatetauntduration }} seconds. 

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 900
- `TotalDamageFirstCast` = 35 / 40 / 45 / 50 / 55 + 20% bonus AD
- `TotalMinDamageSecondCast` = 30 / 42.5 / 55 / 67.5 / 80 + 40% bonus AD
- `TotalHealSecondCast` = 55 / 70 / 85 / 100 / 115 + 45% bonus AD
- `TotalBleedDamage` = 35 / 60 / 85 / 110 / 135 + 80% bonus AD
- `MinionExecuteThreshold` = ByCharLevelBreakpoints
- `TotalMaxDamageSecondCast` = 30 / 42.5 / 55 / 67.5 / 80 + 70% bonus AD
- Valeurs : `BaseDamageFirstCast` 35 / 40 / 45 / 50 / 55 · `BaseDamageSecondCast` 30 / 42.5 / 55 / 67.5 / 80 · `BleedBaseDamage` 35 / 60 / 85 / 110 / 135 · `BleedInterval` 0.5 · `RecastWindow` 4 · `RecastLockout` 0.75 · `BaseHealSecondCast` 55 / 70 / 85 / 100 / 115 · `BleedDuration` 5 · `ExecuteMultiplier` 2 · `MinionMod` 1 · `FirstCastBonusADRatio` 0.2 · `SecondCastBonusADRatio` 0.4 · `BleedBonusADRatio` 0.8 · `HealBonusADRatio` 0.45 · `SecondCastMaxADRatio` 0.7

### W · The Call of the Pack
Naafiri becomes Untargetable and empowers her pack, spawning additional packmates and gaining increased Move Speed and Attack Damage.

**Infobulle** : Naafiri becomes Untargetable for {{ untargetableduration }} second and prepares to hunt, spawning {{ packmatestoadd }} additional Packmates and gaining {{ bonusad }} Attack Damage and {{ movespeedamount*100 }}% Move Speed for {{ duration }} seconds.

Packmates become Untargetable and are recalled to Naafiri.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 24 / 22 / 20 / 18 s
- **Coût** : 60
- `BonusAD` = 22% AD
- Valeurs : `PackmatesToAdd` 2 · `Duration` 5 · `MoveSpeedAmount` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `MoveSpeedDuration` 5 · `PackmateSpawnRateIncrease` 0.5 · `NaafiriADPercentBoost` 0.22 · `UntargetableDuration` 1

### E · Eviscerate
Naafiri dashes and damages enemies in an area around her, recalling her packmates and fully healing them.

**Infobulle** : Naafiri surges forward, dealing {{ totaldamagefirstslash }} physical damage, then explodes in a flurry of blades, dealing {{ totaldamagesecondslash }} physical damage.

Packmates become Untargetable and are recalled to Naafiri restoring 100% Health. 
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 40
- **Portée** : 450
- `TotalDamageFirstSlash` = 15 / 25 / 35 / 45 / 55 + 40% bonus AD
- `TotalDamageSecondSlash` = 60 / 85 / 110 / 135 / 160 + 80% bonus AD
- Valeurs : `BaseDamageFirstSlash` 15 / 25 / 35 / 45 / 55 · `ADRatioFirstSlash` 0.4 · `BaseDamageSecondHit` 60 / 85 / 110 / 135 / 160 · `ADRatioSecondHit` 0.8 · `RadiusSecondSlash` 230 · `DashDistance` 450 · `DashSpeed` 900 · `MaxDashCheatDistance` 650 · `MinDashDistance` 250

### R · Hounds' Pursuit
Naafiri and her packmates dash at a champion, dealing damage. Naafiri reveals nearby enemies if she scores a takedown and can recast this Ability once. The second cast grants a shield.

**Infobulle** : Naafiri dashes at an enemy champion, dealing {{ totaldamage }} physical damage and briefly Slowing them. Packmates become Untargetable and dash alongside Naafiri, dealing {{ packmatedamage }} physical damage per Packmate.

If Naafiri scores a Takedown within {{ takedownwindow }} seconds she reveals nearby enemies and can recast this Ability once. The second cast grants {{ shieldtotal }} Shield for {{ shieldduration }} seconds.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 95 / 80 s
- **Coût** : 100
- **Portée** : 900
- `TotalDamage` = 125 / 200 / 275 + 100% bonus AD
- `ArmorShred` = ByCharLevelBreakpoints
- `ShieldTotal` = 100 / 150 / 200 + 150% bonus AD
- Valeurs : `BaseDamage` 125 / 200 / 275 · `DashSpeed` 1800 · `SlowDuration` 0.25 · `SlowPercent` -0.99 · `PackmateModifier` 0.1 · `FailCastCDRefund` 0.5 · `ShredDuration` 3 · `TakedownWindow` 7 · `RecastWindow` 12 · `ShieldDuration` 3 · `ShieldSize` 100 / 150 / 200 · `VisionDuration` 4 · `VisionPulseDuration` 1 · `VisionRadius` 2100 · `WRefreshOnCast` 1.75

## Builds observés (haut niveau)
Source : 272 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 244 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 199 | 82% | 48% |
| 1er objet : [[Hubris]] | 25 | 10% | 44% |
| 1er objet : [[Eclipse]] | 10 | 4% | 30% |
| Core : [[Voltaic Cyclosword]] → [[Black Cleaver]] → [[Death's Dance]] | 48 | 20% | 58% |
| Core : [[Voltaic Cyclosword]] → [[Black Cleaver]] → [[Serpent's Fang]] | 15 | 6% | 53% |
| Core : [[Voltaic Cyclosword]] → [[Black Cleaver]] → [[Spear of Shojin]] | 15 | 6% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 71 | 29% | 48% |
| Bottes : [[Mercury's Treads]] | 55 | 22% | 62% |
| Bottes : [[Plated Steelcaps]] | 34 | 14% | 44% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 89 | 36% | 44% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 68 | 28% | 47% |
| Sorts : Flash + Smite | 237 | 97% | 46% |
| Sorts : Smite + Ignite | 5 | 2% | 60% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 235 | 96% | 46% |
| Compétences : Q>W>E (QEWQQRQWQWRWWEER) | 5 | 2% | 60% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 35 | 14% | 51% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 16 | 7% | 50% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 90% (48% V) · [[Black Cleaver]] 62% (53% V) · [[Death's Dance]] 36% (58% V) · [[Axiom Arc]] 20% (46% V) · [[Spear of Shojin]] 17% (48% V) · [[Serpent's Fang]] 14% (41% V) · [[Hubris]] 12% (43% V) · [[Guardian Angel]] 10% (68% V) · [[Serylda's Grudge]] 8% (58% V) · [[Maw of Malmortius]] 7% (82% V) · [[Edge of Night]] 6% (53% V) · [[Endless Hunger]] 6% (73% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Spear of Shojin]] si ≥ 2 healers ennemis : Anti-heal, 20 parties, 55% V, ×1.9 plus souvent
- [[Spear of Shojin]] si ≥ 3 AP ennemis : vs magic damage, 22 parties, 46% V, ×1.8 plus souvent
- [[Axiom Arc]] si ≥ 3 AP ennemis : vs magic damage, 25 parties, 40% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 38 parties, 53% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 27 parties, 48% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 11 parties, 46% V
- [[Mercury's Treads]] si ≥ 2 tanks ennemis : vs tanks, 32 parties, 69% V

**Face à (même poste)** : [[Lee Sin]] 49% (35) · [[Jarvan IV]] 40% (15) · [[Talon]] 36% (14) · [[Nidalee]] 38% (13) · [[Qiyana]] 38% (13) · [[Kha'Zix]] 50% (12) · [[Graves]] 62% (8) · [[Vi]] 38% (8) · [[Rek'Sai]] 57% (7) · [[Nocturne]] 17% (6)

### Mid : 28 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 15 | 54% | 53% |
| 1er objet : [[Eclipse]] | 8 | 29% | 50% |
| 1er objet : [[Serpent's Fang]] | 2 | 7% | 0% |
| Core : [[Voltaic Cyclosword]] → [[Black Cleaver]] → [[Edge of Night]] | 2 | 7% | 100% |
| Core : [[Eclipse]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 1 | 4% | 100% |
| Core : [[Eclipse]] → [[Edge of Night]] → [[Serpent's Fang]] | 1 | 4% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 11 | 39% | 36% |
| Bottes : [[Mercury's Treads]] | 7 | 25% | 29% |
| Bottes : [[Gluttonous Greaves]] | 4 | 14% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 13 | 46% | 31% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 9 | 32% | 89% |
| Sorts : Flash + Ignite | 20 | 71% | 45% |
| Sorts : Flash + Teleport | 4 | 14% | 50% |
| Compétences : Q>E>W (QWEQQRQEQEREEW) | 26 | 93% | 54% |
| Compétences : Q>W>E (QEWQQRQWQWRWWE) | 2 | 7% | 0% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 3 | 11% | 33% |
| Runes : [[Deathfire Touch]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health | 2 | 7% | 50% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 79% (50% V) · [[Eclipse]] 36% (50% V) · [[Serpent's Fang]] 29% (25% V) · [[Black Cleaver]] 25% (43% V) · [[Serylda's Grudge]] 25% (43% V) · [[Edge of Night]] 21% (100% V) · [[Death's Dance]] 18% (80% V) · [[Guardian Angel]] 11% (67% V) · [[Lord Dominik's Regards]] 11% (67% V) · [[Axiom Arc]] 7% (100% V) · [[Hubris]] 7% (100% V) · [[Bastionbreaker]] 7% (100% V)

## Conseils
**Avec :**
- Across the sands of Shurima, a chorus of howls rings out. It is the call of the dune hounds, voracious predators who form packs and compete for the right to hunt in these barren lands. Among them, one pack stands above all, for they are driven not only by canine instincts, but by the ancient power of the Darkin.

**Contre :**
-
