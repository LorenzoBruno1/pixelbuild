---
type: champion
id: Karma
key: 43
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 1
defense: 7
magic: 8
difficulty: 5
---
# Karma, the Enlightened One

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3842 apparitions : **91% de dégâts magiques**, soins 285/min, contrôle 1.1 s/min, encaisse 1184/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 109 |
| Régén PV | 5.5 | 0.55 |
| Mana | 374 | 40 |
| Régén ressource | 13 | 0.8 |
| Armure | 28 | 5 |
| RM | 30 | 1.3 |
| AD | 49 | 0 |
| Vitesse d'attaque | 0.625 | 2.3% |
| Portée | 525 | |
| Vitesse | 335 | |

## Passif · Gathering Fire
Karma's damaging abilities will reduce the cooldown of Mantra.

- **Cooldown** : 8 s
- **Coût** : 40
- **Portée** : 300
- `SpellMantraRefund` = 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Inner Flame
Karma sends forth a ball of spirit energy that explodes and deals damage upon hitting an enemy unit.

Mantra Bonus: In addition to the explosion, Mantra increases the destructive power of her Inner Flame, creating a cataclysm which deals damage after a short delay.

**Infobulle** : Karma fires a blast of energy, dealing {{ totaldamage }} magic damage to the first target hit and surrounding enemies, and Slowing them by {{ slowamount*-100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 40 / 50 / 60 / 70 / 80
- **Portée** : 950
- `{087bc3ca}` = 0
- `{5d5198eb}` = 1
- `TotalDamage` = 60 / 110 / 160 / 210 / 260 + 70% AP
- Valeurs : `BaseDamage` 60 / 110 / 160 / 210 / 260 · `APRatio` 0.7 · `SlowAmount` -0.4 · `SlowDuration` 1.5

### W · Focused Resolve
Karma creates a tether between herself and a targeted enemy, dealing damage and revealing them. If the tether is not broken, the enemy will be rooted and damaged again.

Mantra Bonus: Karma strengthens the link, healing herself and extending the root duration.

**Infobulle** : Karma tethers herself to a champion or jungle monster, dealing {{ initialdamage }} magic damage and revealing them for {{ tetherduration }}s. If the tether remains unbroken, the target takes {{ initialdamage }} magic damage again and is Rooted for {{ rootduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 675
- `InitialDamage` = 40 / 65 / 90 / 115 / 140 + 45% AP
- Valeurs : `BaseDamage` 40 / 65 / 90 / 115 / 140 · `APRatio` 0.45 · `RootDuration` 1.6 / 1.7 / 1.8 / 1.9 / 2 · `TetherDuration` 2 · `LeashBreakRange` 825

### E · Inspire
Karma summons a protective shield that absorbs incoming damage and increases the Move Speed of the protected ally.

Mantra Bonus: Energy radiates out from her target, strengthening the initial shield and applying Inspire to nearby allied champions.

**Infobulle** : Karma grants an allied champion {{ totalshield }} Shield for {{ shieldduration }}s and {{ movespeed*100 }}% Move Speed for {{ movespeedduration }}s.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 800
- `TotalShield` = 80 / 130 / 180 / 230 / 280 + 60% AP
- Valeurs : `BaseShield` 80 / 130 / 180 / 230 / 280 · `ShieldRatio` 0.6 · `ShieldDuration` 2.5 · `MoveSpeed` 0.4 · `MoveSpeedDuration` 2

### R · Mantra
Karma empowers her next ability to do an additional effect. Mantra is available at level 1 and does not require a skill point.

**Infobulle** : Karma empowers her next Ability used within 8 seconds.
Inner Flame: Deals an additional {{ rqimpactdamage }} magic damage and leaves behind a circle of flame, Slowing enemies and dealing an additional {{ rqfielddamage }} magic damage.Focused Resolve: Karma will restore {{ rwhealamount }} missing Health at the beginning and end of the tether, and Root for {{ rwbonusroot }}s longer.Inspire: Karma shields her target for {{ rebonusshield }} more Shield, and also shields allies near her target, granting them {{ rebonusshieldarea }} Shield and {{ removespeed*100 }}% Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 40 / 38 / 36 s
- **Portée** : 1100
- `RQImpactDamage` = 40 / 100 / 160 + 30% AP
- `RQFieldDamage` = 40 / 130 / 220 + 50% AP
- `REBonusShield` = 45 / 85 / 125 + 45% AP
- `RWHealAmount` = 17 + 1% AP
- Valeurs : `QBonusDamage` 40 / 100 / 160 · `QBonusAPRatio` 0.3 · `QDetonationDamage` 40 / 130 / 220 · `QDetonationAPRatio` 0.5 · `RQSlow` -0.5 · `RQSlowDuration` 1.5 · `RWBonusRoot` 0.5 / 0.75 / 1 · `RWBaseHeal` 17 · `RWHealRatio` 0.01 · `EBonusShield` 45 / 85 / 125 · `EBonusShieldRatio` 0.45 · `REMoveSpeed` 0.15 · `RESharedRatio` 1

## Builds observés (haut niveau)
Source : 2725 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Karma Support]] : 2634 parties · 48% de victoires · 1er objet [[Echoes of Helia]]
- [[Karma Mid]] : 52 parties · 44% de victoires · 1er objet [[Malignance]]
- [[Karma Top]] : 39 parties · 62% de victoires · 1er objet [[Malignance]]

## Conseils
**Avec :**
- Gathering Fire rewards aggressive play. Look to land abilities and basic attacks on your opponent to lower Mantra's cooldown and stay on the offensive.
- When using Focused Resolve, slow your opponents with Inner Flame or speed yourself up with Inspire if you're having trouble sticking to a target. 
- Don't be too conservative with Mantra. Gathering Fire is strongest in teamfights, making it easy to recharge Mantra multiple times.

**Contre :**
- Karma's passive lowers her Mantra cooldown when she hits enemy champions with abilities and basic attacks. Deny her from getting free hits on you.
- Karma's Soulflare erupts for bonus damage in the area in which it's placed. React quickly and escape the circle to avoid taking heavy damage.
- Focused Resolve is a strong disengage tool. Create distance to avoid being rooted and seek to engage afterwards.
