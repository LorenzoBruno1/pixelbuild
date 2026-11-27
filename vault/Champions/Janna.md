---
type: champion
id: Janna
key: 40
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer, HeavyCC]
resource: Mana
attack: 3
defense: 5
magic: 7
difficulty: 7
---
# Janna, the Storm's Fury

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 346 apparitions : **82% de dégâts magiques**, soins 510/min, contrôle 1.3 s/min, encaisse 932/min.
Tags : #AP · #Healer · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 570 | 90 |
| Régén PV | 5.5 | 0.55 |
| Mana | 360 | 50 |
| Régén ressource | 11.5 | 0.4 |
| Armure | 28 | 4.5 |
| RM | 30 | 1.3 |
| AD | 47 | 0 |
| Vitesse d'attaque | 0.625 | 3% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Tailwind
Janna's allies gain Move Speed moving towards her.

Janna deals a portion of bonus Move Speed as bonus magic damage on hit and with Zephyr.

- **Portée** : 1200
- `MSToOnHitConversionRate` = 0.3
- `BonusDamage` = 30% bonus Crit
- Valeurs : `MSPercentAlly` 0.06 · `MSBonusMagicDamage` 0.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Howling Gale
By creating a localized change in pressure and temperature, Janna is able to create a small storm that grows in size with time. She can activate the spell again to release the storm. On release this storm will fly towards the direction it was cast in, dealing damage and knocking away any enemies in its path.

**Infobulle** : Janna summons a tornado that grows stronger over {{ maxduration }} seconds then blows along its path. It deals {{ minimumdamage }} - {{ maxdamage }} magic damage and Knocks Up for {{ baseknockup }} - {{ maxknockup }} seconds. The distance, damage, and Knock Up duration increase based on how much the tornado grew. Janna can Recast to send the tornado early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Coût** : 90 / 95 / 100 / 105 / 110
- **Portée** : 1075
- `MinimumDamage` = 55 / 90 / 125 / 160 / 195 + 50% AP
- `ExtraDamagePerSecondCharged` = 10 / 15 / 20 / 25 / 30 + 10% AP
- `MaxDamage` = 55 / 90 / 125 / 160 / 195 + 50% AP + ProductOfSubParts
- `MaxKnockup` = 0.5 + ProductOfSubParts
- Valeurs : `MissileTravelTime` 1.25 · `MinionMod` 1 · `BaseRange` 1100 · `MinDamage` 55 / 90 / 125 / 160 / 195 · `MinimumRatio` 0.5 · `BonusDamage` 10 / 15 / 20 / 25 / 30 · `BonusRatio` 0.1 · `ChargeDistancePercent` 20 · `BaseKnockup` 0.5 · `ChargeKnockup` 0.25 · `MaxDuration` 3

### W · Zephyr
Janna summons an air elemental that passively increases her Move Speed and enables her to pass through units. She may also activate this ability to deal damage and slow an enemy's Move Speed.

**Infobulle** : Passive: Janna gains {{ totalms }} Move Speed and is Ghosted.

Active: Janna's elemental strikes an enemy, Slowing them by {{ totalslow }} for {{ slowduration }} seconds, and dealing {{ totaldamage }} + {{ spell.tailwindself:bonusdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : -1
- `TotalMS` = 0.06 / 0.07 / 0.08 / 0.09 / 0.1 + 0.02% AP
- `TotalDamage` = 55 / 85 / 115 / 145 / 175 + 50% AP
- `TotalSlow` = 20 / 24 / 28 / 32 / 36 + 6% AP
- Valeurs : `MSPercent` 0.06 / 0.07 / 0.08 / 0.09 / 0.1 · `BaseDamage` 55 / 85 / 115 / 145 / 175 · `APRatio` 0.5 · `SlowDuration` 2 · `SlowPercent` 20 / 24 / 28 / 32 / 36 · `MSAPRatio` 0.0002 · `SlowAPRatio` 0.06

### E · Eye Of The Storm
Janna conjures a defensive gale that shields an ally champion or turret from incoming damage and increases their Attack Damage.

**Infobulle** : Janna grants an ally champion or turret {{ totalshield }} Shield for {{ shieldduration }} seconds. While shielded, they gain {{ totalad }} Attack Damage.

Janna refunds {{ ecdrefundforcc*100 }}% of the cooldown whenever she impairs an enemy champion's movement with an Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 800
- `TotalShield` = 80 / 120 / 160 / 200 / 240 + 55% AP
- `TotalAD` = 10 / 15 / 20 / 25 / 30 + 10% AP
- Valeurs : `ECDRefundforCC` 0.2 · `EmpowerDuration` 5 · `DecayGracePeriod` 4 · `BaseShield` 80 / 120 / 160 / 200 / 240 · `ShieldAPRatio` 0.55 · `BonusAD` 10 / 15 / 20 / 25 / 30 · `ADAPRatio` 0.1 · `ShieldDuration` 4

### R · Monsoon
Janna surrounds herself in a magical storm, throwing enemies back. After the storm has settled, soothing winds heal nearby allies while the ability is active.

**Infobulle** : Janna summons a magical monsoon, Knocking Back nearby enemies then healing nearby allies for {{ totalheal }} Health over {{ duration }} seconds. Moving or using an Ability ends the monsoon early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 725
- `HealPerSecond` = 100 / 150 / 200 + 50% AP
- Valeurs : `HealBasePerSecond` 100 / 150 / 200 · `Duration` 3 · `Range` 700 · `MaxKnockback` 875 · `KnockbackBaseRange` 875 · `KnockbackSpeed` 1200 · `KnockbackGravity` 10 · `KnockbackDuration` 0.5

## Builds observés (haut niveau)
Source : 240 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 240 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Moonstone Renewer]] | 135 | 56% | 43% |
| 1er objet : [[Shurelya's Battlesong]] | 46 | 19% | 56% |
| 1er objet : [[Mikael's Blessing]] | 26 | 11% | 69% |
| Core : [[Moonstone Renewer]] → [[Redemption]] → [[Dawncore]] | 12 | 5% | 8% |
| Core : [[Moonstone Renewer]] → [[Redemption]] → [[Mikael's Blessing]] | 5 | 2% | 60% |
| Core : [[Moonstone Renewer]] → [[Redemption]] → [[Staff of Flowing Water]] | 3 | 1% | 67% |
| Bottes : [[Boots of Swiftness]] | 194 | 81% | 53% |
| Bottes : [[Ionian Boots of Lucidity]] | 34 | 14% | 47% |
| Bottes : [[Plated Steelcaps]] | 4 | 2% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 147 | 61% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] | 45 | 19% | 49% |
| Sorts : Flash + Heal | 223 | 93% | 51% |
| Sorts : Flash + Ignite | 9 | 4% | 33% |
| Compétences : E>W>Q (WQEWWREEEERW) | 171 | 71% | 52% |
| Compétences : W>E>Q (WQEWWRWEWEREEQ) | 51 | 21% | 51% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Cheap Shot]] · [[Relentless Hunter]] · Ability Haste, Move Speed, Health | 15 | 6% | 80% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Celerity]] · [[Scorch]] / [[Cheap Shot]] · [[Relentless Hunter]] · Attack Speed, Move Speed, Health | 14 | 6% | 57% |

**Objets les plus achetés** : [[Moonstone Renewer]] 73% (46% V) · [[Redemption]] 31% (55% V) · [[Shurelya's Battlesong]] 27% (55% V) · [[Mikael's Blessing]] 24% (67% V) · [[Dawncore]] 14% (42% V) · [[Ardent Censer]] 12% (50% V) · [[Staff of Flowing Water]] 8% (58% V) · [[Knight's Vow]] 5% (67% V) · [[Imperial Mandate]] 2% (60% V) · [[Locket of the Iron Solari]] 2% (25% V) · [[Echoes of Helia]] 2% (50% V) · [[Bandlepipes]] 0% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mikael's Blessing]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 75% V, ×2.2 plus souvent
- [[Mikael's Blessing]] si ≥ 3 AP ennemis : vs magic damage, 33 parties, 76% V, ×1.6 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 45% V

**Face à (même poste)** : [[Nautilus]] 70% (20) · [[Thresh]] 59% (17) · [[Rell]] 31% (16) · [[Lulu]] 62% (13) · [[Bard]] 46% (13) · [[Karma]] 69% (13) · [[Alistar]] 38% (13) · [[Nami]] 31% (13) · [[Pyke]] 58% (12) · [[Leona]] 67% (9)

## Conseils
**Avec :**
- Eye of the Storm can be used on allied turrets.
- Quickly firing a Howling Gale without the charge up can be used to heavily disable the other team.
- Timing Janna's ultimate can push enemies away from a wounded ally or even separate enemies.

**Contre :**
- Save an interrupt ability for when Janna uses her ultimate.
- Listen for the charge up sound on Howling Gale in case Janna is trying to hit you with it from off screen or from brush.
- Janna's at her strongest when buffing another ally. If you can harass her ally, it will weaken her ability to fight you.
