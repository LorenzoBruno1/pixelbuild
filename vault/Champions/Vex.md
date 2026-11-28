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

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1634 apparitions : **94% de dégâts magiques**, soins 97/min, contrôle 1.1 s/min, encaisse 1227/min.
Profils : [[Profil AP]]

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
Source : 1175 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Vex Mid]] : 1041 parties · 52% de victoires · 1er objet [[Luden's Echo]]
- [[Vex Top]] : 62 parties · 52% de victoires · 1er objet [[Luden's Echo]]
- [[Vex Support]] : 59 parties · 52% de victoires · 1er objet [[Luden's Echo]]
- [[Vex ADC]] : 13 parties · 77% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
-

**Contre :**
-
