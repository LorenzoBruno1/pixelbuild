---
type: champion
id: Ivern
key: 427
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 3
defense: 5
magic: 7
difficulty: 7
---
# Ivern, the Green Father

Classes : [[Classe Support]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 304 apparitions : **70% de dégâts magiques**, soins 195/min, contrôle 1.8 s/min, encaisse 1042/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 99 |
| Régén PV | 7 | 0.85 |
| Mana | 450 | 60 |
| Régén ressource | 6 | 0.75 |
| Armure | 27 | 4.7 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.644 | 3.4% |
| Portée | 475 | |
| Vitesse | 330 | |

## Passif · Friend of the Forest
Ivern cannot attack or be attacked by non-epic monsters. Ivern can create magical groves on jungle camps which grow over time. When the grove is fully grown, Ivern may free the monsters to receive gold and experience.

- **Portée** : 0
- `HarvestDuration` = ByCharLevelBreakpoints
- `HealthCostPercent` = ByCharLevelBreakpoints
- `{c6433908}` = ByCharLevelBreakpoints
- Valeurs : `LevelForBuffShare` 5 · `PickupDuration` 60 · `KrugExperience` 58 · `KrugGold` 84 · `ModeSpeedOverride` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rootcaller
Ivern conjures a vine, dealing damage and rooting enemy targets hit. Ivern's allies can dash to the rooted target.

**Infobulle** : Ivern conjures a vine dealing {{ totaldamage }} magic damage and Rooting the first enemy hit for {{ rootduration }} seconds. Allies that Attack a Rooted enemy dash into Attack Range. 

Recast: Ivern dashes directly onto the Rooted enemy.

Hitting non-epic monsters reduces Rootcaller's cooldown by 50%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 1125
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 70% AP
- Valeurs : `DashSpeed` 1500 · `BaseDamage` 80 / 125 / 170 / 215 / 260 · `RootDuration` 1.6 / 1.7 / 1.8 / 1.9 / 2 · `APRatio` 0.7

### W · Brushmaker
In brush, Ivern and his nearby allies attacks deal bonus magic damage. Ivern can activate this ability to create a patch of brush.

**Infobulle** : Passive: While in brush and for {{ buffduration }} seconds after leaving, Ivern's Attacks deal an additional {{ totaldamage }} magic damage. Nearby allies will gain this effect for {{ allybuffduration }} seconds and deal {{ totalallydamage }} magic damage.

Active: Ivern grows a patch of Brush, revealing the area for {{ revealduration }} seconds. The Brush persists until Ivern's team loses vision within it, or up to {{ maxbrushduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 30
- **Portée** : 1150
- `TotalDamage` = 20 / 27.5 / 35 / 42.5 / 50 + 20% AP
- `TotalAllyDamage` = 10 / 15 / 20 / 25 / 30 + 10% AP
- Valeurs : `BuffDuration` 3 · `AllyBuffDuration` 1.5 · `BaseDamage` 20 / 27.5 / 35 / 42.5 / 50 · `AllyBaseDamage` 10 / 15 / 20 / 25 / 30 · `RevealDuration` 8 · `MaxBrushDuration` 45 · `BrushRadius` 190 · `BrushSpacing` 90

### E · Triggerseed
Ivern places a shield on an ally which explodes after a short duration slowing and damaging enemies. The shield refreshes if it hits no enemies.

**Infobulle** : Ivern grants {{ totalshield }} Shield to an ally champion or Daisy. After {{ shieldduration }} seconds, it bursts, dealing {{ totaldamage }} magic damage and Slowing enemies by {{ slowamount*100 }}% for {{ slowduration }} seconds.

If Triggerseed detonates and no enemy champions are hit while the shield still persists, the ally will be shielded for {{ totalshield }} for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 70
- **Portée** : 750
- `TotalShield` = 75 / 115 / 155 / 195 / 235 + 50% AP
- `TotalDamage` = 70 / 90 / 110 / 130 / 150 + 80% AP
- Valeurs : `BaseShield` 75 / 115 / 155 / 195 / 235 · `ShieldAPRatio` 0.5 · `BaseDamage` 70 / 90 / 110 / 130 / 150 · `DamageAPRatio` 0.8 · `SlowAmount` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `SlowDuration` 2 · `ShieldDuration` 2

### R · Daisy!
Ivern summons his Sentinel friend Daisy to fight with him. Re-cast command Daisy to attack or move.

**Infobulle** : Ivern summons his sentinel friend Daisy to leap into the fray for {{ daisyduration }} seconds.

Daisy, Slam!: Daisy's 3rd consecutive Attack on the same champion or epic monster will launch a shockwave, dealing {{ totalshockwavedamage }} magic damage to all enemies hit as well as Knocking Up for {{ shockwaveccduration }} second. This effect can only occur once every {{ shockwavecd }} seconds.

Recast: Instruct Daisy to Attack or move.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 130 / 120 s
- **Coût** : 100
- **Portée** : 600
- `TotalBonusResists` = ByCharLevelBreakpoints
- `TotalDaisyHP` = ByCharLevelBreakpoints + 50% AP
- `TotalDaisyAD` = 70 / 100 / 130 + 15% AP
- `TotalShockwaveDamage` = 90 / 140 / 190 + 50% AP
- Valeurs : `SpawnBuffDuration` 5 · `MSOnSpawn` 40 · `DROnSpawn` 25 · `DaisyAS` 30 / 45 / 60 · `DaisyAD` 70 / 100 / 130 · `DaisyAoeDR` 25 · `DaisyDuration` 45 · `ShockwaveBaseDamage` 90 / 140 / 190 · `ShockwaveCCDuration` 1 · `ShockwaveCD` 3

## Builds observés (haut niveau)
Source : 248 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Ivern Jungle]] : 174 parties · 55% de victoires · 1er objet [[Malignance]]
- [[Ivern Top]] : 61 parties · 46% de victoires · 1er objet [[Nashor's Tooth]]
- [[Ivern Support]] : 13 parties · 54% de victoires · 1er objet [[Ardent Censer]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Try to help allies follow up a good Rootcaller hit with Triggerseed!
- Use Brushmaker to set up future ambush spots!
- Daisy can block skillshots and slow down enemies. Use her to peel for your teammates!

**Contre :**
- Ivern can be deceptively slippery. Be careful chasing him too far.
- Ivern's brush has a long duration. Watch out for ambushes!
- Be careful when fighting Ivern alone if he has Daisy ready to help!
