---
type: champion
id: Qiyana
key: 246
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 0
defense: 2
magic: 4
difficulty: 8
---
# Qiyana, Empress of the Elements

Classes : [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4161 apparitions : **8% de dégâts magiques**, soins 245/min, contrôle 0.7 s/min, encaisse 1430/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 115 |
| Régén PV | 8 | 0.9 |
| Mana | 375 | 60 |
| Régén ressource | 8 | 0.7 |
| Armure | 31 | 4.5 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.688 | 2.1% |
| Portée | 150 | |
| Vitesse | 335 | |

## Passif · Royal Privilege
Qiyana's first basic attack or ability against each enemy deals bonus damage.

- **Portée** : 0
- `FinalDamage` = ByCharLevelBreakpoints + 25% bonus AD + 30% AP
- `ICD` = 14→14 (niv. 1→18)
- `{222614ec}` = ByCharLevelBreakpoints
- Valeurs : `BurnDuration` 4 · `SlowDuration` 1.5 · `StunDuration` 0.5 · `HasteDuration` 1.5 · `StoneExecuteBase` 0.06 · `HealDuration` 4 · `HealRadius` 360 · `DoubleHitBuffDuration` 6 · `BonusADRatio` 0.25 · `APRatio` 0.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Elemental Wrath / Edge of Ixtal
Qiyana swings her weapon, dealing damage with a bonus effect based on her element.

**Infobulle** : If Qiyana does not have an Enchantment, she slashes, dealing {{ vanilladamage }} physical damage to enemies in a small area. If she does, this Ability gains extra range and an additional effect based on the type of Enchantment:Ice Enchantment: Briefly Roots, then Slows by {{ slowpotency*-100 }}% for {{ slowduration }} second.Rock Enchantment: Deals an additional {{ tremordamage }} physical damage to units below {{ critthreshold*100 }}% Health.Wild Enchantment: Leaves a trail that turns Qiyana Invisible and grants {{ haste*100 }}% Move Speed.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 35
- **Portée** : 525
- `EnchantedDamage` = 70 / 100 / 130 / 160 / 190 + 90% bonus AD
- `VanillaDamage` = 70 / 100 / 130 / 160 / 190 + 90% bonus AD
- `{7dc40c72}` = 0.06 + 0.06% bonus AD
- `FalloffDamage` = 0.75
- Valeurs : `VanillaBase` 70 / 100 / 130 / 160 / 190 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `StealthDuration` 3 · `TremorBonus` 0.4 · `Haste` 0.2 · `RockExplosionDelay` 0.4 · `RootDuration` 0.5 · `SlowDuration` 1 · `SlowPotency` -0.2 · `CritThreshold` 0.5 · `FalloffMod` 0.75 · `JungleDamageAmp` 1.6

### W · Terrashape
Qiyana dashes to a location and enchants her weapon with an element. Her attacks and abilities deal bonus damage while her weapon is enchanted.

**Infobulle** : Passive: While Qiyana's weapon is Enchanted, she gains {{ attackspeed*100 }}% Attack Speed and her Attacks deal an additional {{ onhitdamage }} magic damage. She also gains {{ passivems*100 }}% Move Speed while out of combat near the corresponding terrain type.

Active: Qiyana dashes towards a nearby brush, terrain, or river and Enchants her weapon with that particular terrain type. This refreshes Elemental Wrath / Edge of Ixtal's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 25 / 30 / 35 / 40 / 45
- **Portée** : 1100
- `CleaveDamage` = 8 / 16 / 24 / 32 / 40 + 100% bonus AD
- `OnHitDamage` = 8 / 16 / 24 / 32 / 40 + 45% AP + 20% bonus AD
- Valeurs : `BaseDamage` 8 / 16 / 24 / 32 / 40 · `StealthDuration` 3 · `SlowDuration` 1.5 · `Range` 425 · `AttackSpeed` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `TremorBonus` 0.35 · `PassiveMS` 0.03 / 0.05 / 0.07 / 0.09 / 0.11 · `TravelDistance` 300 · `DashSpeed` 440 · `OnHitAPRatio` 0.45 · `OnHitADRatio` 0.2

### E · Audacity
Qiyana dashes to an enemy, damaging them.

**Infobulle** : Qiyana dashes through an enemy and deals {{ damage }} physical damage to them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 650
- `Damage` = 50 / 90 / 130 / 170 / 210 + 50% bonus AD
- Valeurs : `BaseDamage` 50 / 90 / 130 / 170 / 210 · `DashSpeed` 600 · `DashSpeedMax` 1200 · `ADRatio` 0.5

### R · Supreme Display of Talent
Qiyana sends out a shockwave that detonates whatever elements she hits with it, stunning and damaging nearby enemies.

**Infobulle** : Qiyana launches a shockwave that Knocks Back enemies and detonates when it hits terrain. The explosion follows the entire edge of the terrain, Stunning for between 0.5 and {{ stunduration }} seconds and dealing {{ damage }} plus {{ missinghealthdamagerock }} max Health physical damage. Stun duration scales down with distance the shockwave has travelled.

Any river or brush the shockwave passes through also explode after a delay for the same damage and Stun.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Coût** : 100
- **Portée** : 950
- `Damage` = 100 / 200 / 300 + 125% bonus AD
- `MissingHealthDamageRock` = 0.1
- `MonsterCap` = 500 / 750 / 1000 + 125% bonus AD
- Valeurs : `BaseDamage` 100 / 200 / 300 · `Slow` 0.4 / 0.5 / 0.6 · `BonusDamageBase` 50 / 100 / 150 · `SlowDuration` 2 · `RecastWindow` 10 · `StunDuration` 1 · `MonsterCapBase` 500 / 750 / 1000 · `PercentHPDamageBaseRock` 0.1 · `RootDuration` 1.5 · `StunDurationMin` 0.5

## Builds observés (haut niveau)
Source : 2847 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Qiyana Jungle]] : 1928 parties · 46% de victoires · 1er objet [[Voltaic Cyclosword]]
- [[Qiyana Mid]] : 774 parties · 48% de victoires · 1er objet [[Profane Hydra]]
- [[Qiyana Top]] : 87 parties · 55% de victoires · 1er objet [[Profane Hydra]]
- [[Qiyana Support]] : 39 parties · 51% de victoires · 1er objet [[Umbral Glaive]]
- [[Qiyana ADC]] : 19 parties · 37% de victoires · 1er objet [[Hubris]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
