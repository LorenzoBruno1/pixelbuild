---
type: champion
id: Azir
key: 268
patch: "16.23.1"
classes: [Mage, Marksman]
profile: [AP]
resource: Mana
attack: 6
defense: 3
magic: 8
difficulty: 9
---
# Azir, the Emperor of the Sands

Classes : [[Classe Mage]] · [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1543 apparitions : **97% de dégâts magiques**, soins 93/min, contrôle 0.4 s/min, encaisse 1294/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 575 | 108 |
| Régén PV | 7 | 0.75 |
| Mana | 320 | 50 |
| Régén ressource | 8 | 0.8 |
| Armure | 25 | 5 |
| RM | 30 | 1.3 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.625 | 5% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Shurima's Legacy
Azir can summon the Disc of the Sun from the ruins of allied or enemy turrets.

- **Cooldown** : 90 s
- **Portée** : 700
- `TowerDamage` = ByCharLevelBreakpoints + 40% AP
- `BonusResists` = ByCharLevelBreakpoints
- Valeurs : `TowerDisintegrationTime` 45 · `SoldierStabRange` 350 · `SoldierDeactivationRange` 660 · `APRatio` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Conquering Sands
Azir sends all Sand Soldiers towards a location. Sand Soldiers deal magic damage to enemies they pass through and apply a slow for 1 second.

**Infobulle** : Azir orders all Sand Soldiers to an area, dealing {{ totaldamage }} magic damage to enemies they pass through and Slowing them by {{ slowamount*-100 }}% for 1 second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 12 / 10 / 8 / 6 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 740
- `TotalDamage` = 75 / 95 / 115 / 135 / 155 + 35% / 40% / 45% / 50% / 55% AP
- Valeurs : `BaseDamage` 75 / 95 / 115 / 135 / 155 · `SlowAmount` -0.25 · `SpearLength` 325 · `APRatio` 0.35 / 0.4 / 0.45 / 0.5 / 0.55 · `SoldierDashSpeed` 1600 · `SoldierFormationClumpDistance` 200

### W · Arise!
Azir summons a Sand Soldier to attack nearby targets for him, replacing his basic attack against targets within the soldier's range. Their attacks deal magic damage to enemies in a line.

**Infobulle** : Azir summons a Sand Soldier for {{ soldierduration }} seconds. When Azir Attacks an enemy near a Sand Soldier, he instead orders the soldiers to stab, dealing {{ totaldamage }} magic damage in their direction.

This Ability has {{ maxammo }} charges.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1.5 s
- **Coût** : 40 / 35 / 30 / 25 / 20
- **Portée** : 525
- `SecondaryTargetDamageMod` = ByCharLevelBreakpoints
- `TotalDamage` = 50 / 65 / 80 / 95 / 110 + ByCharLevelBreakpoints + 35% / 42.5% / 50% / 57.5% / 65% AP
- Valeurs : `APRatio` 0.35 / 0.425 / 0.5 / 0.575 / 0.65 · `BaseDamage` 50 / 65 / 80 / 95 / 110 · `OnHitMultiplier` 0.67 · `SoldierDuration` 10 · `SubsequentDamageMod` 25 · `InputBufferProtection` 0.5

### E · Shifting Sands
Azir shields himself briefly and dashes to one of his Sand Soldiers, damaging enemies. If he hits an enemy champion, he instantly readies a new Sand Soldier for deployment and halts his dash.

**Infobulle** : Azir grants himself {{ totalshield }} Shield for {{ shieldduration }} seconds and dashes to one of his Sand Soldiers, dealing {{ totaldamage }} magic damage to enemies he passes through.

If Azir hits an enemy champion, he stops and gains a Sand Soldier charge.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20.5 / 19 / 17.5 / 16 s
- **Coût** : 60
- **Portée** : 1100
- `TotalShield` = 70 / 110 / 150 / 190 / 230 + 60% AP
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 60% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `DamageRatio` 0.6 · `BaseShield` 70 / 110 / 150 / 190 / 230 · `ShieldAPRatio` 0.6 · `DashSpeed` 1700 · `ShieldDuration` 1.5 · `CastRange` 1100

### R · Emperor's Divide
Azir summons a wall of soldiers which charge forward, knocking back and damaging enemies.

**Infobulle** : Azir summons a wall of armored soldiers that charges forward, Knocking Back enemies and dealing {{ totaldamage }} magic damage. The soldiers remain, blocking enemy paths for {{ wallduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 250
- `TotalDamage` = 200 / 400 / 600 + 75% AP
- Valeurs : `BaseDamage` 200 / 400 / 600 · `WallDuration` 5 · `NumberOfSoldiers` 6 / 7 / 8

## Builds observés (haut niveau)
Source : 1175 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Azir Mid]] : 1046 parties · 45% de victoires · 1er objet [[Nashor's Tooth]]
- [[Azir Top]] : 105 parties · 62% de victoires · 1er objet [[Nashor's Tooth]]
- [[Azir ADC]] : 24 parties · 67% de victoires · 1er objet [[Nashor's Tooth]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Be careful about putting down both of the soldiers stored by Arise! Unless you're going all-in, always have a soldier in your back pocket if you need to escape over a wall or if you misposition your other soldier and need damage now.
- In the lane, try to position your soldiers between the enemy's minions and the enemy champion. This way you can use them both to last hit and to project threat onto your lane opponent.
- Think of Emperor's Divide as a defensive ability first and foremost. Use it when the enemy engages on you or your allies. Remember that your team can walk through the soldiers summoned by Emperor's Divide and use this to your advantage when enemy melee champions engage on you.
- Be a bird!

**Contre :**
- Azir relies on his soldiers to deal damage and can only move them so often. Try to capitalize on windows of time when his soldiers are stationary.
- Azir has immense damage over a prolonged amount of time but lacks the upfront burst of other mages. Try to burst him out before he can turn a confrontation around.
- Try to think of Sand Soldiers as fire. Don't stand in the fire.
