---
type: champion
id: Bard
key: 432
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 4
defense: 4
magic: 5
difficulty: 9
---
# Bard, the Wandering Caretaker

Classes : [[Classe Support]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1966 apparitions : **67% de dégâts magiques**, soins 310/min, contrôle 1.7 s/min, encaisse 1382/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 103 |
| Régén PV | 5.5 | 0.55 |
| Mana | 350 | 50 |
| Régén ressource | 6 | 0.45 |
| Armure | 32 | 4.7 |
| RM | 30 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.658 | 2% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Traveler's Call
Meeps: Bard attracts lesser spirits that assist with his basic attacks to deal extra magic damage. When Bard has collected enough  Chimes, his meeps will also deal damage in an area and slow enemies hit.

Chimes: Ancient chimes randomly appear for Bard to collect. These grant experience, restore mana, and provide out of combat Move Speed.

- `MeepDamageNoChime` = 30 + 40% AP
- `ChimesForSlowUpgrade` = 5
- `ChimesForSplashDamageUpgrade` = 5
- `ChimesForSplashAreaUpgrade` = 5
- Valeurs : `TooltipMSPerStack` 24 · `TooltipMSMax` 150 · `TooltipManaRestore` 12 · `BaseMeepSpawnCD` 8 · `BaseMeepDamage` 30 · `TooltipChimeDamageCheckpoint` 5 · `DamagePerCheckpoint` 6 · `SlowDuration` 1 · `ChimesPerUpgrade` 5 · `MeepAPRatio` 0.4 · `MaxSpeedStacks` 10 · `SpeedStackDuration` 20

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Cosmic Binding
Bard fires a missile which will slow the first enemy struck, and continue onward. If it strikes a wall, it will stun the initial target; if it strikes another enemy, it will stun them both.

**Infobulle** : Bard fires an energy bolt, dealing {{ totaldamage }} magic damage to the first two enemies hit. The first target hit is Slowed by {{ slowamountpercentage }}% for {{ slowduration }}s.

If the bolt hits a second enemy or a wall, any enemies hit are Stunned for {{ stunduration }}s.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 60
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 100% AP
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 1 · `SlowAmountPercentage` 60 · `SlowDuration` 1 / 1.2 / 1.4 / 1.6 / 1.8 · `StunDuration` 1 / 1.2 / 1.4 / 1.6 / 1.8

### W · Caretaker's Shrine
Reveals a Health shrine which powers up over a short time, disappearing after healing and speeding up the first ally that touches it.

**Infobulle** : Bard creates a Health shrine that grants {{ calc_movespeed }} Move Speed decaying over {{ movespeed_duration }} seconds and restores at least {{ initialheal }} Health to the first ally to enter. The shrine grows to restore {{ maxheal }} Health after existing for {{ chargeuptime }} seconds.

Bard can have up to {{ maxpacks }} shrines at once. If an enemy champion enters a shrine, it is destroyed.

This ability has {{ ammo_limit }} charges.

Current Active Shrines: {{ f1 }} / {{ f2 }}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 70
- **Portée** : 800
- `InitialHeal` = 25 / 50 / 75 / 100 / 125 + 40% AP
- `MaxHeal` = 50 / 87.5 / 125 / 162 / 200 + 70% AP
- `Calc_MoveSpeed` = 0.2 / 0.225 / 0.25 / 0.275 / 0.3 + 0.06% AP
- Valeurs : `ChargeupTime` 5 · `MaxPacks` 3 · `HealingMult` 1 · `Ammo_Limit` 2 · `Ammo_Cooldown` 18 · `MoveSpeed_Duration` 1.5 · `MoveSpeed_Base` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `MoveSpeed_Ratio` 0.0006 · `APRatio_Min` 0.4 · `APRatio_Max` 0.7 · `MinimumHeal` 25 / 50 / 75 / 100 / 125 · `MaximumHeal` 50 / 87.5 / 125 / 162 / 200

### E · Magical Journey
Bard opens a portal in nearby terrain. Allies and enemies alike can take a one-way trip through that terrain by moving into the portal.

**Infobulle** : Bard opens a one-way portal through Terrain for {{ doorduration }} seconds. Any champion can enter the portal by moving onto it while near the entrance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20.5 / 19 / 17.5 / 16 s
- **Coût** : 30
- **Portée** : 900
- Valeurs : `FriendlyMovementBonusPercentage` 33 · `DoorDuration` 10 · `BaseTravelSpeed` 900

### R · Tempered Fate
Bard sends spirit energy arcing to a location, putting all champions, minions, monsters, and turrets hit into stasis for a brief time.

**Infobulle** : Bard hurls magical protective energy to an area, placing all units and structures hit into Stasis for {{ rstasisduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 95 / 80 s
- **Coût** : 100
- **Portée** : 3400
- Valeurs : `RStasisDuration` 2.5

## Builds observés (haut niveau)
Source : 1426 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Bard Support]] : 1426 parties · 50% de victoires · 1er objet [[Locket of the Iron Solari]]

## Conseils
**Avec :**
- It's important to collect chimes to improve your meep's attacks, but don't neglect your lane partner! Try to make a big entrance by bringing an ally into the lane with you with Magical Journey.
- Let your Caretaker's Shrines charge up - they heal for a lot more when at full power.
- Don't forget that enemies can also use your Magical Journey doorways, and that your ultimate can also hit your allies!

**Contre :**
- Bard's opponents can also travel through his Magical Journey doorways. You can follow him, if you think it's safe.
- You can crush Bard's healing shrines just by walking over them. Don't let his allies take them without a fight.
- Bard's ultimate, Tempered Fate, affects allies, enemies, monsters, and turrets alike. Sometimes it can be to your advantage to jump into it!
