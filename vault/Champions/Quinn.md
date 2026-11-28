---
type: champion
id: Quinn
key: 133
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 4
magic: 2
difficulty: 5
---
# Quinn, Demacia's Wings

Classes : [[Classe Marksman]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1642 apparitions : **1% de dégâts magiques**, soins 223/min, contrôle 1.0 s/min, encaisse 1359/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 565 | 107 |
| Régén PV | 5.5 | 0.55 |
| Mana | 269 | 35 |
| Régén ressource | 7 | 0.4 |
| Armure | 28 | 4.7 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.668 | 3.1% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Harrier
Valor, Quinn's Demacian eagle, periodically marks enemies with Harrier. Quinn's first basic attack against Harrier targets will deal bonus physical damage.

- `BonusDamage` = 15→120 (niv. 1→18) + 40% bonus AD
- `BonusMonsterDmg` = 75
- Valeurs : `RevealDuration` 4 · `ModesPassiveDamageMultiplier` 1 · `ADRatio` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Blinding Assault
Quinn calls Valor to mark an enemy and hinder its vision before damaging all enemies in the immediate area.

**Infobulle** : Quinn orders Valor to dive, making the first enemy hit with Harrier, reducing their vision radius for {{ visionreductionduration }} seconds and dealing {{ totaldamage }} physical damage to all surrounding enemies.

If the first enemy struck is not a champion, it is Disarmed for {{ visionreductionduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1025
- `TotalDamage` = 65 / 100 / 135 / 170 / 205 + 80% / 85% / 90% / 95% / 100% bonus AD + 50% AP
- Valeurs : `BaseDamage` 65 / 100 / 135 / 170 / 205 · `ADRatio` 0.8 / 0.85 / 0.9 / 0.95 / 1 · `APRatio` 0.5 · `VisionReductionRadius` -1000 · `VisionReductionDuration` 1.75 · `BonusMonsterDmgMult` 1

### W · Heightened Senses
Passively grants Quinn Attack Speed and Move Speed after she attacks a Harrier target. Activate to have Valor reveal a large area nearby.

**Infobulle** : Passive: Attacking a Harrier target grants Quinn {{ attackspeedbonus*100 }}% Attack Speed and {{ movespeedamount*100 }}% Move Speed for {{ buffduration }} seconds.

Active: Valor reveals a large area nearby for {{ visionduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 50 / 45 / 40 / 35 / 30 s
- **Portée** : 2100
- Valeurs : `AttackSpeedBonus` 0.28 / 0.41 / 0.54 / 0.67 / 0.8 · `CherryBonusHaste` 100 · `BuffDuration` 2 · `MovespeedAmount` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `VisionRadius` 2100 · `VisionDuration` 2

### E · Vault
Quinn dashes to an enemy, dealing physical damage and slowing the target's Move Speed. Upon reaching the target, she leaps off the target, briefly interrupting it, and lands near her maximum Attack Range away from the target.

**Infobulle** : Quinn dashes to an enemy, dealing {{ totaldamage }} physical damage and marking them with Harrier. Quinn then leaps backwards from the target, slightly Knocking them Back and Slowing them by {{ slowamount*100 }}%, decaying over {{ slowdecaytime }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 50
- **Portée** : 675
- `TotalDamage` = 40 / 65 / 90 / 115 / 140 + 20% bonus AD
- Valeurs : `SlowAmount` 0.5 · `BaseDamage` 40 / 65 / 90 / 115 / 140 · `SlowDecayTime` 1.5

### R · Behind Enemy Lines
Quinn and Valor team up to fly around at great speed.  Ending the ability casts Skystrike, which deals damage to nearby enemies and marks champions with Harrier.

**Infobulle** : Quinn calls to Valor, pairing up after channeling for 2 seconds gaining {{ movementspeedmod*100 }}% Move Speed and allowing her to Recast this Ability. Attacking or using Blinding Assault or Vault automatically Recasts this Ability.

Recast: Quinn and Valor perform an aerial maneuver, dealing {{ damage }} physical damage, marking champions with Harrier, and ending this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Coût** : 50 / 25 / 0
- **Portée** : 700
- `Damage` = 60 / 90 / 120 + 35% bonus AD
- Valeurs : `MovementSpeedMod` 0.7 / 1 / 1.3 · `SlowDuration` 3 · `HarrierCooldown` 7 · `RHarrierMarkDuration` 4.5 · `ADRatio` 0.35 · `BaseDamage` 60 / 90 / 120

## Builds observés (haut niveau)
Source : 1175 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Quinn Jungle]] : 580 parties · 48% de victoires · 1er objet [[Profane Hydra]]
- [[Quinn Top]] : 388 parties · 47% de victoires · 1er objet [[Profane Hydra]]
- [[Quinn Mid]] : 147 parties · 52% de victoires · 1er objet [[Profane Hydra]]
- [[Quinn Support]] : 33 parties · 58% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Quinn ADC]] : 27 parties · 37% de victoires · 1er objet [[The Collector]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Attacking a 
- Vulnerable
-  target marked by Valor will put Harrier on cooldown. Quickly consuming Harrier marks will allow you to generate them faster.
- Vault is powerful but must be used with caution, as enemies can attack Quinn when she strikes them. Vault can sometimes be used to cross terrain if your back is to a wall.
- Use Behind Enemy Lines for traveling very long distances quickly, for farming minions around the map, or for chasing wounded targets.

**Contre :**
- After being marked, move away from Quinn so she can't take advantage of it.
- Keep tabs on Quinn's position. Behind Enemy Lines can enable Valor to cross the map very quickly and attack you by surprise.
- When Quinn is using Behind Enemy Lines, damaging her removes her Move Speed bonus temporarily.
