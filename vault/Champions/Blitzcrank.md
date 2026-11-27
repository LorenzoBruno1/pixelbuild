---
type: champion
id: Blitzcrank
key: 53
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 8
magic: 5
difficulty: 4
---
# Blitzcrank, the Great Steam Golem

Classes : [[Tank]] · [[Support]]

## Profil mesuré en partie
Mesuré sur 474 apparitions : **66% de dégâts magiques**, soins 127/min, contrôle 1.6 s/min, encaisse 1564/min.
Tags : #AP · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 109 |
| Régén PV | 7.5 | 0.75 |
| Mana | 267 | 40 |
| Régén ressource | 8.5 | 0.8 |
| Armure | 37 | 4.7 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 1.13% |
| Portée | 125 | |
| Vitesse | 325 | |

## Passif · Mana Barrier
Blitzcrank gains a shield based on their mana when dropping to low health.

- **Portée** : 0
- `ShieldAmount` = AbilityResourceByCoefficient
- Valeurs : `HealthThreshold` 0.3 · `ManaPercent` 0.35 · `ShieldDuration` 10 · `Cooldown` 90 · `ManaRatio` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rocket Grab
Blitzcrank fires their right hand to grab an opponent on its path, dealing damage and dragging it back to them.

**Infobulle** : Blitzcrank fires their right hand, Pulling the first enemy hit towards them and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 100
- **Portée** : 1079
- `TotalDamage` = 110 / 160 / 210 / 260 / 310 + 120% AP
- Valeurs : `BaseDamage` 110 / 160 / 210 / 260 / 310 · `LolipopLength` 70 · `APRatio` 1.2

### W · Overdrive
Blitzcrank super charges themself to get dramatically increased Move and Attack Speed. They are temporarily slowed after the effect ends.

**Infobulle** : Blitzcrank supercharges themself, gaining {{ movespeedmod*100 }}% decaying Move Speed and {{ attackspeedmod*100 }}% Attack Speed for {{ duration }} seconds.

Afterwards, Blitzcrank is Slowed by {{ movespeedmodreduction*100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 75
- **Portée** : 1
- `{c01903c1}` = ByCharLevelBreakpoints
- Valeurs : `MoveSpeedMod` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `AttackSpeedMod` 0.3 / 0.4 / 0.5 / 0.6 / 0.7 · `Duration` 5 · `MoveSpeedModReduction` 0.3 · `SlowDuration` 1.5 · `MoveSpeedModMin` 0.1 · `MoveSpeedModMinTime` 2.5 · `PercentHealthDamage` 0.01

### E · Power Fist
Blitzcrank charges up their fist to make the next attack deal double damage and pop their target up in the air.

**Infobulle** : Blitzcrank charges up their fist, causing their next Attack to Knock Up for {{ ccduration }} second(s) and deal {{ totaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 25
- **Portée** : 300
- `TotalDamage` = 200% AD + 25% AP
- `{a9d6b924}` = 175% AD + 125% AP
- Valeurs : `CCDuration` 1

### R · Static Field
Enemies attacked by Blitzcrank are marked and take lightning damage after 1 second. Additionally, Blitzcrank can activate this ability to remove nearby enemies' shields, damage them, and silence them briefly.

**Infobulle** : Passive: While this ability is available, lightning charges Blitzcrank's fists, marking those  Attacked. After 1 second, they are shocked for {{ passivedamage }} magic damage.

Active: Blitzcrank overcharges, dealing {{ activedamage }} magic damage and Silencing nearby enemies for {{ silenceduration }} seconds. Their shields are also destroyed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 60 / 40 / 20 s
- **Coût** : 100
- **Portée** : 600
- `ActiveDamage` = 275 / 400 / 525 + 100% AP
- `PassiveDamage` = 50 / 100 / 150 + 30% / 40% / 50% AP + AbilityResourceByCoefficient
- Valeurs : `PassiveBaseDamage` 50 / 100 / 150 · `ZapCountdown` 1 · `ActiveRange` 600 · `ActiveBaseDamage` 275 / 400 / 525 · `SilenceDuration` 0.5 · `PassiveAPRatio` 0.3 / 0.4 / 0.5 · `ActiveAPRatio` 1 · `PassiveManaRatio` 0.05

## Builds observés (haut niveau)
Source : 272 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 272 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 140 | 52% | 54% |
| 1er objet : [[Zeke's Convergence]] | 47 | 17% | 49% |
| 1er objet : [[Knight's Vow]] | 19 | 7% | 74% |
| Core : [[Locket of the Iron Solari]] → [[Bandlepipes]] → [[Knight's Vow]] | 5 | 2% | 80% |
| Core : [[Locket of the Iron Solari]] → [[Bandlepipes]] → [[Zeke's Convergence]] | 4 | 2% | 0% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 3 | 1% | 33% |
| Bottes : [[Boots of Swiftness]] | 212 | 78% | 54% |
| Bottes : [[Ionian Boots of Lucidity]] | 27 | 10% | 56% |
| Bottes : [[Mercury's Treads]] | 18 | 7% | 33% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 114 | 42% | 51% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 74 | 27% | 55% |
| Sorts : Flash + Ignite | 155 | 57% | 53% |
| Sorts : Flash + Heal | 85 | 31% | 48% |
| Compétences : Q>E>W (QEWQQRQEQERE) | 163 | 60% | 59% |
| Compétences : Q>W>E (QEWQQRQWQWRWW) | 84 | 31% | 45% |
| Runes : [[Glacial Augment]] · [[Hextech Flashtraption]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Celerity]] · [[Nimbus Cloak]] · Ability Haste, Health Scaling, Health Scaling | 55 | 20% | 47% |
| Runes : [[Glacial Augment]] · [[Hextech Flashtraption]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Bone Plating]] · [[Unflinching]] · Ability Haste, Health Scaling, Health Scaling | 18 | 7% | 44% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 66% (55% V) · [[Zeke's Convergence]] 35% (56% V) · [[Knight's Vow]] 26% (63% V) · [[Frozen Heart]] 14% (54% V) · [[Mikael's Blessing]] 10% (46% V) · [[Bandlepipes]] 10% (38% V) · [[Shurelya's Battlesong]] 7% (63% V) · [[Dead Man's Plate]] 6% (47% V) · [[Thornmail]] 4% (64% V) · [[Abyssal Mask]] 3% (67% V) · [[Malignance]] 3% (57% V) · [[Kaenic Rookern]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Frozen Heart]] si ≥ 3 AD ennemis : vs physical damage, 31 parties, 48% V, ×3.2 plus souvent
- [[Knight's Vow]] si ≥ 3 AD ennemis : vs physical damage, 48 parties, 71% V, ×1.7 plus souvent
- [[Frozen Heart]] si ≥ 2 assassins ennemis : vs burst, 25 parties, 48% V, ×1.6 plus souvent

**Face à (même poste)** : [[Lulu]] 49% (39) · [[Alistar]] 37% (19) · [[Nami]] 61% (18) · [[Thresh]] 67% (18) · [[Nautilus]] 54% (13) · [[Pyke]] 23% (13) · [[Karma]] 58% (12) · [[Rakan]] 73% (11) · [[Leona]] 38% (8) · [[Janna]] 75% (8)

## Conseils
**Avec :**
- The 1-2-3 combo of Rocket Grab, Power Fist, and Static Field can devastate an individual opponent.
- Using Blitzcrank's grab to pull an enemy into your tower range followed by a Power Fist will allow the tower to get several hits on them.

**Contre :**
- Blitzcrank's passive Mana Barrier grants him a shield when he is low on health.
- Staying behind creeps can prevent you from being Rocket Grabbed. Blitzcrank's Rocket Grab only pulls the first enemy target it encounters.
