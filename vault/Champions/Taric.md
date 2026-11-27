---
type: champion
id: Taric
key: 44
patch: "16.23.1"
classes: [Support, Tank]
profile: [AP, Healer, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 8
magic: 5
difficulty: 3
---
# Taric, the Shield of Valoran

Classes : [[Support]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 125 apparitions : **65% de dégâts magiques**, soins 806/min, contrôle 1.4 s/min, encaisse 1813/min.
Tags : #AP · #Healer · #HeavyCC · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 99 |
| Régén PV | 6 | 0.5 |
| Mana | 300 | 60 |
| Régén ressource | 8.5 | 0.8 |
| Armure | 40 | 4.3 |
| RM | 28 | 2.05 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 150 | |
| Vitesse | 340 | |

## Passif · Bravado
Spellcasts empower Taric's next 2 basic attacks to deal bonus magic damage, reduce his spell cooldowns, and attack in quick succession.

- **Portée** : 0
- `TotalDamage` = ProductOfSubParts + 15% bonus Armor
- `CDR` = SumOfSubParts
- Valeurs : `Duration` 5 · `BaseDamageMultiplierForModesBalance` 1 · `ArmorDamageValue` 0.15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Starlight's Touch
Heals nearby allied champions based on charges stored. Bravado-empowered attacks grant a charge of Starlight's Touch.

**Infobulle** : Passive: Gain a stack (max {{ maxcharges }}) every {{ stackcooldown }} seconds and when hitting a Bravado Attack.

Active: Consume all stacks to restore {{ healingperstack }} Health per stack to nearby ally champions ({{ maxstackhealing }} at {{ maxcharges }} stacks).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Coût** : 60
- **Portée** : 325
- `StackCooldown` = 15
- `HealingPerStack` = 25 + 15% AP + 1% Current HP
- `MaxStackHealing` = 25 + 15% AP + 1% Current HP
- Valeurs : `Recharge` 15 · `HealingPerStackBase` 25 · `HealingAPRatio` 0.15 · `HealingHPRatio` 0.01 · `BaseHealMax` 25 / 50 / 75 / 100 / 125 · `MaxCharges` 1 / 2 / 3 / 4 / 5

### W · Bastion
Passively increase the Armor of Taric and any allied champion with Bastion.

Actively shields an ally and grants them Bastion for as long as they remain near Taric. Taric's spells also cast off the ally with Bastion.

**Infobulle** : Passive: Taric gains {{ bonusarmor }} Armor and forms a tether between him and the ally bound by this Ability. As long as they are near each other, the ally gains {{ bonusarmor }} Armor and Taric casts all his Abilities from both himself and his linked ally.

Active: Taric binds to an ally champion, granting a {{ shieldhpratio }}% max Health Shield for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 60
- **Portée** : 800
- `BonusArmor` = 6% / 7% / 8% / 9% / 10% Armor
- Valeurs : `ArmorBonusPercentage` 0.06 / 0.07 / 0.08 / 0.09 / 0.1 · `ShieldHPRatio` 7 / 8 / 9 / 10 / 11 · `ShieldDuration` 2.5 · `LeashBreakWarningRange` 1000 · `LeashBreakActualRange` 1300

### E · Dazzle
Taric readies a beam of starlight that, after a brief delay, deals magic damage and stuns enemies.

**Infobulle** : Taric projects a beam of starlight, bursting after {{ chargeduration }} second to deal {{ totaldamage }} magic damage and Stun enemies for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 40
- **Portée** : 610
- `TotalDamage` = 90 / 130 / 170 / 210 / 250 + 50% AP + 50% bonus Armor
- Valeurs : `BaseDamage` 90 / 130 / 170 / 210 / 250 · `StunDuration` 1.5 · `ChargeDuration` 1

### R · Cosmic Radiance
Pulses cosmic energy onto nearby allied champions after a delay, making them invulnerable for a short duration.

**Infobulle** : Taric calls down protection from the heavens. After {{ initialdelay }} seconds, nearby ally champions become invulnerable for {{ invulnduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 180 / 150 / 120 s
- **Coût** : 100
- Valeurs : `InitialDelay` 2.5 · `InvulnDuration` 2.5

## Builds observés (haut niveau)
Source : 105 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 105 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 76 | 72% | 49% |
| 1er objet : [[Knight's Vow]] | 12 | 11% | 58% |
| 1er objet : [[Mikael's Blessing]] | 6 | 6% | 67% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Winter's Approach]] | 12 | 11% | 75% |
| Core : [[Knight's Vow]] → [[Winter's Approach]] → [[Locket of the Iron Solari]] | 4 | 4% | 75% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 2 | 2% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 53 | 50% | 58% |
| Bottes : [[Plated Steelcaps]] | 17 | 16% | 59% |
| Bottes : [[Boots of Swiftness]] | 14 | 13% | 43% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 57 | 54% | 60% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 29 | 28% | 45% |
| Sorts : Flash + Heal | 65 | 62% | 55% |
| Sorts : Exhaust + Flash | 20 | 19% | 55% |
| Compétences : E>Q>W (EQWQEREEEQRQ) | 79 | 75% | 56% |
| Compétences : E>W>Q (EQWQEREEEWRW) | 8 | 8% | 62% |
| Runes : [[Glacial Augment]] · [[Magical Footwear]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Move Speed, Health | 20 | 19% | 60% |
| Runes : [[Glacial Augment]] · [[Magical Footwear]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Second Wind]] · [[Unflinching]] · Attack Speed, Move Speed, Health | 10 | 10% | 50% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 85% (49% V) · [[Knight's Vow]] 52% (64% V) · [[Winter's Approach]] 29% (60% V) · [[Mikael's Blessing]] 10% (70% V) · [[Abyssal Mask]] 7% (43% V) · [[Zeke's Convergence]] 4% (75% V) · [[Echoes of Helia]] 2% (50% V) · [[Moonstone Renewer]] 2% (50% V) · [[Bandlepipes]] 2% (0% V) · [[Randuin's Omen]] 1% (100% V) · [[Shurelya's Battlesong]] 1% (100% V) · [[Frozen Heart]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Plated Steelcaps]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 67% V
- [[Boots of Swiftness]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 38% V

**Face à (même poste)** : [[Alistar]] 44% (16) · [[Lulu]] 43% (7) · [[Nautilus]] 29% (7) · [[Karma]] 60% (5) · [[Renata Glasc]] 20% (5) · [[Bard]] 40% (5) · [[Rakan]] 80% (5) · [[Leona]] 0% (4) · [[Thresh]] 75% (4) · [[Yuumi]] 100% (4)

## Conseils
**Avec :**
- The cooldown reducing component of Bravado makes Cooldown Reduction items like Frozen Heart, Iceborn Gauntlet, and Spirit Visage exceptionally powerful on Taric.
- Using Starlight's Touch at lower charges makes its healing less Mana efficient, but can greatly increase Taric's sustained damage via Bravado.
- Rather than saving Cosmic Radiance for the last moment and risking someone dying during the delay, it can be more beneficial to cast it as soon as you know a teamfight is guaranteed to start.

**Contre :**
- Taric's ultimate, Cosmic Radiance, has a long delay before its effect. Try to quickly assess whether to disengage the fight or attempt to kill his allies before it goes off.
- Taric reduces his spell cooldowns by basic attacking enemies with Bravado. Try to kite him in teamfights and punish him for approaching the minion wave in lane.
