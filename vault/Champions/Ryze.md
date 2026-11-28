---
type: champion
id: Ryze
key: 13
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 7
---
# Ryze, the Rune Mage

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1386 apparitions : **96% de dégâts magiques**, soins 195/min, contrôle 0.8 s/min, encaisse 1693/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 124 |
| Régén PV | 8 | 0.8 |
| Mana | 300 | 70 |
| Régén ressource | 8 | 1 |
| Armure | 22 | 4.7 |
| RM | 32 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 2.11% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Arcane Mastery
Ryze's spells deal extra damage based on his Bonus Mana, and he gains a percentage increase to his maximum Mana based on his Ability Power.

- **Cooldown** : 0 s
- **Portée** : 625
- `{92bc0080}` = 5% AP
- `PassiveManaCalcTooltip` = 1000% AP
- Valeurs : `PercentManaIncrease` 10 · `APAmount` 100

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Overload
Passively, Ryze's other basic abilities reset the cooldown of Overload and charge a rune. When Ryze casts Overload with 2 runes charged, he gains a brief burst of Move Speed.

On cast, Ryze throws a charge of pure energy in a line, dealing damage to the first enemy struck. If the target has Flux on it, Overload deals extra damage and bounces to nearby enemies with Flux.

**Infobulle** : Passive: Rune Prison and Spell Flux refresh this Ability's Cooldown and charge a rune for {{ runeduration }} seconds (max {{ maximumrunes }} runes).

Active: Ryze unleashes a blast, dealing {{ qdamagecalc }} magic damage to the first enemy hit. If the target has Flux on it, it is consumed, causing this Ability to deal {{ spell.ryzer:overloaddamagebonus }}% increased damage and bounces to nearby enemies with Flux.

Ryze also discharges all runes, granting Ryze {{ movementspeedamount }}% Move Speed for {{ movementspeedduration }} seconds if {{ maximumrunes }} runes were charged.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 s
- **Coût** : 40 / 38 / 36 / 34 / 32
- **Portée** : 1000
- `QDamageCalc` = 75 / 95 / 115 / 135 / 155 + 55% AP + AbilityResourceByCoefficient
- Valeurs : `BaseDamage` 75 / 95 / 115 / 135 / 155 · `DamageAmp` 40 / 50 / 60 / 70 / 80 · `MovementSpeedAmount` 30 / 35 / 40 / 45 / 50 · `MovementSpeedDuration` 2 · `MaximumRunes` 2 · `RuneDuration` 4

### W · Rune Prison
Ryze traps a target in a cage of runes, damaging them and slowing their movement. If the target has Flux on it, they are instead rooted.

**Infobulle** : Ryze deals {{ wdamagecalc }} magic damage and Slows by {{ slowamount*100 }}% for {{ ccduration }} seconds. If the target has Flux, it is consumed and this Ability Roots instead of Slowing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 615
- `WDamageCalc` = 60 / 90 / 120 / 150 / 180 + 70% AP + AbilityResourceByCoefficient
- Valeurs : `SlowAmount` 0.5 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `CCDuration` 1.5

### E · Spell Flux
Ryze releases an orb of pure magical power that damages an enemy and debuffs all nearby enemies. Ryze's spells have additional effects against the debuffed enemy.

**Infobulle** : Ryze fires an orb, dealing {{ edamagecalc }} magic damage and applies Flux for {{ debuffduration }} seconds to the target and nearby enemies. Enemies already afflicted with Flux will cause it to spread further.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 / 3.25 / 3 / 2.75 / 2.5 s
- **Coût** : 40 / 50 / 60 / 70 / 80
- **Portée** : 615
- `EDamageCalc` = 60 / 90 / 120 / 150 / 180 + 50% AP + AbilityResourceByCoefficient
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `DebuffDuration` 4 · `BounceRadius` 350 · `DamageAmp` 10 / 20 / 30 / 40 / 50 · `BounceRadiusLargeUnit` 400 · `BounceRadiusQSmallUnit` 350 · `BounceRadiusQLargeUnit` 500

### R · Realm Warp
Passively, Overload deals even more damage against targets with Flux.

On cast, Ryze creates a portal to a nearby location. After a few seconds, allies standing near the portal are teleported to the target location.

**Infobulle** : Passive: Overload damage bonus against targets with Flux increased to {{ overloaddamagebonus }}%.

Active: Ryze opens a portal to another location. After {{ chargetimetooltip }} seconds, all allies near the portal are teleported to that location.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 160 / 140 s
- **Coût** : 100
- **Portée** : 3000
- Valeurs : `ChargeTime` 2.1 · `TeleportTime` 0.65 · `AllyIndicatorBuffDuration` 0.75 · `ChargeTimeTooltip` 2 · `OverloadDamageBonus` 40 / 70 / 100 · `OverloadHealPercent` 20 / 25 / 30 · `HealPercentMinionMod` 0.33 · `MinimumCastRange` 1000

## Builds observés (haut niveau)
Source : 1063 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Ryze Mid]] : 847 parties · 46% de victoires · 1er objet [[Rod of Ages]]
- [[Ryze Top]] : 206 parties · 50% de victoires · 1er objet [[Rod of Ages]]
- [[Ryze ADC]] : 10 parties · 50% de victoires · 1er objet [[Rod of Ages]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Use Overload's passive to optimize for maximum damage or maximum speed.
- Spell Flux's short cooldown allows it to be used to spread Flux to many enemies.
- Ryze can move and cast other spells while Realm Warp is charging without cancelling the portal.

**Contre :**
- Ryze is especially dangerous to opponents that are marked with Flux.
- Use Realm Warp's windup time to figure out how to deal with what may be coming out of the portal.
- Crowd controlling Ryze during Realm Warp's windup will cancel the portal.
