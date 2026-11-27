---
type: champion
id: Milio
key: 902
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer]
resource: Mana
attack: 2
defense: 4
magic: 8
difficulty: 5
---
# Milio, The Gentle Flame

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 230 apparitions : **78% de dégâts magiques**, soins 614/min, contrôle 0.7 s/min, encaisse 882/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 560 | 88 |
| Régén PV | 5 | 0.5 |
| Mana | 365 | 43 |
| Régén ressource | 11.5 | 0.4 |
| Armure | 26 | 4.6 |
| RM | 30 | 1.3 |
| AD | 48 | 0 |
| Vitesse d'attaque | 0.625 | 3% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Fired Up!
Milio's abilities enchant allies on touch, making their next damage deal a burst of extra damage and burn the target.

- **Cooldown** : 0 s
- `ADBurstRatio` = ByCharLevelBreakpoints
- `BurnDamage` = {ee18a47b} + 20% AP
- Valeurs : `MaxMonsterDamage` 100 · `BurnDuration` 1.5 · `BaseDamageStart` 10 · `BaseDamageEnd` 50

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ultra Mega Fire Kick
Kick a ball that knocks back an enemy. The ball launches upward on hit and falls toward the enemy, damaging and slowing enemies in the area upon impact.

**Infobulle** : Milio kicks a fireball, Knocking Back the first enemy hit. If it hits, the ball bounces past them and explodes, dealing {{ damage }} magic damage to surrounding enemies and Slowing them by {{ slowamountpercent }} for {{ slowduration }} seconds.

Hitting at least one enemy champion with Ultra Mega Fire Kick refunds {{ refundratio*100 }}% of it's Mana cost.{{ spellmodifierdescriptionappend }}

- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1200
- `Damage` = 80 / 140 / 200 / 260 / 320 + 120% AP
- `SlowAmountPercent` = 0.4 / 0.45 / 0.5 / 0.55 / 0.6 + 0.05% AP
- Valeurs : `SlowAmount` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `SlowDuration` 1.5 · `FallDamage` 80 / 140 / 200 / 260 / 320 · `FallTime` 0.8 · `FallRadius` 250 · `KnockbackDistance` 140 · `KnockbackMinionDistance` 340 · `ImpactAdjustment` 50 · `ExtraVisionDuration` 1.25 · `MinionFallRadius` 275 · `MinionFallTime` 0.9 · `RefundRatio` 0.5

### W · Cozy Campfire
Create an empowering zone that heals allies and increases attack range to those inside. The zone follows the ally nearest to the cast point.

**Infobulle** : Milio creates a hearth that follows ally champions for {{ zoneduration }} seconds. Ally champions nearby gain {{ rangepercent }} Attack Range and restore {{ healingovertime }} Health over the duration. The hearth also applies Fired Up! every {{ healfrequencyseconds }} seconds.

Recast: Change the hearth's follow ally.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 29 / 27 / 25 / 23 / 21 s
- **Coût** : 90 / 100 / 110 / 120 / 130
- **Portée** : 350
- `RangePercent` = 0.1 / 0.125 / 0.15 / 0.175 / 0.2
- `HealingOverTime` = 70 / 90 / 110 / 130 / 150 + 15% AP
- Valeurs : `ZoneDuration` 6 · `Radius` 350 · `RangePctIncrease` 0.1 / 0.125 / 0.15 / 0.175 / 0.2 · `HealFrequencySeconds` 3 · `TotalHealingOverTime` 70 / 90 / 110 / 130 / 150 · `HealAPRatio` 0.15

### E · Warm Hugs
Milio tosses a shield to an ally, temporarily increasing their movement speed. This ability has 2 charges.

**Infobulle** : Milio wraps an ally champion in protective flames, granting {{ shieldcalc }} Shield and {{ movespeedamount*100 }}% Move Speed for {{ movespeedduration }} seconds.

This ability has 2 charges and the effects stack on repeat targets.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 650
- `ShieldCalc` = 45 / 75 / 105 / 135 / 165 + 45% AP
- Valeurs : `MoveSpeedAmount` 0.12 / 0.14 / 0.16 / 0.18 / 0.2 · `MoveSpeedDuration` 2.5 · `ShieldBase` 45 / 75 / 105 / 135 / 165 · `DecayDelay` 0.15

### R · Breath of Life
Milio unleashes a wave of soothing flames that heal and remove crowd control effects from allies in range.

**Infobulle** : Milio unleashes a wave of soothing flames on nearby ally champions, cleansing Disabling and Immobilizing effects, restoring {{ healcalc }} Health, and granting {{ tenacityamount*100 }}% Tenacity for {{ tenacityduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 145 / 130 s
- **Coût** : 100
- **Portée** : 700
- `HealCalc` = 150 / 250 / 350 + 50% AP
- Valeurs : `HealBase` 150 / 250 / 350 · `TenacityDuration` 3 · `TenacityAmount` 0.65 · `HealFXDelay` 0.1

## Builds observés (haut niveau)
Source : 132 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 132 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Echoes of Helia]] | 53 | 40% | 53% |
| 1er objet : [[Moonstone Renewer]] | 34 | 26% | 44% |
| 1er objet : [[Ardent Censer]] | 30 | 23% | 53% |
| Core : [[Echoes of Helia]] → [[Ardent Censer]] → [[Moonstone Renewer]] | 6 | 4% | 50% |
| Core : [[Echoes of Helia]] → [[Shurelya's Battlesong]] → [[Moonstone Renewer]] | 3 | 2% | 67% |
| Core : [[Ardent Censer]] → [[Redemption]] → [[Moonstone Renewer]] | 3 | 2% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 114 | 86% | 51% |
| Bottes : [[Boots of Swiftness]] | 4 | 3% | 100% |
| Bottes : [[Mercury's Treads]] | 2 | 2% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 82 | 62% | 49% |
| Départ : [[Health Potion]] + [[Health Potion]] | 21 | 16% | 43% |
| Sorts : Flash + Heal | 126 | 96% | 48% |
| Sorts : Exhaust + Flash | 6 | 4% | 50% |
| Compétences : E>W>Q (EWQEEREWEWRWWQ) | 97 | 74% | 48% |
| Compétences : W>E>Q (EWQEERWWWWRE) | 22 | 17% | 64% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Revitalize]] · Ability Haste, Adaptive Force, Health Scaling | 43 | 33% | 46% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Biscuit Delivery]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health Scaling | 7 | 5% | 43% |

**Objets les plus achetés** : [[Moonstone Renewer]] 61% (50% V) · [[Echoes of Helia]] 46% (51% V) · [[Ardent Censer]] 43% (54% V) · [[Shurelya's Battlesong]] 13% (59% V) · [[Knight's Vow]] 10% (46% V) · [[Mikael's Blessing]] 10% (54% V) · [[Redemption]] 9% (25% V) · [[Dawncore]] 7% (44% V) · [[Locket of the Iron Solari]] 4% (20% V) · [[Staff of Flowing Water]] 2% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Shurelya's Battlesong]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 73% V, ×2.4 plus souvent
- [[Ardent Censer]] si ≥ 3 heavy CC ennemis : vs crowd control, 10 parties, 40% V, ×1.7 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Nautilus]] 46% (13) · [[Nami]] 50% (12) · [[Alistar]] 78% (9) · [[Karma]] 25% (8) · [[Lulu]] 71% (7) · [[Blitzcrank]] 71% (7) · [[Thresh]] 29% (7) · [[Rell]] 33% (6) · [[Zilean]] 100% (5) · [[Seraphine]] 0% (4)

## Conseils
**Avec :**
- Milio requires allies near him to make the most out of his tools.
- Milio's dash speeds increase with his movement speed. Use the extra speed to surprise your enemies!
- Danger is as fun as you let it be.

**Contre :**
- Milio's movement abilities forecast their destination. Try to use this to your advantage.
- Champions with crowd control that can be applied quickly excel against Milio.
- Catching Milio with no allies around severely inhibits his mobility. Try to find him alone.
