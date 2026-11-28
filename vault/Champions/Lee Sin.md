---
type: champion
id: LeeSin
key: 64
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Energy
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Lee Sin, the Blind Monk

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 7947 apparitions : **15% de dégâts magiques**, soins 425/min, contrôle 0.8 s/min, encaisse 2155/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 108 |
| Régén PV | 7.5 | 0.7 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 36 | 4.5 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.651 | 3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Flurry
After Lee Sin uses an ability, his next 2 basic attacks gain Attack Speed and return Energy.

- **Portée** : 0
- `EnergyReturn` = ByCharLevelBreakpoints
- Valeurs : `PassiveAS` 40 · `FirstHitEnergyMult` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Sonic Wave / Resonating Strike
Sonic Wave: Lee Sin projects a discordant wave of sound to locate his enemies, dealing physical damage to the first enemy it encounters. If Sonic Wave hits, Lee Sin can cast Resonating Strike for the next 3 seconds.
Resonating Strike: Lee Sin dashes to the enemy hit by Sonic Wave, dealing physical damage based on the target's missing Health.

**Infobulle** : Lee Sin projects a discordant wave of sound, dealing {{ initialdamage }} physical damage to the first enemy hit, granting True Sight of them, and allows Lee Sin to Recast for the next {{ reactivatetime }} seconds.

Recast: Lee Sin dashes to the enemy hit by the sound wave, dealing between {{ recastdamage }} to {{ empowereddamage }} physical damage scaling with the target's missing Health. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 50
- **Portée** : 1100
- `InitialDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- `RecastDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- Valeurs : `Q1BaseDamage` 60 / 90 / 120 / 150 / 180 · `Q2BaseDamage` 60 / 90 / 120 / 150 / 180 · `Q1ADRatio` 0.9 · `Q2ADRatio` 0.9 · `Q2MaxMissingHealthMod` 1 · `ReactivateTime` 3 · `CherryBonusHaste` 30 · `DashSpeed` 1350

### W · Safeguard / Iron Will
Safeguard: Lee Sin rushes to target ally, shielding himself from damage. If the ally is a champion, they are also shielded. After using Safeguard, Lee Sin can cast Iron Will.
Iron Will: Lee Sin's intense training allows him to thrive in battle. Lee Sin gains Omnivamp.

**Infobulle** : Lee Sin dashes to an ally or ward. If the target is a champion, Lee Sin grants them and himself {{ shieldamount }} Shield for {{ shieldduration }} seconds. Lee Sin may Recast for the next {{ w1reactivatetime }} seconds.

Recast: Lee Sin gains {{ lifestealandspellvamp }}% Omnivamp for {{ lifestealandspellvamptime }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 50
- **Portée** : 700
- `ShieldAmount` = 60 / 105 / 150 / 195 / 240 + 80% AP
- Valeurs : `LifestealAndSpellVamp` 10 / 14 / 18 / 22 / 26 · `ShieldValue` 60 / 105 / 150 / 195 / 240 · `ShieldDuration` 2 · `DashSpeed` 1350 · `W1ReactivateTime` 3 · `W1CooldownRecovered` 0.5 · `LifestealAndSpellVampTime` 4

### E · Tempest / Cripple
Tempest: Lee Sin smashes the ground, sending out a shockwave that deals magic damage and reveals enemy units hit. If Tempest hits an enemy, Lee Sin can cast cripple.
Cripple: Lee Sin cripples nearby enemies damaged by Tempest, reducing their Move Speed. Move Speed recovers gradually over the duration.

**Infobulle** : Lee Sin smashes the ground, sending out a shockwave that deals {{ initialdamage }} magic damage and reveals them for {{ slowduration }} seconds. If this hits an enemy, Lee Sin can Recast for the next {{ reactivatetime }} seconds.

Recast: Lee Sin Slows nearby enemies struck by the shockwave by {{ slowamount }}% decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 50
- **Portée** : 450
- `InitialDamage` = 35 / 60 / 85 / 110 / 135 + 90% AD
- Valeurs : `SlowAmount` 35 / 45 / 55 / 65 / 75 · `E1Damage` 35 / 60 / 85 / 110 / 135 · `ReactivateTime` 3 · `SlowDuration` 4

### R · Dragon's Rage
Lee Sin performs a powerful roundhouse kick launching his target back, dealing physical damage to the target and any enemies they collide with. Enemies the target collides with are knocked into the air for a short duration. This technique was taught to him by Jesse Perring, although Lee Sin does not kick players off the map.

**Infobulle** : Lee Sin performs a powerful roundhouse kick Knocking Back an enemy champion and dealing {{ damage }} physical damage.

Enemies the target collides with are briefly Knocked Up and take {{ damage }} plus {{ percenthpcarrythrough }}% of the kicked enemy's bonus Health as physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 85 / 60 s
- **Portée** : 375
- `Damage` = 150 / 350 / 550 + 200% bonus AD
- Valeurs : `BaseDamage` 150 / 350 / 550 · `PercentHPCarryThrough` 12 / 15 / 18 · `KickDistance` 800

## Builds observés (haut niveau)
Source : 5309 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Lee Sin Jungle]] : 5049 parties · 48% de victoires · 1er objet [[Eclipse]]
- [[Lee Sin Support]] : 132 parties · 36% de victoires · 1er objet [[Hubris]]
- [[Lee Sin Mid]] : 72 parties · 49% de victoires · 1er objet [[Eclipse]]
- [[Lee Sin Top]] : 56 parties · 34% de victoires · 1er objet [[Eclipse]]

## Conseils
**Avec :**
- Use Sonic Wave before Dragon's Rage so you can chase the target with Resonating Strike.
- Take advantage of Flurry by weaving in basic attacks between spell casts - this maximizes damage output and minimizes Energy loss.
- Self-casting Safeguard and using Iron Will are powerful tools for killing neutral monsters (in the jungle).

**Contre :**
- Stay spread out to minimize the impact of Lee Sin's ultimate, Dragon's Rage.
- Lee Sin has powerful tools to combat physical damage in Iron Will and Cripple but he is still vulnerable to magic damage.
- Lee Sin relies heavily on following up with his abilities. Use disables to prevent him from chaining together his abilities and attacks.
