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

Classes : [[Mage]] · [[Marksman]]

## Profil mesuré en partie
Mesuré sur 181 apparitions : **97% de dégâts magiques**, soins 99/min, contrôle 0.4 s/min, encaisse 1204/min.
Tags : #AP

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
Source : 127 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 109 parties · 41% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Nashor's Tooth]] | 93 | 85% | 40% |
| 1er objet : [[Dusk and Dawn]] | 9 | 8% | 44% |
| 1er objet : [[Stormsurge]] | 3 | 3% | 33% |
| Core : [[Nashor's Tooth]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 8 | 7% | 50% |
| Core : [[Nashor's Tooth]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 6 | 6% | 67% |
| Core : [[Nashor's Tooth]] → [[Void Staff]] → [[Shadowflame]] | 4 | 4% | 25% |
| Bottes : [[Sorcerer's Shoes]] | 93 | 85% | 41% |
| Bottes : [[Mercury's Treads]] | 9 | 8% | 56% |
| Bottes : [[Plated Steelcaps]] | 2 | 2% | 0% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 62 | 57% | 45% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 45 | 41% | 36% |
| Sorts : Flash + Teleport | 92 | 84% | 40% |
| Sorts : Flash + Ignite | 9 | 8% | 44% |
| Compétences : W>Q>E (WQWEWRWQWQRQQEER) | 107 | 98% | 40% |
| Compétences : W>E>Q (WEWQWRWEWQRQEEER) | 1 | 1% | 100% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 7% | 38% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 8 | 7% | 38% |

**Objets les plus achetés** : [[Nashor's Tooth]] 88% (41% V) · [[Shadowflame]] 36% (44% V) · [[Rabadon's Deathcap]] 28% (57% V) · [[Zhonya's Hourglass]] 24% (46% V) · [[Dusk and Dawn]] 18% (60% V) · [[Void Staff]] 16% (24% V) · [[Liandry's Torment]] 10% (18% V) · [[Hextech Rocketbelt]] 7% (38% V) · [[Riftmaker]] 5% (40% V) · [[Rylai's Crystal Scepter]] 3% (33% V) · [[Stormsurge]] 3% (33% V) · [[Banshee's Veil]] 3% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Liandry's Torment]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 11% V, ×6.4 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 56% V, ×2.0 plus souvent

**Face à (même poste)** : [[Yasuo]] 57% (7) · [[Viktor]] 29% (7) · [[Akali]] 71% (7) · [[Yone]] 33% (6) · [[Ekko]] 60% (5) · [[Galio]] 50% (4) · [[Zed]] 0% (4) · [[Orianna]] 50% (4) · [[Cassiopeia]] 25% (4) · [[Anivia]] 75% (4)

### Top : 18 parties · 61% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Nashor's Tooth]] | 16 | 89% | 56% |
| 1er objet : [[Dusk and Dawn]] | 2 | 11% | 100% |
| Core : [[Nashor's Tooth]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 1 | 6% | 0% |
| Core : [[Nashor's Tooth]] → [[Dusk and Dawn]] → [[Rabadon's Deathcap]] | 1 | 6% | 0% |
| Core : [[Nashor's Tooth]] → [[Banshee's Veil]] → [[Bloodletter's Curse]] | 1 | 6% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 56% | 60% |
| Bottes : [[Berserker's Greaves]] | 3 | 17% | 0% |
| Bottes : [[Plated Steelcaps]] | 1 | 6% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 10 | 56% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 8 | 44% | 75% |
| Sorts : Flash + Teleport | 8 | 44% | 50% |
| Sorts : Exhaust + Flash | 6 | 33% | 67% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEEREE) | 18 | 100% | 61% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 11% | 50% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Cut Down]] / [[Manaflow Band]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 2 | 11% | 100% |

**Objets les plus achetés** : [[Nashor's Tooth]] 94% (59% V) · [[Shadowflame]] 39% (43% V) · [[Rabadon's Deathcap]] 28% (20% V) · [[Dusk and Dawn]] 22% (75% V) · [[Zhonya's Hourglass]] 22% (25% V) · [[Banshee's Veil]] 17% (67% V) · [[Void Staff]] 17% (100% V) · [[Liandry's Torment]] 11% (50% V) · [[Rylai's Crystal Scepter]] 11% (0% V) · [[Randuin's Omen]] 6% (100% V) · [[Bloodletter's Curse]] 6% (100% V) · [[Riftmaker]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Sorcerer's Shoes]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 67% V
- [[Sorcerer's Shoes]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 75% V

**Face à (même poste)** : [[Yone]] 67% (3) · [[Irelia]] 67% (3)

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
