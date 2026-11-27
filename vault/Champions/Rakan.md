---
type: champion
id: Rakan
key: 497
patch: "16.23.1"
classes: [Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 4
magic: 8
difficulty: 5
---
# Rakan, The Charmer

Classes : [[Support]]

## Profil mesuré en partie
Mesuré sur 388 apparitions : **75% de dégâts magiques**, soins 389/min, contrôle 1.2 s/min, encaisse 1597/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 99 |
| Régén PV | 5 | 0.5 |
| Mana | 315 | 50 |
| Régén ressource | 8.75 | 0.5 |
| Armure | 30 | 4.9 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.635 | 3% |
| Portée | 300 | |
| Vitesse | 335 | |

## Passif · Fey Feathers
Rakan periodically gains a shield.

- **Cooldown** : 0 s
- **Portée** : 0
- `TotalShield` = 30→225 (niv. 1→18) + 95% AP
- `ShieldCooldown` = ByCharLevelBreakpoints
- Valeurs : `HitCooldown` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Gleaming Quill
Flings a magical feather that deals magic damage. Striking a champion or epic monster enables Rakan to heal his allies.

**Infobulle** : Rakan flings a magical feather that deals {{ totaldamage }} magic damage to the first enemy hit.

If the feather hits a champion or epic jungle monster, Rakan restores {{ totalheal }} Health to himself and nearby allies after {{ healdelay }} seconds or when he touches an allied champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 45
- **Portée** : 850
- `TotalDamage` = 70 / 115 / 160 / 205 / 250 + 70% AP
- `TotalHeal` = 40→210 (niv. 1→18) + 55% AP
- `{b88e1204}` = ProductOfSubParts
- Valeurs : `BaseDamage` 70 / 115 / 160 / 205 / 250 · `HealDelay` 3 · `BaseCDActual` 11 / 10 / 9 / 8 / 7 · `DamageAPRatio` 0.7 · `HealAPRatio` 0.55

### W · Grand Entrance
Dashes to a location, knocking up nearby enemies on arrival.

**Infobulle** : Rakan dashes, then spirals into the air, Knocking Up for {{ knockupduration }} second and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 600
- `TotalDamage` = 70 / 120 / 170 / 220 / 270 + 80% AP
- Valeurs : `BaseDashSpeed` 1700 · `BaseDamage` 70 / 120 / 170 / 220 / 270 · `KnockupDuration` 1

### E · Battle Dance
Flies to an allied champion granting them a shield. Can be re-cast for free for a short duration.

**Infobulle** : Rakan dashes to an allied champion, granting them {{ totalshield }} Shield for {{ duration }} seconds.

Rakan can Recast this Ability once within {{ recastwindow }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 650
- `TotalShield` = 50 / 75 / 100 / 125 / 150 + 70% AP
- Valeurs : `BaseShield` 50 / 75 / 100 / 125 / 150 · `RecastWindow` 5 · `Duration` 3 · `Cooldown` 20 / 18 / 16 / 14 / 12 · `BonusDashSpeed` 1150 · `XayahBonusDashSpeed` 1250

### R · The Quickness
Gains Move Speed, charming and dealing magic damage to enemies touched.

**Infobulle** : Rakan gains {{ initialcastspeed }}% Move Speed for {{ duration }} seconds. Rakan deals {{ totaldamagetooltip }} magic damage and Charms enemies for {{ charmduration }} second(s) the first time he touches them. The first champion touched grants Rakan {{ touchspeed }}% decaying Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 110 / 90 s
- **Coût** : 100
- **Portée** : 150
- `TotalDamageTooltip` = 100 / 200 / 300 + 50% AP
- Valeurs : `BaseDamage` 100 / 200 / 300 · `Duration` 4 · `CharmDuration` 1 / 1.25 / 1.5 · `BuffExtensionDuration` 0.25 · `InitialCastSpeed` 75 · `TouchSpeed` 150 · `TouchRadius` 150

## Builds observés (haut niveau)
Source : 266 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 266 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 160 | 60% | 51% |
| 1er objet : [[Locket of the Iron Solari]] | 50 | 19% | 54% |
| 1er objet : [[Knight's Vow]] | 19 | 7% | 53% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Locket of the Iron Solari]] | 19 | 7% | 53% |
| Core : [[Zeke's Convergence]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 4 | 2% | 75% |
| Core : [[Zeke's Convergence]] → [[Shurelya's Battlesong]] → [[Knight's Vow]] | 4 | 2% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 158 | 59% | 49% |
| Bottes : [[Mercury's Treads]] | 68 | 26% | 59% |
| Bottes : [[Plated Steelcaps]] | 14 | 5% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 109 | 41% | 47% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 67 | 25% | 52% |
| Sorts : Flash + Heal | 220 | 83% | 46% |
| Sorts : Flash + Ignite | 31 | 12% | 61% |
| Compétences : W>E>Q (WQEWWRWEWERE) | 187 | 70% | 55% |
| Compétences : W>Q>E (QWEWWRWEWQR) | 27 | 10% | 52% |
| Runes : [[Guardian]] · [[Font of Life]] · [[Bone Plating]] · [[Unflinching]] / [[Sixth Sense]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 22 | 8% | 64% |
| Runes : [[Unsealed Spellbook]] · [[Magical Footwear]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Deep Ward]] · [[Ultimate Hunter]] · Ability Haste, Move Speed, Health | 17 | 6% | 53% |

**Objets les plus achetés** : [[Zeke's Convergence]] 68% (51% V) · [[Locket of the Iron Solari]] 42% (54% V) · [[Knight's Vow]] 42% (54% V) · [[Mikael's Blessing]] 15% (61% V) · [[Shurelya's Battlesong]] 6% (53% V) · [[Bandlepipes]] 3% (56% V) · [[Redemption]] 3% (88% V) · [[Abyssal Mask]] 3% (86% V) · [[Hextech Rocketbelt]] 3% (57% V) · [[Imperial Mandate]] 2% (67% V) · [[Protoplasm Harness]] 2% (100% V) · [[Kaenic Rookern]] 1% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mikael's Blessing]] si ≥ 3 AP ennemis : vs magic damage, 21 parties, 71% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 14 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 43 parties, 58% V

**Face à (même poste)** : [[Alistar]] 46% (24) · [[Nautilus]] 65% (17) · [[Thresh]] 50% (16) · [[Lulu]] 33% (15) · [[Rell]] 38% (13) · [[Nami]] 67% (12) · [[Bard]] 58% (12) · [[Blitzcrank]] 27% (11) · [[Karma]] 64% (11) · [[Pyke]] 50% (10)

## Conseils
**Avec :**
- Rakan requires allies near him to make the most out of his tools.
- Rakan's dash speeds increase with his Move Speed. Use the extra speed to surprise your enemies!
- Danger is as fun as you let it be.

**Contre :**
- Rakan's movement abilities forecast their destination. Try to use this to your advantage.
- Champions with crowd control that can be applied quickly excel against Rakan.
- Catching Rakan with no allies around severely inhibits his mobility. Try to find him alone.
