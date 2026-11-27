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

Classes : [[Mage]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 592 apparitions : **89% de dégâts magiques**, soins 307/min, contrôle 1.1 s/min, encaisse 1180/min.
Tags : #AP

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
Source : 377 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 377 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Echoes of Helia]] | 173 | 46% | 44% |
| 1er objet : [[Moonstone Renewer]] | 93 | 25% | 53% |
| 1er objet : [[Shurelya's Battlesong]] | 46 | 12% | 39% |
| Core : [[Echoes of Helia]] → [[Redemption]] → [[Moonstone Renewer]] | 13 | 3% | 38% |
| Core : [[Echoes of Helia]] → [[Mikael's Blessing]] → [[Moonstone Renewer]] | 10 | 3% | 100% |
| Core : [[Shurelya's Battlesong]] → [[Moonstone Renewer]] → [[Echoes of Helia]] | 10 | 3% | 60% |
| Bottes : [[Ionian Boots of Lucidity]] | 340 | 90% | 46% |
| Bottes : [[Boots of Swiftness]] | 8 | 2% | 25% |
| Bottes : [[Mercury's Treads]] | 5 | 1% | 80% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 174 | 46% | 45% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 93 | 25% | 50% |
| Sorts : Flash + Heal | 342 | 91% | 46% |
| Sorts : Exhaust + Flash | 22 | 6% | 36% |
| Compétences : E>Q>W (QEWQQREEEERQQ) | 203 | 54% | 48% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 128 | 34% | 46% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Gathering Storm]] / [[Font of Life]] · [[Revitalize]] · Ability Haste, Adaptive Force, Health | 56 | 15% | 43% |
| Runes : [[Summon Aery]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Font of Life]] · [[Revitalize]] · Ability Haste, Adaptive Force, Health | 15 | 4% | 60% |

**Objets les plus achetés** : [[Echoes of Helia]] 60% (47% V) · [[Moonstone Renewer]] 56% (53% V) · [[Mikael's Blessing]] 23% (55% V) · [[Shurelya's Battlesong]] 23% (39% V) · [[Redemption]] 16% (48% V) · [[Dawncore]] 6% (48% V) · [[Knight's Vow]] 6% (52% V) · [[Ardent Censer]] 6% (52% V) · [[Staff of Flowing Water]] 4% (59% V) · [[Malignance]] 4% (56% V) · [[Locket of the Iron Solari]] 2% (67% V) · [[Morellonomicon]] 1% (60% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Redemption]] si ≥ 2 assassins ennemis : vs burst, 34 parties, 44% V, ×1.6 plus souvent

**Face à (même poste)** : [[Nautilus]] 40% (42) · [[Lulu]] 22% (27) · [[Thresh]] 62% (24) · [[Nami]] 48% (21) · [[Bard]] 47% (19) · [[Leona]] 60% (15) · [[Janna]] 31% (13) · [[Seraphine]] 38% (13) · [[Blitzcrank]] 42% (12) · [[Alistar]] 42% (12)

## Conseils
**Avec :**
- Gathering Fire rewards aggressive play. Look to land abilities and basic attacks on your opponent to lower Mantra's cooldown and stay on the offensive.
- When using Focused Resolve, slow your opponents with Inner Flame or speed yourself up with Inspire if you're having trouble sticking to a target. 
- Don't be too conservative with Mantra. Gathering Fire is strongest in teamfights, making it easy to recharge Mantra multiple times.

**Contre :**
- Karma's passive lowers her Mantra cooldown when she hits enemy champions with abilities and basic attacks. Deny her from getting free hits on you.
- Karma's Soulflare erupts for bonus damage in the area in which it's placed. React quickly and escape the circle to avoid taking heavy damage.
- Focused Resolve is a strong disengage tool. Create distance to avoid being rooted and seek to engage afterwards.
