---
type: champion
id: Shaco
key: 35
patch: "16.23.1"
classes: [Assassin]
profile: [Assassin]
resource: Mana
attack: 8
defense: 4
magic: 6
difficulty: 9
---
# Shaco, the Demon Jester

Classes : [[Assassin]]

## Profil mesuré en partie
Mesuré sur 268 apparitions : **54% de dégâts magiques**, soins 219/min, contrôle 1.0 s/min, encaisse 1146/min.
Tags : #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 99 |
| Régén PV | 8.5 | 0.55 |
| Mana | 297 | 40 |
| Régén ressource | 6 | 0.35 |
| Armure | 30 | 4 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.694 | 3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Backstab
Shaco's basic attacks and Two-Shiv Poison deal additional damage when striking from behind.

- **Cooldown** : 0 s
- **Portée** : 0
- `MonsterDamageTooltip` = StatBySubPart + 40% AP
- `BasicAttackDamage` = 20→35 (niv. 1→18) + 20% bonus AD
- `ShivDamage` = 15→50 (niv. 1→18) + 10% AP
- Valeurs : `PerUnitCD` 3 · `MonsterCritMod` 2 · `APRatio` 0.4 · `CloneMult` 0.75 · `ShivSlowAmount` -0.4 · `ShredDuration` 4 · `ShivExecuteDamagePercent` 1.5 · `AttackBonusADRatio` 0.2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Deceive
Shaco becomes Invisible and teleports to target location.

His first attack while Invisible is empowered, dealing bonus damage and critically striking if he attacks from behind.

**Infobulle** : Shaco teleports and becomes Invisible for {{ stealthduration }} seconds. Using Jack In The Box or Hallucinate does not break Invisibility.

Shaco's next Attack while Invisible deals an additional {{ totaldamage }} physical damage. If striking from behind, this Attack critically strikes for {{ qcritdamagemod }} damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 40
- **Portée** : 400
- `TotalDamage` = 25 / 35 / 45 / 55 / 65 + 60% bonus AD
- `QCritDamageMod` = SumOfSubParts
- Valeurs : `BaseDamage` 25 / 35 / 45 / 55 / 65 · `StealthDuration` 2.5 / 2.75 / 3 / 3.25 / 3.5 · `CDRefund` 2.5 · `ExtraAATime` 0.25 · `PseudoCastTime` 0.125 · `BonusADRatio` 0.6 · `NonCritBackstabMod` 0.6

### W · Jack In The Box
Shaco creates a hidden animated Jack-in-the-Box. When triggered, it will fear and attack nearby enemies.

**Infobulle** : Shaco creates a trap that stealths itself after {{ armtime }} seconds and lasts for {{ trapduration }} seconds. It activates when an enemy comes near or when revealed, Fearing nearby enemy Champions for {{ fearduration }} seconds, or {{ minionfearduration }} seconds for minions and jungle monsters.

Once activated, the trap fires at all nearby enemies for 5 seconds, dealing {{ aoedamage }} magic damage, or {{ stdamage }} damage if focused on a single target.

Jack in the Box's attacks deal an additional {{ monsterbonusdamage }} damage to monsters.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 70 / 65 / 60 / 55 / 50
- **Portée** : 500
- `AoEDamage` = 10 / 15 / 20 / 25 / 30 + 12% AP
- `STDamage` = 25 / 40 / 55 / 70 / 85 + 18% AP
- `TrapDuration` = 40 + 10% AP
- Valeurs : `AoEBaseDamage` 10 / 15 / 20 / 25 / 30 · `STBaseDamage` 25 / 40 / 55 / 70 / 85 · `MinionFearDuration` 2 · `MonsterBonusDamage` 20 / 35 / 50 / 65 / 80 · `MaxTraps` 25000 · `FearDuration` 0.5 / 0.75 / 1 / 1.25 / 1.5 · `WAoEAPRatio` 0.12 · `WSingleTargetAPRatio` 0.18 · `BoxDuration` 40 · `ArmTime` 2

### E · Two-Shiv Poison
Shaco's Shivs passively poison targets on hit, slowing their Move Speed. He can throw his Shivs to deal damage and poison the target. The thrown Shiv deals bonus damage if the target is below 30% health.

**Infobulle** : Passive: While this Ability is off Cooldown, Shaco's Attacks Slow the target by {{ slowamount*-100 }}% for {{ slowdurationpassive }} seconds.

Active: Shaco throws a shiv, dealing {{ totaldamage }} magic damage and Slowing by {{ slowamount*-100 }}% for {{ slowdurationactive }} seconds. If the target has less than {{ executehealththreshold*100 }}% Health, the shiv deals {{ totalexecutedamage }} damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 75
- **Portée** : 625
- `TotalDamage` = 70 / 95 / 120 / 145 / 170 + 80% bonus AD + 60% AP
- Valeurs : `BaseDamage` 70 / 95 / 120 / 145 / 170 · `ExecuteDamagePercent` 1.5 · `ExecuteHealthThreshold` 0.3 · `SlowAmount` -0.2 / -0.225 / -0.25 / -0.275 / -0.3 · `SlowDurationPassive` 2 · `SlowDurationActive` 3 · `APRatio` 0.6 · `BonusADRatio` 0.8

### R · Hallucinate
Shaco creates an illusion of himself near him, which can attack nearby enemies (Deals reduced damage to turrets).  Upon death, it explodes, spawning three mini Jack in the Boxes and dealing damage to nearby enemies.

**Infobulle** : Shaco briefly disappears, then reappears with a clone that lasts {{ clonelifetime }} seconds and detonates when it dies, dealing {{ explosiontotaldamage }} magic damage and spawning three mini Jack in the Boxes that trigger immediately. The clone deals {{ cloneaadamagepercent*100 }}% of Shaco's damage and receives {{ cloneincomingdamagepercent*100 }}% increased damage.

Mini Jack in the Boxes deal {{ aoedamage }} magic damage, or {{ stdamage }} magic damage if firing at only one enemy, and Fear for {{ boxfearduration }} second.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 200
- `STDamage` = 25 / 50 / 75 + 15% AP
- `AoEDamage` = 10 / 20 / 30 + 10% AP
- `ExplosionTotalDamage` = 150 / 225 / 300 + 70% AP
- Valeurs : `TeleportRange` 150 · `STBaseDamage` 25 / 50 / 75 · `AoEBaseDamage` 10 / 20 / 30 · `CloneAADamagePercent` 0.6 · `CloneIncomingDamagePercent` 0.5 · `BoxFearDuration` 1 · `ExplosionBaseDamage` 150 / 225 / 300 · `BoxArmTime` 2 · `BoxLifetime` 6 · `CloneLifetime` 18

## Builds observés (haut niveau)
Source : 165 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 94 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 29 | 31% | 59% |
| 1er objet : [[Umbral Glaive]] | 21 | 22% | 76% |
| 1er objet : [[Youmuu's Ghostblade]] | 16 | 17% | 38% |
| Core : [[Blackfire Torch]] → [[Imperial Mandate]] → [[Liandry's Torment]] | 7 | 7% | 57% |
| Core : [[Umbral Glaive]] → [[Lord Dominik's Regards]] → [[Voltaic Cyclosword]] | 5 | 5% | 60% |
| Core : [[Liandry's Torment]] → [[Cryptbloom]] → [[Imperial Mandate]] | 4 | 4% | 25% |
| Bottes : [[Ionian Boots of Lucidity]] | 41 | 44% | 61% |
| Bottes : [[Berserker's Greaves]] | 22 | 23% | 36% |
| Bottes : [[Boots of Swiftness]] | 8 | 8% | 50% |
| Départ : [[Gustwalker Hatchling]] | 21 | 22% | 62% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 16 | 17% | 56% |
| Sorts : Smite + Ignite | 91 | 97% | 54% |
| Sorts : Flash + Smite | 3 | 3% | 33% |
| Compétences : W>E>Q (WQEWWRWEWEREEQQR) | 50 | 53% | 60% |
| Compétences : E>Q>W (WQEWWREEEERQQQQR) | 27 | 29% | 37% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Jack Of All Trades]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Ability Haste, Adaptive Force, Health Scaling | 10 | 11% | 60% |
| Runes : [[Arcane Comet]] · [[Axiom Arcanist]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Ability Haste, Adaptive Force, Health Scaling | 8 | 8% | 38% |

**Objets les plus achetés** : [[Imperial Mandate]] 34% (62% V) · [[Blackfire Torch]] 32% (60% V) · [[Voltaic Cyclosword]] 29% (56% V) · [[Liandry's Torment]] 27% (60% V) · [[Umbral Glaive]] 23% (73% V) · [[The Collector]] 21% (30% V) · [[Lord Dominik's Regards]] 20% (42% V) · [[Youmuu's Ghostblade]] 20% (42% V) · [[Serpent's Fang]] 17% (56% V) · [[Infinity Edge]] 11% (30% V) · [[Profane Hydra]] 11% (60% V) · [[Shadowflame]] 7% (86% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Youmuu's Ghostblade]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 50% V, ×2.1 plus souvent, **acheté en 1er**
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 11 parties, 27% V, ×2.0 plus souvent
- [[The Collector]] si ≥ 3 AP ennemis : vs magic damage, 11 parties, 46% V, ×1.5 plus souvent

**Face à (même poste)** : [[Lee Sin]] 40% (10) · [[Graves]] 38% (8) · [[Nunu & Willump]] 20% (5) · [[Hecarim]] 60% (5) · [[Bel'Veth]] 50% (4) · [[Nidalee]] 50% (4) · [[Taliyah]] 50% (4) · [[Cho'Gath]] 67% (3) · [[Zyra]] 33% (3) · [[Jayce]] 67% (3)

### Support : 71 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Youmuu's Ghostblade]] | 50 | 70% | 50% |
| 1er objet : [[Blackfire Torch]] | 11 | 16% | 36% |
| 1er objet : [[Umbral Glaive]] | 5 | 7% | 40% |
| Core : [[Youmuu's Ghostblade]] → [[Infinity Edge]] → [[The Collector]] | 28 | 39% | 46% |
| Core : [[Youmuu's Ghostblade]] → [[The Collector]] → [[Serpent's Fang]] | 4 | 6% | 75% |
| Core : [[Umbral Glaive]] → [[Bastionbreaker]] → [[Profane Hydra]] | 2 | 3% | 50% |
| Bottes : [[Berserker's Greaves]] | 50 | 70% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 11 | 16% | 55% |
| Bottes : [[Sorcerer's Shoes]] | 2 | 3% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 49 | 69% | 49% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 5 | 7% | 40% |
| Sorts : Exhaust + Ignite | 60 | 84% | 48% |
| Sorts : Flash + Ignite | 9 | 13% | 56% |
| Compétences : E>Q>W (QEWEEREQEQRQQ) | 54 | 76% | 48% |
| Compétences : W>E>Q (WQEWWRWEWEREE) | 14 | 20% | 50% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Legend Haste]] · [[Coup de Grace]] · Adaptive Force, Adaptive Force, Health | 50 | 70% | 50% |
| Runes : [[First Strike]] · [[Magical Footwear]] · [[Triple Tonic]] · [[Jack Of All Trades]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health | 3 | 4% | 67% |

**Objets les plus achetés** : [[The Collector]] 73% (50% V) · [[Youmuu's Ghostblade]] 72% (51% V) · [[Infinity Edge]] 42% (50% V) · [[Blackfire Torch]] 17% (42% V) · [[Imperial Mandate]] 13% (67% V) · [[Lord Dominik's Regards]] 11% (50% V) · [[Liandry's Torment]] 7% (40% V) · [[Umbral Glaive]] 7% (40% V) · [[Bastionbreaker]] 6% (50% V) · [[Serpent's Fang]] 6% (75% V) · [[Profane Hydra]] 3% (50% V) · [[Voltaic Cyclosword]] 3% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Infinity Edge]] si ≥ 2 healers ennemis : Anti-heal, 11 parties, 55% V, ×1.6 plus souvent

**Face à (même poste)** : [[Nautilus]] 57% (7) · [[Thresh]] 50% (6) · [[Nami]] 17% (6) · [[Yuumi]] 50% (4) · [[Alistar]] 25% (4) · [[Leona]] 75% (4) · [[Bard]] 33% (3) · [[Vel'Koz]] 33% (3) · [[Seraphine]] 67% (3)

## Conseils
**Avec :**
- Using Deceive over terrain can help you make a clean escape.
- Try getting items with on-hit effects. These will also benefit your Hallucination clone.
- Backstab's damage can be increased with increased Critical Damage effects like Infinity Edge.

**Contre :**
- If Shaco is doing well early-game, it is worth the investment to place Stealth Wards near his Jungle camps.
- If Shaco uses Deceive to enter a fight he won't be able to quickly use it again to get away. Work with your team to quickly focus him down.
