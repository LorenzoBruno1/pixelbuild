---
type: champion
id: Vex
key: 711
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 0
defense: 0
magic: 0
difficulty: 0
---
# Vex, the Gloomist

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 149 apparitions : **93% de dégâts magiques**, soins 91/min, contrôle 1.1 s/min, encaisse 1157/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 104 |
| Régén PV | 6.5 | 0.6 |
| Mana | 490 | 32 |
| Régén ressource | 6 | 0.8 |
| Armure | 23 | 4.45 |
| RM | 28 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.669 | 1% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Doom 'n Gloom
Vex periodically becomes empowered, causing her next basic Ability to fear enemies and interrupt dashes. Whenever a nearby enemy dashes, Vex applies a mark that can be consumed for bonus damage that also reduces the cooldown of her empowered state.

- **Cooldown** : 0 s
- **Portée** : 1600
- `GloomProcCalc` = 40→150 (niv. 1→18) + 25% AP
- `FearDuration` = ByCharLevelBreakpoints
- `{c21c264c}` = 25000
- `DoomCD` = ByCharLevelBreakpoints
- `GloomMinionMod` = ByCharLevelBreakpoints
- Valeurs : `GloomDuration` 6 · `MaxDoomCD` 15 · `DashListenerRange` 1600 · `DashLockoutTime` 0.5 · `GloomCDChamp` 0.25 · `GloomCDNonChamp` 0.1 · `FearSlowPercentMax` 0.99 · `FearedMinionSpeed` 25 · `EFearedMinionSpeed` 5 · `FearSlowPercentMin` 0.6 · `RangeOfMaxFearSlow` 800 · `RangeOfMinFearSlow` 250 · `APRatio` 0.25

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Mistral Bolt
Launch a damaging missile that accelerates mid-flight.

**Infobulle** : Vex launches a wave of mist that deals {{ qdamagecalc }} magic damage. After a delay, the wave becomes smaller and faster.

Consumes Gloom on enemies hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 1200
- `QDamageCalc` = 70 / 115 / 160 / 205 / 250 + 70% AP
- `{7b4a4737}` = 70 / 115 / 160 / 205 / 250 + 50% AP
- Valeurs : `BaseDamage` 70 / 115 / 160 / 205 / 250 · `APRatio` 0.7

### W · Personal Space
Gain a shield and damage nearby enemies.

**Infobulle** : Vex gains {{ shieldcalc }} Shield for {{ shieldduration }} seconds and emits a shockwave that deals {{ wdamagecalc }} magic damage.

Consumes Gloom on enemies hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 75
- **Portée** : 475
- `ShieldCalc` = 50 / 75 / 100 / 125 / 150 + 75% AP
- `WDamageCalc` = 80 / 120 / 160 / 200 / 240 + 30% AP
- Valeurs : `ShieldAmount` 50 / 75 / 100 / 125 / 150 · `BaseDamage` 80 / 120 / 160 / 200 / 240 · `ShieldDuration` 2.5 · `AOERadius` 475 · `BonusAOERadiusVsDashes` 75 · `DamageAPRatio` 0.3

### E · Looming Darkness
Summon a damaging and slowing zone that applies Gloom to enemies.

**Infobulle** : Vex commands Shadow to fly to a location, increasing in size as it travels. Upon arriving, it deals {{ edamagecalc }} magic damage and Slows by {{ slowamount*100 }}% for {{ slowduration }} seconds.

Killing an enemy with this ability reduces Doom'n Gloom's Cooldown by {{ gloomcdnonchamptooltip*100 }}%.

Applies Gloom to enemies hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 s
- **Coût** : 70 / 80 / 90 / 100 / 110
- **Portée** : 800
- `EDamageCalc` = 50 / 70 / 90 / 110 / 130 + 40% / 45% / 50% / 55% / 60% AP
- Valeurs : `BaseDamage` 50 / 70 / 90 / 110 / 130 · `SlowAmount` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `SlowDuration` 2 · `StartingRadius` 200 · `RadiusGrowthRate` 13 · `APRatio` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `MaxRadius` 300 · `GloomCDChampTooltip` 0.25 · `GloomCDNonChampTooltip` 0.1

### R · Shadow Surge
Fire a missile that marks an enemy champion.  Recast to dash to them and deal damage.

**Infobulle** : Shadow excitedly surges forward, dealing {{ spell.vexr:rdamagecalc }} magic damage and marking the first enemy champion hit for 4 seconds.

Recast: Dash to the marked champion, dealing {{ spell.vexr:recastdamagecalc }} magic damage on arrival.

If the marked champion dies within {{ spell.vexr:takedownwindow }} seconds of taking damage from this Ability, its Cooldown is temporarily reset.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Coût** : 100
- **Portée** : 2000 / 2500 / 3000
- `RDamageCalc` = 75 / 125 / 175 + 20% AP
- `RecastDamageCalc` = 150 / 250 / 350 + 50% AP
- Valeurs : `BaseDamage` 75 / 125 / 175 · `RecastDamage` 150 / 250 / 350 · `R2Duration` 4 · `TakedownWindow` 8 · `ResetWindow` 12

## Builds observés (haut niveau)
Source : 89 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 89 parties · 45% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Luden's Echo]] | 56 | 63% | 46% |
| 1er objet : [[Blackfire Torch]] | 24 | 27% | 50% |
| 1er objet : [[Stormsurge]] | 8 | 9% | 25% |
| Core : [[Luden's Echo]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 13 | 15% | 46% |
| Core : [[Luden's Echo]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 4 | 4% | 75% |
| Core : [[Luden's Echo]] → [[Void Staff]] → [[Stormsurge]] | 2 | 2% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 70 | 79% | 39% |
| Bottes : [[Ionian Boots of Lucidity]] | 8 | 9% | 62% |
| Bottes : [[Mercury's Treads]] | 6 | 7% | 83% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 46 | 52% | 56% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 42 | 47% | 33% |
| Sorts : Flash + Ignite | 59 | 66% | 49% |
| Sorts : Flash + Teleport | 28 | 32% | 39% |
| Compétences : Q>W>E (EQWQQRQWQWRWWE) | 84 | 94% | 45% |
| Compétences : Q>E>W (EQWEQRQQQERE) | 3 | 3% | 67% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Manaflow Band]] · [[Transcendence]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 16% | 7% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Legend Haste]] · [[Cut Down]] · Attack Speed, Adaptive Force, Health | 6 | 7% | 50% |

**Objets les plus achetés** : [[Shadowflame]] 64% (46% V) · [[Luden's Echo]] 63% (46% V) · [[Zhonya's Hourglass]] 28% (44% V) · [[Blackfire Torch]] 27% (50% V) · [[Stormsurge]] 24% (33% V) · [[Rabadon's Deathcap]] 19% (65% V) · [[Void Staff]] 10% (44% V) · [[Hextech Rocketbelt]] 8% (86% V) · [[Cryptbloom]] 4% (75% V) · [[Liandry's Torment]] 3% (67% V) · [[Banshee's Veil]] 3% (100% V) · [[Bloodletter's Curse]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Stormsurge]] si ≥ 3 AD ennemis : vs physical damage, 14 parties, 36% V, ×1.7 plus souvent, **acheté en 1er**
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 16 parties, 50% V, ×1.5 plus souvent

**Face à (même poste)** : [[LeBlanc]] 17% (6) · [[Yone]] 60% (5) · [[Sylas]] 50% (4) · [[Twisted Fate]] 50% (4) · [[Anivia]] 50% (4) · [[Locke]] 100% (4) · [[Ekko]] 25% (4) · [[Syndra]] 67% (3) · [[Lux]] 67% (3) · [[Ahri]] 33% (3)

## Conseils
**Avec :**
-

**Contre :**
-
