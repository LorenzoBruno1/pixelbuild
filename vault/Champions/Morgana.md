---
type: champion
id: Morgana
key: 25
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 6
magic: 8
difficulty: 1
---
# Morgana, the Fallen

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 172 apparitions : **93% de dégâts magiques**, soins 257/min, contrôle 2.1 s/min, encaisse 1260/min.
Tags : #AP · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 104 |
| Régén PV | 5.5 | 0.4 |
| Mana | 340 | 60 |
| Régén ressource | 11 | 0.4 |
| Armure | 25 | 4.2 |
| RM | 30 | 1.3 |
| AD | 56 | 0 |
| Vitesse d'attaque | 0.625 | 1.53% |
| Portée | 450 | |
| Vitesse | 335 | |

## Passif · Soul Siphon
Morgana drains spirit from her enemies, healing as she deals damage to champions, large minions, and medium and larger jungler monsters.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `HealPercent` 18

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dark Binding
Morgana binds an enemy in place with dark magic, forcing them to feel the pain they've caused and dealing magic damage.

**Infobulle** : Morgana hurls a blast of starfire that Roots the first enemy hit for {{ rootduration }} seconds and deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1250
- `TotalDamage` = 80 / 135 / 190 / 245 / 300 + 90% AP
- Valeurs : `Damage` 80 / 135 / 190 / 245 / 300 · `RootDuration` 2 / 2.25 / 2.5 / 2.75 / 3

### W · Tormented Shadow
Morgana casts a cursed shadow on an area, damaging enemies who dare stand in her dark circle. They receive magic damage over time, which increases the lower health they are.

**Infobulle** : Morgana ignites the ground for {{ wduration }} seconds, dealing {{ totalmindamage }} magic damage per second, increased by up to {{ totalmaxdamage }} based on the targets' missing Health.

This Ability's Cooldown is reduced by {{ cdrefundpercent*100 }}% every time Morgana is healed by Soul Siphon.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 900
- `TotalMinDamage` = 18 / 31 / 44 / 57 / 70 + BaseApRatio × AP
- Valeurs : `BaseDamage` 18 / 31 / 44 / 57 / 70 · `BaseAPRatio` 0.2 · `TickRate` 0.5 · `MissingHealthAmpPercent` 1 · `WDuration` 5 · `CDRefundPercent` 0.05 · `MonsterMod` 170

### E · Black Shield
Morgana anoints an ally with a protective barrier of starfire, which absorbs magical damage and disabling effects until it is broken.

**Infobulle** : Morgana grants an ally champion {{ totalshieldstrength }} Magic Shield for {{ shieldduration }} seconds. The shield prevents Disabling and Immobilizing effects until it breaks.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 23.5 / 21 / 18.5 / 16 s
- **Coût** : 80
- **Portée** : 800
- `TotalShieldStrength` = 100 / 155 / 210 / 265 / 320 + 70% AP
- Valeurs : `ShieldStrength` 100 / 155 / 210 / 265 / 320 · `ShieldDuration` 5

### R · Soul Shackles
Morgana unleashes the full force of her Celestial power as she unbinds her wings and hovers above the ground. She lashes chains of dark pain onto nearby enemy champions, gaining Move Speed. The chains slow and deal initial damage and, after a delay, stun those who are unable to break them.

**Infobulle** : Morgana chains herself to nearby enemy Champions, dealing {{ totaldamage }} magic damage and Slowing them by {{ slowpercent }}%. After {{ chainduration }} seconds, enemies unable to break the chains take an additional {{ totaldamage }} magic damage and are Stunned for {{ stunduration }} seconds.

While casting this Ability, Morgana gains {{ hastepercent }}% Move Speed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 625
- `TotalDamage` = 200 / 275 / 350 + 80% AP
- Valeurs : `Damage` 200 / 275 / 350 · `ChainDuration` 3 · `StunDuration` 1.5 / 1.75 / 2 · `SlowPercent` 20 · `HastePercent` 20 / 40 / 60

## Builds observés (haut niveau)
Source : 100 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 83 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Rylai's Crystal Scepter]] | 16 | 19% | 50% |
| 1er objet : [[Imperial Mandate]] | 12 | 14% | 58% |
| 1er objet : [[Blackfire Torch]] | 11 | 13% | 55% |
| Core : [[Liandry's Torment]] → [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] | 3 | 4% | 100% |
| Core : [[Rylai's Crystal Scepter]] → [[Zhonya's Hourglass]] → [[Imperial Mandate]] | 2 | 2% | 50% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 2 | 2% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 65 | 78% | 55% |
| Bottes : [[Boots of Swiftness]] | 6 | 7% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 5 | 6% | 20% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 41 | 49% | 54% |
| Départ : [[Health Potion]] + [[Health Potion]] | 14 | 17% | 57% |
| Sorts : Flash + Heal | 49 | 59% | 59% |
| Sorts : Exhaust + Flash | 18 | 22% | 56% |
| Compétences : Q>E>W (QEWQQRQEQERE) | 29 | 35% | 66% |
| Compétences : Q>W>E (QEWQQRQWQWR) | 28 | 34% | 39% |
| Runes : [[Glacial Augment]] · [[Cash Back]] · [[Biscuit Delivery]] · [[Cosmic Insight]] / [[Manaflow Band]] · [[Transcendence]] · Adaptive Force, Adaptive Force, Health Scaling | 13 | 16% | 38% |
| Runes : [[Arcane Comet]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Cheap Shot]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 9 | 11% | 56% |

**Objets les plus achetés** : [[Zhonya's Hourglass]] 45% (51% V) · [[Rylai's Crystal Scepter]] 39% (62% V) · [[Imperial Mandate]] 22% (61% V) · [[Liandry's Torment]] 19% (62% V) · [[Knight's Vow]] 14% (67% V) · [[Blackfire Torch]] 13% (55% V) · [[Locket of the Iron Solari]] 11% (67% V) · [[Shurelya's Battlesong]] 8% (43% V) · [[Redemption]] 7% (67% V) · [[Bandlepipes]] 2% (100% V) · [[Mikael's Blessing]] 2% (0% V) · [[Echoes of Helia]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rylai's Crystal Scepter]] si ≥ 2 tanks ennemis : vs tanks, 21 parties, 52% V, ×1.9 plus souvent
- [[Rylai's Crystal Scepter]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 64% V, ×1.5 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Karma]] 25% (8) · [[Thresh]] 38% (8) · [[Nautilus]] 33% (6) · [[Leona]] 67% (6) · [[Blitzcrank]] 50% (6) · [[Rakan]] 60% (5) · [[Alistar]] 100% (4) · [[Braum]] 67% (3) · [[Zoe]] 67% (3) · [[Seraphine]] 67% (3)

### Jungle : 17 parties · 29% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Blackfire Torch]] | 14 | 82% | 29% |
| 1er objet : [[Liandry's Torment]] | 3 | 18% | 33% |
| Core : [[Blackfire Torch]] → [[Zhonya's Hourglass]] → [[Imperial Mandate]] | 2 | 12% | 0% |
| Core : [[Blackfire Torch]] → [[Rylai's Crystal Scepter]] → [[Liandry's Torment]] | 2 | 12% | 50% |
| Core : [[Blackfire Torch]] → [[Cryptbloom]] → [[Zhonya's Hourglass]] | 2 | 12% | 50% |
| Bottes : [[Ionian Boots of Lucidity]] | 10 | 59% | 30% |
| Bottes : [[Sorcerer's Shoes]] | 4 | 24% | 25% |
| Bottes : [[Mercury's Treads]] | 1 | 6% | 0% |
| Départ : [[Scorchclaw Pup]] | 4 | 24% | 25% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 4 | 24% | 50% |
| Sorts : Flash + Smite | 17 | 100% | 29% |
| Compétences : W>Q>E (WQWEWRWQWQRQQEER) | 17 | 100% | 29% |
| Runes : [[Stormraider's Surge]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Cosmic Insight]] · [[Magical Footwear]] · Ability Haste, Move Speed, Health Scaling | 4 | 24% | 25% |
| Runes : [[Arcane Comet]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Gathering Storm]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 1 | 6% | 0% |

**Objets les plus achetés** : [[Blackfire Torch]] 82% (29% V) · [[Zhonya's Hourglass]] 47% (38% V) · [[Liandry's Torment]] 47% (38% V) · [[Cryptbloom]] 24% (25% V) · [[Bloodletter's Curse]] 18% (33% V) · [[Rylai's Crystal Scepter]] 18% (67% V) · [[Imperial Mandate]] 12% (0% V) · [[Shadowflame]] 12% (0% V) · [[Banshee's Veil]] 12% (50% V) · [[Cosmic Drive]] 6% (0% V) · [[Morellonomicon]] 6% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Blackfire Torch]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 27% V, ×2.0 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Ambessa]] 0% (3)

## Conseils
**Avec :**
- Shrewd use of Black Shield can determine the outcome of team fights.
- Items that provide survivability allow Morgana to become extremely difficult to kill in conjunction with Black Shield and Soul Shackles.
- Tormented Shadow is an excellent farming tool if you're by yourself in a lane.

**Contre :**
- Tormented Shadow deals tons of damage to units missing large amounts of Health. When low on Health, be wary of Morgana's attempts to trap you within its reach.
- Morgana often needs to land Dark Binding to setup her other attacks. Use your minions as shields against Dark Binding.
- Black Shield makes Morgana immune to disabling effects, but can be broken with magic damage.
