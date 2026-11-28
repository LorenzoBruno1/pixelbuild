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

Classes : [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2985 apparitions : **58% de dégâts magiques**, soins 234/min, contrôle 0.9 s/min, encaisse 1212/min.
Profils : [[Profil Assassin]]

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
Source : 1980 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Shaco Jungle]] : 1526 parties · 49% de victoires · 1er objet [[Blackfire Torch]]
- [[Shaco Support]] : 412 parties · 48% de victoires · 1er objet [[Blackfire Torch]]
- [[Shaco Top]] : 42 parties · 43% de victoires · 1er objet [[Blackfire Torch]]

## Conseils
**Avec :**
- Using Deceive over terrain can help you make a clean escape.
- Try getting items with on-hit effects. These will also benefit your Hallucination clone.
- Backstab's damage can be increased with increased Critical Damage effects like Infinity Edge.

**Contre :**
- If Shaco is doing well early-game, it is worth the investment to place Stealth Wards near his Jungle camps.
- If Shaco uses Deceive to enter a fight he won't be able to quickly use it again to get away. Work with your team to quickly focus him down.
