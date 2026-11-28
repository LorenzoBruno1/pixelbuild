---
type: champion
id: Seraphine
key: 147
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer]
resource: Mana
attack: 0
defense: 0
magic: 0
difficulty: 0
---
# Seraphine, the Starry-Eyed Songstress

Classes : [[Classe Support]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3991 apparitions : **90% de dégâts magiques**, soins 391/min, contrôle 1.2 s/min, encaisse 1068/min.
Profils : [[Profil AP]] · [[Profil Healer]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 570 | 95 |
| Régén PV | 6.5 | 0.6 |
| Mana | 360 | 40 |
| Régén ressource | 11.5 | 0.95 |
| Armure | 26 | 4.2 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.669 | 2% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Stage Presence
Every third basic spell will cast twice from Seraphine. Additionally, casting spells near allies grants her bonus magic damage and range on her next basic attack.

- **Portée** : 800
- `AutoDamage` = 4→25 (niv. 1→18) + 4% AP
- Valeurs : `EchoCastDelay` 0.01 · `AutoAPRatio` 0.075 · `MaxNotes` 4 · `AllyNoteDamagePercent` 0.25 · `NoteDuration` 6 · `BonusAARange` 25 · `DelayBetweenNoteCasts` 0.075 · `NoteRadius` 100 · `DelayBetweenNoteCastsDecayRate` 0.95 · `MinionDamageMultiplier` 1 · `NoteAPRatio` 0.04

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · High Note
Seraphine deals damage in an area.

**Infobulle** : Seraphine projects a pure note, dealing {{ explosiondamage }} magic damage, increased against champions and monsters by the target's missing Health percentage up to {{ totalempowereddamage }} damage below {{ executethreshold*100 }}% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 900
- `ExplosionDamage` = 60 / 85 / 110 / 135 / 160 + 40% AP
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `APRatio` 0.4 · `ExecuteThreshold` 0.25 · `DamageAmp` 75

### W · Surround Sound
Seraphine Shields and Hastes nearby allies. If she is already Shielded she will Heal nearby allies as well.

**Infobulle** : Seraphine spurs her nearby allied champions in song, granting them {{ hastevalueallies }} Move Speed, herself {{ wmsbonustotal }} decaying Move Speed and both {{ shieldvalueseraphine }} Shield for {{ shieldduration }} seconds.

If Seraphine is already Shielded, she calls out to her allies to join her, restoring {{ wmissinghpheal }}% missing Health to them after a {{ whealsplitdelay }} second delay.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 800
- `TotalShieldStrength` = 60 / 80 / 100 / 120 / 140 + 20% AP
- `WMSBonusTotal` = 0.2 + 0.02% AP
- `WMissingHPHeal` = 8 / 10 / 12 / 14 / 16
- Valeurs : `ShieldDuration` 2.5 · `ShieldStrength` 60 / 80 / 100 / 120 / 140 · `ShieldAPRatio` 0.2 · `WMSBonus` 0.2 · `WMSBonusAPRatio` 0.0002 · `HasteValueForAllies` 0.4 · `WMissingHPBase` 8 / 10 / 12 / 14 / 16 · `WHealSplitDelay` 2.5 · `ShieldAmpForSeraphine` 1

### E · Beat Drop
Seraphine deals damage and impairs the movement of enemies in a line.

**Infobulle** : Seraphine unleashes a heavy soundwave, dealing {{ finaldamage }} magic damage to enemies in a line and Slowing them by {{ slowvalue }}% for {{ slowduration }} seconds.

Enemies that are already Slowed are Rooted instead, and Immobilized enemies are Stunned.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10.5 / 10 / 9.5 / 9 s
- **Coût** : 60
- **Portée** : 1300
- `FinalDamage` = 70 / 100 / 130 / 160 / 190 + 50% AP
- Valeurs : `BaseDamage` 70 / 100 / 130 / 160 / 190 · `APRatio` 0.5 · `SlowValue` 99 · `SlowDuration` 1.1 / 1.2 / 1.3 / 1.4 / 1.5 · `MinionDamageMod` 0.7

### R · Encore
Seraphine deals damage and charms enemies hit, refreshing the range with every allied or enemy champion hit.

**Infobulle** : Seraphine takes the stage, projecting a captivating force that Charms for {{ rchannelduration }} seconds and deals {{ r1totaldamage }} magic damage.

Any champions struck (including allies) become part of the performance, extending the range of this Ability. Allied champions gain maximum Notes.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 140 / 120 s
- **Coût** : 100
- `R1TotalDamage` = 150 / 200 / 250 + 40% AP
- Valeurs : `RChannelDuration` 1.25 / 1.5 / 1.75 · `R1BaseDamage` 150 / 200 / 250 · `R1APRatio` 0.4 · `RRange` 1200 · `RMinSlow` -0.4 · `RMaxSlow` -0.99

## Builds observés (haut niveau)
Source : 2610 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Seraphine Support]] : 2417 parties · 50% de victoires · 1er objet [[Echoes of Helia]]
- [[Seraphine ADC]] : 137 parties · 47% de victoires · 1er objet [[Blackfire Torch]]
- [[Seraphine Mid]] : 56 parties · 50% de victoires · 1er objet [[Blackfire Torch]]

## Conseils
**Avec :**
-

**Contre :**
-
