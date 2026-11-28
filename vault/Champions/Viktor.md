---
type: champion
id: Viktor
key: 112
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 4
magic: 10
difficulty: 9
---
# Viktor, the Herald of the Arcane

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4213 apparitions : **97% de dégâts magiques**, soins 77/min, contrôle 0.9 s/min, encaisse 1307/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 105 |
| Régén PV | 8 | 0.65 |
| Mana | 405 | 45 |
| Régén ressource | 8 | 0.8 |
| Armure | 23 | 4.4 |
| RM | 30 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.658 | 2.11% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Glorious Evolution
Viktor gains Hex Fragments whenever he kills an enemy. With every 100 Hex Fragments he obtains, Viktor permanently augments an active ability. After upgrading all of his basic abilities, he can gather 100 Hex Fragments to augment his ultimate ability.

- **Portée** : 0
- Valeurs : `MinionStacks` 1 · `CannonStacks` 10 · `ChampionStacks` 20 · `EvolutionStackBreakpoint` 100 · `ARAMStacksoverTime` 1 · `ARAMStackCadence` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Siphon Power
Viktor blasts an enemy unit with magic damage, which grants him a shield and empowers his next basic attack.

Augment: Siphon Power's shield is increased by 60% and Viktor gains bonus move speed after casting the Ability.

**Infobulle** : Viktor blasts an enemy, dealing {{ totalmissiledamage }} magic damage and granting Viktor {{ shieldlevelscaling }} Shield for {{ buffduration }} seconds.

Viktor's next Attack within 4 seconds deals {{ attacktotaldmg }} magic damage.

Upgraded: Grants {{ totalaugmentedshieldvalue }} Shield and Viktor additionally gains {{ augmentmovespeedbonus }}% Move Speed for {{ buffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 600
- `TotalMissileDamage` = 60 / 75 / 90 / 105 / 120 + 40% AP
- `AttackTotalDMG` = 20 / 45 / 70 / 95 / 120 + 50% AP + 100% AD
- `{147c7de9}` = 100% AD
- `ShieldLevelScaling` = 30→130 (niv. 1→18) + 20% AP
- Valeurs : `MissileDamage` 60 / 75 / 90 / 105 / 120 · `AABonusDamage` 20 / 45 / 70 / 95 / 120 · `BuffDuration` 2.5 · `MissileAPRatio` 0.4 · `HitAPRatio` 0.5 · `ShieldManaRatio` 0.08 · `ShieldAPRatio` 0.2 · `AugmentShieldBonus` 1.6 · `AugmentMoveSpeedBonus` 30 · `TurretDamageMod` 1

### W · Gravity Field
Viktor conjures a heavy gravitational field that slows enemies caught within its radius. Enemies who stay in the field for too long become stunned.

Augment: Viktor's spells apply a slow to enemies.

**Infobulle** : Viktor deploys a gravitational imprisonment device for {{ fieldduration }} seconds, Slowing enemies inside it by {{ slowpotency*-1 }}%. Enemies who remain within its radius for 1.25 seconds are Stunned for {{ stunduration }} seconds.

Upgraded Passive: Viktor's Abilities Slow by {{ augmentslow }}% for 1 second.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 16 / 15 / 14 / 13 s
- **Coût** : 65
- **Portée** : 800
- Valeurs : `SlowPotency` -33 / -36 / -39 / -42 / -45 · `StunDuration` 1.5 · `FieldDuration` 4 · `StackCadence` 0.5 · `StacksForStun` 6 · `SlowDuration` 1 · `AugmentSlow` 20 · `Size` 275

### E · Hextech Ray
Viktor uses his biomechanical arm to fire a Hextech Ray that cuts across the field in a line, dealing damage to all enemies in its path.

Augment: An explosion follows in the Hextech Ray's wake, dealing magic damage.

**Infobulle** : Viktor fires a hextech ray in a chosen direction, dealing {{ laserdamage }} magic damage to any enemies it hits.

Upgraded: An aftershock follows Hextech Ray, dealing {{ aftershockdamage }} magic damage.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 525
- `LaserDamage` = 70 / 110 / 150 / 190 / 230 + 50% AP
- `AftershockDamage` = 20 / 50 / 80 / 110 / 140 + 80% AP
- `{86b88e5d}` = 20 / 50 / 80 / 110 / 140 + 80% AP
- Valeurs : `LaserRange` 700 · `BaseDamageLaser` 70 / 110 / 150 / 190 / 230 · `BaseDamageAftershock` 20 / 50 / 80 / 110 / 140 · `Delay` 1 · `LaserAPRatio` 0.5 · `AftershockAPRatio` 0.8 · `AftershockMinionMulti` 0.5

### R · Arcane Storm
Viktor conjures an Arcane Storm on the field, dealing magic damage and interrupting enemy channels. The storm periodically does magic damage to all nearby enemies and can be redirected by Viktor.

Augment: The Arcane Storm moves 25% faster, and whenever champions die after taking damage from it, the storm grows and increases in its duration.

**Infobulle** : Viktor conjures an Arcane Storm in an area for {{ stormduration }} seconds, which instantly deals {{ initialburstdamage }} magic damage followed by {{ subsequentburstdamage }} magic damage per second to surrounding enemies. The storm automatically follows champions it has recently damaged.

Recast: Viktor can manually move the storm.

Upgraded: The storm moves {{ augmentboost*100 }}% faster. If a champion that the storm has damaged dies, the storm increases its size and its duration by {{ tooltip_durationextension }} seconds (up to {{ maxgrowths }} times).

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 700
- `InitialBurstDamage` = 100 / 175 / 250 + 60% AP
- `SubsequentBurstDamage` = 65 / 105 / 145 + 35% AP
- `{d3c6a7eb}` = 3
- Valeurs : `InitialBurstBaseDamage` 100 / 175 / 250 · `SubsequentBurstBaseDamage` 65 / 105 / 145 · `StormDuration` 6.5 · `TickCadence` 1 · `MaxTicks` 6 · `MaxStormSpeed` 275 · `MinStormSpeed` 200 · `MinDistance` 300 · `MaxDistance` 1000 · `AugmentBoost` 0.25 · `StormRadius` 325 · `EnhancedSizeMult` 0.4 · `EnhancedSlow` 40 · `EnhancedSlowDuration` 2 · `MaxGrowths` 6 · `SubsequentBurstAPRaio` 0.35 · `InitialBurstAPRatio` 0.6 · `Tooltip_DurationExtension` 3

## Builds observés (haut niveau)
Source : 2922 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Viktor Mid]] : 2350 parties · 51% de victoires · 1er objet [[Blackfire Torch]]
- [[Viktor ADC]] : 452 parties · 49% de victoires · 1er objet [[Blackfire Torch]]
- [[Viktor Top]] : 100 parties · 52% de victoires · 1er objet [[Blackfire Torch]]
- [[Viktor Support]] : 20 parties · 30% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Hextech Ray is a powerful poke and a strong area of denial tool. Use it in combination with Gravity Field to control your enemy's position.
- Make sure you choose the right augment at the right time.

**Contre :**
- Be careful about how close you let Viktor get to you. Viktor's control of the battlefield increases with his proximity to his opponent.
- Be aware of how many augments Viktor has upgraded by looking at the color of the light on his staff (purple, yellow, blue, red).
