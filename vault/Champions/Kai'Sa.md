---
type: champion
id: Kaisa
key: 145
patch: "16.23.1"
classes: [Marksman, Mage]
profile: []
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Kai'Sa, Daughter of the Void

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 11061 apparitions : **42% de dégâts magiques**, soins 171/min, contrôle 0.1 s/min, encaisse 1273/min.
Profils : -

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 102 |
| Régén PV | 4 | 0.55 |
| Mana | 345 | 40 |
| Régén ressource | 8.2 | 0.7 |
| Armure | 25 | 4.2 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.644 | 1.8% |
| Portée | 525 | |
| Vitesse | 335 | |

## Passif · Second Skin
Kai'Sa's basic attacks stack Plasma, dealing increasing bonus magic damage. Allies' immobilizing effects help stack Plasma. Additionally, Kai'Sa's item purchases upgrade her basic spells to have more powerful properties.

- **Portée** : 0
- `PBaseDamage` = 4→30 (niv. 1→18) + 12% AP
- `PCurrentPerStackDamage` = 1→8 (niv. 1→18) + 3% AP
- `PExecutePercentage` = 0.15 + 0.06% AP
- Valeurs : `PCoefficient` 0.25 · `PMaxStacks` 4 · `PDuration` 4 · `PDamageCap` 400 · `PAPRatioBase` 0.12 · `PAPRatioPerStack` 0.03 · `PExecuteRatio` 0.15 · `PAllyStacks` 1 · `PExecuteAPRatio` 0.0006 · `PTotalDamageMultiplier_ForModesBalance` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Icathian Rain
Kai'Sa shoots a swarm of missiles that seek out nearby targets.

Living Weapon: Icathian Rain is upgraded to shoot more missiles.

**Infobulle** : Kai'Sa launches {{ e2 }} missiles that split among nearby enemies, each dealing {{ totalindividualmissiledamage }} physical damage, up to a maximum of {{ maxdamagedisplay }}. Additional missile hits on champions or monsters deal {{ extrahitreduction*100 }}% damage.

Evolved: Kai'Sa instead fires {{ e7 }} missiles.
Current: {{ f11.1 }}/{{ e6 }} Bonus Attack Damage{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 55
- **Portée** : 600
- `MaxDamageTotal` = SumOfSubParts
- `{b2bd0d2f}` = SumOfSubParts
- `TotalIndividualMissileDamage` = 40 / 55 / 70 / 85 / 100 + 55% bonus AD + 20% AP
- Valeurs : `MaxDamage` 90 / 124 / 158 / 191 / 225 · `MaxDamageNL` 124 / 158 / 191 / 225 / 259 · `MaxDamageEvolved` 150 / 206 / 262 / 319 / 375 · `MaxDamageEvolvedNL` 206 / 262 / 319 / 375 / 431 · `BonusADRatio` 0.55 · `APRatio` 0.2 · `BaseDamage` 40 / 55 / 70 / 85 / 100 · `ExtraHitReduction` 0.25 · `MinionDamageMultiplier` 2 · `MinionHPThreshold` 0.35

### W · Void Seeker
Kai'Sa shoots a long range missile, marking enemies with her passive.

Living Weapon: Void Seeker is upgraded to apply more passive marks and reduce cooldown on champion hit.

**Infobulle** : Kai'Sa fires a void blast that deals {{ totaldamage }} magic damage, applies {{ e4 }} stacks of Plasma, and grants True Sight of the first enemy hit for {{ spell.kaisapassive:pduration }} seconds.

Evolved: Kai'Sa instead applies {{ e5 }} stacks of Plasma and hitting a champion reduces the Cooldown by {{ e3 }}%.
Current: {{ f2.1 }}/{{ e2 }} Ability Power{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 3000
- `TotalDamage` = EffectValue + 130% AD + 45% AP

### E · Supercharge
Kai'Sa briefly increases her Move Speed, then increases her Attack Speed.

Living Weapon: Supercharge is upgraded to briefly grant Invisibility.

**Infobulle** : Kai'Sa supercharges her void energy, gaining {{ totalmovespeed }} Move Speed and becoming Ghosted while charging, then gaining {{ e5 }}% Attack Speed for {{ e2 }} seconds.

Attacks reduce this Ability's Cooldown by {{ e4 }} seconds.

Evolved: Kai'Sa also becomes Invisible for {{ e7 }} seconds.
Current: {{ f10.1 }}%/{{ e6 }}% Bonus Attack Speed{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 30
- **Portée** : 1
- `TotalMovespeed` = ClampSubParts
- `TotalCastTime` = ClampSubParts

### R · Killer Instinct
Kai'Sa dashes near an enemy champion.

**Infobulle** : Kai'Sa warps near an enemy champion affected by Plasma and gains {{ rcalculatedshieldvalue }} Shield for {{ rshieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 100 / 70 s
- **Coût** : 100
- **Portée** : 2000 / 2500 / 3000
- `RCalculatedShieldValue` = 100 / 150 / 200 + 90% / 135% / 180% AD + 120% AP
- Valeurs : `RBaseValue` 100 / 150 / 200 · `RRange` 2000 / 2500 / 3000 · `RShieldDuration` 2 · `RTotalADRatio` 0.9 / 1.35 / 1.8 · `RAPRatio` 1.2

## Builds observés (haut niveau)
Source : 6097 parties Maître+ (patchs 16.22, 16.23), patch de référence 16.23.

- [[Kai'Sa ADC]] : 5949 parties · 50% de victoires · 1er objet [[Kraken Slayer]]
- [[Kai'Sa Mid]] : 60 parties · 43% de victoires · 1er objet [[Statikk Shiv]]
- [[Kai'Sa Top]] : 36 parties · 36% de victoires · 1er objet [[Kraken Slayer]]
- [[Kai'Sa Jungle]] : 26 parties · 42% de victoires · 1er objet [[Kraken Slayer]] ⚠️ petit échantillon
- [[Kai'Sa Support]] : 26 parties · 54% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Try to catch enemy carries alone to burst them with Icathian Rain.
- Work with your teammates to set up your Ultimate and optimize damage with your passive.
- Make sure to buy items that will evolve at least 1 or 2 of your spells.

**Contre :**
- Kai'Sa is very good at picking off isolated enemies. Stick together against her.
- Kai'Sa is very vulnerable to getting outranged by mages and long range carries.
- Make sure to place wards in your blind spots so you can see Kai'Sa coming.
