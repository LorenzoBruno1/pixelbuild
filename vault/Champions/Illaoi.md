---
type: champion
id: Illaoi
key: 420
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 8
defense: 6
magic: 3
difficulty: 4
---
# Illaoi, the Kraken Priestess

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1593 apparitions : **3% de dégâts magiques**, soins 372/min, contrôle 0.3 s/min, encaisse 2690/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 656 | 115 |
| Régén PV | 9.5 | 0.8 |
| Mana | 350 | 50 |
| Régén ressource | 7.5 | 0.75 |
| Armure | 35 | 5 |
| RM | 32 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Prophet of an Elder God
Illaoi and the Vessels she creates spawn Tentacles on nearby impassible terrain. Tentacles swing at spirits, Vessels, and victims of Illaoi's Harsh lesson. Tentacles deal physical damage to enemies hit, and will heal Illaoi if they damage a champion.

- `SpawnCD` = 18→7 (niv. 1→18)
- Valeurs : `MissingHPPercentHeal` 0.05 · `TentacleDisabledLifetime` 30 · `SpawnRadius` 1200 · `SpawnDensity` 1000 · `PassiveTentacleLength` 925 · `PassiveTentacleWidth` 200

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Tentacle Smash
Increases the damage dealt by Tentacles. When activated, Illaoi smashes down a Tentacle that deals physical damage.

**Infobulle** : Passive: Slam damage is increased by {{ spell.illaoiq:tentacledamageamp*100 }}% (currently {{ spell.illaoiq:tentacledamagetotal }} physical damage).

Active: Illaoi swings her idol, causing a Tentacle to Slam forward.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 850
- `TentacleDamageTotal` = 9→180 (niv. 1→18) + 110% AD + 40% AP
- `DamageIncreaseTooltip` = 9→162 (niv. 1→18) + 110% AD + 40% AP
- Valeurs : `TentacleDamageAmp` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `TotalADRatio` 1.1 · `APRatio` 0.4 · `TentacleLength` 800 · `TentacleWidth` 200

### W · Harsh Lesson
Illaoi leaps to her target, dealing physical damage and causing nearby Tentacles to also swing at the target.

**Infobulle** : Illaoi's next Attack causes her to leap at the target, dealing an additional {{ healthpercenttotal }} max Health physical damage. When she strikes, nearby Tentacles will Slam at the target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 30
- **Portée** : 400
- `HealthPercentTotal` = 3 / 3.5 / 4 / 4.5 / 5 + 3.5% AD
- `DashSpeed` = 600 + 100% Crit
- Valeurs : `WMinDamage` 20 / 30 / 40 / 50 / 60 · `HealthPercentDamage` 3 / 3.5 / 4 / 4.5 / 5 · `HealthDamageADRatio` 0.035 · `CooldownDuringR` 2 · `MonsterDamageCap` 300 · `BuffDuration` 6 · `DashSpeedBonus` 600

### E · Test of Spirit
Illaoi rips the spirit from a foe's body, forcing it to stand before her. Spirits echo a percentage of the damage they take to the original target. If killed, or if the target gets too far from the spirit, the target will become a Vessel and begin spawning Tentacles.

**Infobulle** : Illaoi pulls the spirit from an enemy champion for {{ spiritduration }} seconds. The spirit can be damaged like a champion, with {{ echopercent }} of that damage echoing to its owner.

If the spirit dies or the target leaves its range, the target becomes marked for {{ vesselduration }} seconds and is Slowed by {{ slowamount*100 }}% for {{ slowduration }} seconds. Marked enemies spawn Tentacles if possible.

Tentacles will automatically Slam at spirits and marked enemies once every {{ timebetweenvesseltentacleslams }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 35 / 40 / 45 / 50 / 55
- **Portée** : 900
- `TimeBetweenVesselTentacleSlams` = ByCharLevelBreakpoints
- `EchoPercent` = 0.25 / 0.3 / 0.35 / 0.4 / 0.45 + 0.08% AD
- `{87aff6dd}` = ByCharLevelBreakpoints
- Valeurs : `BaseDamageTransferPercent` 0.25 / 0.3 / 0.35 / 0.4 / 0.45 · `VesselDuration` 4 · `SpiritDuration` 7 · `SlowDuration` 1.5 · `SlowAmount` 0.8 · `EchoTADScalar` 0.0008 · `GraceBeforeDormantAfterELand` 1.5 · `Density` 700 · `SpiritLeashRange` 1500

### R · Leap of Faith
Illaoi smashes her idol into the ground, dealing physical damage to nearby enemies. A Tentacle spawns for each enemy champion hit.

**Infobulle** : Illaoi smashes her idol into the ground, dealing {{ damagecalc }} physical damage to nearby enemies and spawning a Tentacle for each enemy champion hit.

For the next {{ duration }} seconds, Tentacles are untargetable and Slam 50% faster, and Harsh Lesson has a {{ spell.illaoiw:cooldownduringr }} second cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 95 / 70 s
- **Coût** : 100
- **Portée** : 450
- `DamageCalc` = 150 / 250 / 350 + 50% bonus AD
- Valeurs : `BaseDamage` 150 / 250 / 350 · `BuffRadius` 500 · `Duration` 8

## Builds observés (haut niveau)
Source : 1140 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Illaoi Top]] : 1086 parties · 52% de victoires · 1er objet [[Black Cleaver]]
- [[Illaoi Mid]] : 43 parties · 44% de victoires · 1er objet [[Black Cleaver]]
- [[Illaoi Support]] : 11 parties · 27% de victoires · 1er objet [[Iceborn Gauntlet]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Tentacles are an immense source of power. Don't fight without them.
- Spirits inherit their target's current health. If making a 
- Vessel
-  is your goal, try whittling your opponent's health down a bit first to make killing the spirit easier.
- Leap of Faith is best used to follow-up a strong engage or when being engaged upon. Be careful about being the first one into a fight.

**Contre :**
- Killing Tentacles whenever possible will make it much easier to win a fight against Illaoi.
- When your spirit gets pulled out, fight back if you can. Dealing damage to Illaoi reduces the spirit's duration.
- Avoid grouping up for Leap of Faith to reduce the number of Tentacles available to Illaoi.
