---
type: champion
id: Elise
key: 60
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 6
defense: 5
magic: 7
difficulty: 9
---
# Elise, the Spider Queen

Classes : [[Classe Assassin]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 439 apparitions : **91% de dégâts magiques**, soins 313/min, contrôle 1.0 s/min, encaisse 1275/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 109 |
| Régén PV | 5.5 | 0.6 |
| Mana | 324 | 50 |
| Régén ressource | 6 | 0.8 |
| Armure | 30 | 4.5 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.625 | 1.75% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Spider Queen
Human Form: When Elise's abilities hit an enemy, she gains a dormant Spiderling.

Spider Form: Basic attacks deal bonus magic damage and restore health to Elise.

- **Portée** : 0
- `{38943004}` = ByCharLevelBreakpoints
- Valeurs : `SpiderlingAPRatio` 0.15 · `SpiderlingAoEReduction` 0.75

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Neurotoxin / Venomous Bite
Human Form: Deals damage based upon how high the target's Health is.

Spider Form: Lunges at an enemy and deals damage based upon how low their Health is.

**Infobulle** : Human Form: Elise injects neurotoxin, dealing {{ basedamage }} plus {{ humanpercenthealth }} current Health magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 615
- `HumanPercentHealth` = 4 + 3% AP
- `MonsterDamageCapCalc` = 65 / 85 / 105 / 125 / 145 + 90% AP
- Valeurs : `BaseDamage` 40 / 70 / 100 / 130 / 160 · `MonsterCapDamage` 65 / 85 / 105 / 125 / 145 · `APRatio` 0.03 · `TargetHPDamage` 4 · `SpiderBaseDamage` 50 / 80 / 110 / 140 / 170

### W · Volatile Spiderling / Skittering Frenzy
Human Form: Releases a venom-gorged Spiderling that explodes when it nears a target.

Spider Form: Elise and her Spiderlings gain Attack Speed.

**Infobulle** : Human Form: Elise summons an explosive spider that moves to a location and explodes when it nears an enemy or after 3 seconds. The spider deals {{ spell.elisehumanw:totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 950
- `TotalDamage` = 60 / 100 / 140 / 180 / 220 + 75% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220 · `APRatio` 0.75 · `TimeToExplode` 3 · `ExplosionSize` 275

### E · Cocoon / Rappel
Human Form: Stuns the first enemy unit hit and reveals them if they are not stealthed.

Spider Form: Elise and her Spiderlings ascend into the air and then descend upon target enemy. After descending on an enemy target, Elise's bonus damage and healing from Spider Queen is increased.

**Infobulle** : Human Form: Elise fires a cocoon, Stunning and revealing the first enemy hit for {{ totalstunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50
- **Portée** : 1075
- `TotalStunDuration` = 1.6 / 1.8 / 2 / 2.2 / 2.4
- Valeurs : `BaseStunDuration` 1.6 / 1.8 / 2 / 2.2 / 2.4 · `VisionRadius` 250 · `RappelCooldown` 22 / 21 / 20 / 19 / 18 · `RappelDamageAmp` 40 / 55 / 70 / 85 / 100

### R · Spider Form
Transforms into a menacing spider, reducing her attack range in exchange for Move Speed, new abilities, and a Spiderling swarm that will attack her foes.

**Infobulle** : Human Form: Elise transforms into a menacing spider, becoming melee, gaining access to Spider Form Abilities and summons all dormant Spiderlings.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Portée** : 20
- `PassiveTotalDamage` = 14 / 24 / 34 + 15% AP
- `PassiveTotalHealing` = 6 / 8 / 10 + 8% AP
- `SpiderlingTotalDamage` = 10 / 20 / 30 + 15% AP
- Valeurs : `PassiveBonusDamage` 14 / 24 / 34 · `PassiveHealing` 6 / 8 / 10 · `PassiveMSOnHit` 0.1 · `BaseSpiderlingsStored` 2 / 3 / 4 · `SpiderlingBaseDamage` 10 / 20 / 30 · `SpiderlingAPRatio` 0.15 · `SpiderlingBonusResist` 0 / 20 / 40 · `SpiderlingArmor` 30 / 50 / 70 · `SpiderlingsStoredCap` 20 · `SpiderlingMagicResist` 50 / 70 / 90

## Builds observés (haut niveau)
Source : 348 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Elise Jungle]] : 199 parties · 50% de victoires · 1er objet [[Lich Bane]]
- [[Elise Support]] : 135 parties · 49% de victoires · 1er objet [[Stormsurge]]
- [[Elise Top]] : 14 parties · 57% de victoires · 1er objet [[Lich Bane]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Spider Form is most effective at finishing off enemies with low health; Human Form's Neurotoxin does more damage to healthy foes. 
- When in Spider Form, Spiderlings will attack the target that Elise uses Venomous Bite on. 
- Elise's Spider Form and Spider Form abilities do not cost mana and can be prioritized when you are trying to conserve mana.

**Contre :**
- Elise's Spider Form is more dangerous when you are at low health, and her Human Form more potent when you are at high health.
- Rappel will only move Elise straight up and down unless she can descend upon an enemy unit.
- Rappel has a long cooldown. Elise is vulnerable after she has used it.
