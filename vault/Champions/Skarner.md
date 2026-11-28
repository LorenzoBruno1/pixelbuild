---
type: champion
id: Skarner
key: 72
patch: "16.23.1"
classes: [Tank, Fighter]
profile: [AD, HeavyCC, Tank]
resource: Mana
attack: 7
defense: 8
magic: 5
difficulty: 5
---
# Skarner, the Primordial Sovereign

Classes : [[Classe Tank]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1182 apparitions : **30% de dégâts magiques**, soins 284/min, contrôle 1.4 s/min, encaisse 2870/min.
Profils : [[Profil AD]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 110 |
| Régén PV | 7.5 | 0.75 |
| Mana | 320 | 40 |
| Régén ressource | 7.2 | 0.75 |
| Armure | 33 | 4.5 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 150 | |
| Vitesse | 335 | |

## Passif · Threads of Vibration
Skarner's Attacks, Shattered Earth, Upheaval, and Impale, apply Quaking. At max stacks of Quaking, enemies take max Health magic damage over its duration.

- **Portée** : 0
- `PercentHealthDamage` = 5→9 (niv. 1→18)
- `DamageMonsterCap` = 100→300 (niv. 1→18)
- Valeurs : `StacksToTriggerPassive` 3 · `Duration` 4 · `TickFrequency` 0.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Shattered Earth / Upheaval
Skarner rips a boulder from the earth that empowers his attacks and can be thrown as a powerful projectile.

**Infobulle** : Skarner rips a boulder from the ground, empowering his next 3 Attacks with {{ attackspeed*100 }}% Attack Speed and dealing {{ abilitydamage }} physical damage to surrounding enemies. His final Attack will deal an additional {{ maxhppercent*100 }}% max Health physical damage and Slow affected foes by {{ slowpercent*100 }}% for {{ slowduration }}s.

Recast: Skarner ends this Ability and throws his boulder, dealing {{ spell.skarnerq:abilitydamage }} + {{ spell.skarnerq:maxhppercent*100 }}% max Health physical damage, and additionally Slowing the first enemy hit — and any other surrounding enemies — by {{ spell.skarnerq:slowpercent*100 }}% for {{ spell.skarnerq:slowduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 6.75 / 5.5 / 4.25 / 3 s
- **Coût** : 30
- `AbilityDamage` = 10 / 20 / 30 / 40 / 50 + 90% bonus AD + 3% bonus Current HP
- Valeurs : `RockHoldDuration` 5 · `AttackRadius` 300 · `BaseDamage` 10 / 20 / 30 / 40 / 50 · `MaxHPPercent` 0.11 · `SlowDuration` 1 · `SlowPercent` 0.4 · `MonsterDamageCap` 150 / 200 / 250 / 300 / 350 · `AttackRange` 25 · `AttackSpeed` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `BonusHealthRatio` 0.03 · `ADRatio` 0.9 · `TurretDamageMod` 1

### W · Seismic Bastion
Skarner gains a shield and creates an earthquake whose shockwave damages and slows foes.

**Infobulle** : Skarner gains {{ initialshield }} Shield for {{ shieldduration }}s and triggers an earthquake that deals {{ damage }} magic damage and Slows nearby enemies by {{ sloweffect*-100 }}% for {{ slowduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 700
- `InitialShield` = 8% Current HP
- `Damage` = 50 / 70 / 90 / 110 / 130 + 80% AP
- Valeurs : `BaseDamage` 50 / 70 / 90 / 110 / 130 · `DamageAPRatio` 0.8 · `InitialShieldRatio` 0.08 · `ShieldDuration` 2.5 · `SlowEffect` -0.2 · `SlowDuration` 1

### E · Ixtal's Impact
Skarner charges forward and passes through terrain. If he collides with a champion or large monster, he'll slam them into the next wall he hits to damage and stun them.

**Infobulle** : Skarner charges forward, steering toward the chosen direction and ignoring terrain. If he runs into a champion or large monster, Skarner drags them along for the rest of his charge.

Colliding into a wall with an enemy in tow deals {{ pindamage }} physical damage to the enemy and Stuns them for {{ stunduration }}s.

Skarner can Recast this Ability to end his charge early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 21 / 20 / 19 / 18 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1700
- `PinDamage` = 30 / 60 / 90 / 120 / 150 + 120% bonus AD + 6% Current HP
- Valeurs : `ChargeDuration` 2.75 · `InitialSpeed` 150 · `Acceleration` 100 · `MaximumSpeed` 950 · `GrabHitboxRadius` 160 · `GrabHitboxOffset` 90 · `WallRevealRadius` 650 · `WallWarningRadius` 1750 · `GrabbedMoveSpeedBonus` 200 · `MinGrabbedSpeed` 650 · `DistancePostGrab` 675 · `StunDuration` 1.1 · `PinBaseDamage` 30 / 60 / 90 / 120 / 150 · `ADRatio` 1.2 · `PinDamageRatio` 0.06 · `VictimOffsetIncrease` 200 · `RefundPercent` 0.65 · `MinimumQRenew` 1.5 · `InitialHitboxRadius` 160 · `InitialHitboxOffset` 90 · `SecondHitboxDelay` 0.3 · `SecondHitboxRadius` 100 · `SecondHitboxOffset` 150 · `FinalHitboxDelay` 0.4

### R · Impale
Skarner's tails lash forward to suppress enemy champions. Once suppressed, the victims will be dragged along by Skarner as he moves around.

**Infobulle** : Skarner's tails lash forward, dealing {{ damage }} magic damage and Suppressing the first 3 champions he hits for {{ duration }}s. Those hit are dragged along by Skarner for the duration of this Ability.

If Skarner hits at least one champion he gains {{ speedboostamount*100 }}% Move Speed for {{ speedboostduration }} seconds.

If Shattered Earth is active, Skarner will cast Upheaval first.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 625
- `Damage` = 150 / 250 / 350 + 100% AP
- Valeurs : `BackwardOffset` 50 · `HitboxStartHalfWidth` 175 · `HitboxEndHalfWidth` 100 · `BaseDamage` 150 / 250 / 350 · `Duration` 1.5 · `HoldDistance` 300 · `SpeedBoostAmount` 0.4 · `SpeedBoostDuration` 1.5 · `DropDistance` 200

## Builds observés (haut niveau)
Source : 1018 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Skarner Jungle]] : 641 parties · 50% de victoires · 1er objet [[Heartsteel]]
- [[Skarner Top]] : 210 parties · 47% de victoires · 1er objet [[Heartsteel]]
- [[Skarner Support]] : 153 parties · 48% de victoires · 1er objet [[Titanic Hydra]]
- [[Skarner Mid]] : 14 parties · 36% de victoires · 1er objet [[Titanic Hydra]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Basic attacks apply Quaking. Stick to your target and re-apply it for maximum damage.
- Capturing Crystal Spires before attempting neutral objectives or team fights around them improves Skarner's performance in said fights dramatically.
- Impale is extremely powerful when you use it to position an enemy so your allies can attack them.

**Contre :**
- Ixtal's Impact can be stopped by any stun, root, or knock-up. Save a key cooldown if he's coming for a gank!
- Impale can be dodged. Use Flash or another ability to get out of reach.
- Skarner's sustained damage can eventually take you down. Be careful not to ignore him.
