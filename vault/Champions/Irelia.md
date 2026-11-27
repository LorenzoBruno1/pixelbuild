---
type: champion
id: Irelia
key: 39
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Mana
attack: 7
defense: 4
magic: 5
difficulty: 5
---
# Irelia, the Blade Dancer

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 709 apparitions : **24% de dégâts magiques**, soins 422/min, contrôle 0.6 s/min, encaisse 2209/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 115 |
| Régén PV | 3.5 | 0.85 |
| Mana | 350 | 50 |
| Régén ressource | 8 | 0.8 |
| Armure | 36 | 4.7 |
| RM | 30 | 2.05 |
| AD | 65 | 0 |
| Vitesse d'attaque | 0.656 | 2.5% |
| Portée | 200 | |
| Vitesse | 335 | |

## Passif · Ionian Fervor
When Irelia strikes enemies with spells she gains stacking bonus Attack Speed. At maximum stacks she also gains bonus damage on hit.

- **Cooldown** : 0 s
- **Portée** : 0
- `SingleStackAS` = 10→25 (niv. 1→18)
- `OnHitBonus` = {b22609db} + 20% bonus AD
- Valeurs : `BuffDuration` 6 · `MaxStacks` 4 · `OnHitStructureMod` 0.5 · `OnHitBaseDamage` 10 · `OnHitPerLevel` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bladesurge
Irelia dashes forward to strike her target, healing herself. If the target is Marked or dies to Bladesurge, its cooldown refreshes.

**Infobulle** : Irelia dashes to an enemy, dealing {{ championdamage }} physical damage and restoring {{ healamount }} Health to herself. If the enemy dies or was Unsteady, the Cooldown is refreshed.

Deals {{ miniondamage }} damage to minions.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 15
- **Portée** : 600
- `ChampionDamage` = 5 / 25 / 45 / 65 / 85 + 80% AD
- `MinionDamage` = 5 / 25 / 45 / 65 / 85 + ByCharLevelBreakpoints + 80% AD
- `HealAmount` = 9% / 10% / 11% / 12% / 13% AD
- Valeurs : `BaseDamage` 5 / 25 / 45 / 65 / 85 · `DashSpeedBonus` 1400 · `HealTADCoefficient` 0.09 / 0.1 / 0.11 / 0.12 / 0.13

### W · Defiant Dance
Irelia charges a strike that deals more damage as she charges. She takes reduced physical damage during the charge.

**Infobulle** : Begin Charging: Irelia enters a defensive stance for up to {{ maxduration }} seconds, becoming unable to act but reducing physical damage taken by {{ finalphysicaldr }}% and magic damage taken by {{ finalmagicdr }}%.

Release: Irelia lashes out with her blades, dealing {{ mindamagecalc }} physical damage increased up to {{ maxdamagecalc }} based on charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 825
- `FinalPhysicalDR` = 40→70 (niv. 1→18) + 8% AP
- `MinDamageCalc` = 10 / 20 / 30 / 40 / 50 + 40% AD + 50% AP
- `MaxDamageCalc` = 30 / 60 / 90 / 120 / 150 + 120% AD + 150% AP
- Valeurs : `BasePhysicalDR` 50 · `MaxDuration` 1.5 · `MinDamage` 10 / 20 / 30 / 40 / 50 · `MaxDamage` 30 / 60 / 90 / 120 / 150 · `MaxBonusRatio` 2 · `ChargeTimeForMax` 0.75 · `MRReductionAmount` 0.5

### E · Flawless Duet
Irelia sends out two blades which converge on each other. Enemies caught in between are damaged, stunned and Marked.

**Infobulle** : Irelia throws a blade into the ground and can Recast for up to {{ buffduration }} seconds. 

Recast: Irelia throws a second blade, then they fly towards each other Stunning for {{ stunduration }} seconds and dealing {{ totaldamage }} magic damage. Champions and large jungle monsters become Unsteady for {{ markduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Coût** : 50
- **Portée** : 850
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 100% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `StunDuration` 0.75 · `RevTime` 0.35 · `BuffDuration` 3.5 · `CDBetweenCast` 0.25 · `MaxRange` 775 · `MinRange` 50 · `MarkDuration` 5 · `APRatio` 1

### R · Vanguard's Edge
Irelia fires a massive number of blades that explode outward upon hitting an enemy champion. Enemies hit by the blades are damaged and Marked. Afterwards the blades form a wall that will damage and slow enemies that walk through it.

**Infobulle** : Irelia launches a barrage of blades, dealing {{ missiledamage }} magic damage and making champions and large jungle monsters Unsteady for {{ markduration }} seconds. The barrage explodes into a cage around the first champion hit for {{ zoneduration }} seconds. The cage deals {{ zonedamage }} magic damage and Slows by {{ slowamount }}% for {{ ccduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 125 / 105 / 85 s
- **Coût** : 100
- **Portée** : 950
- `MissileDamage` = 125 / 200 / 275 + 100% AP
- `ZoneDamage` = 125 / 200 / 275 + 100% AP
- Valeurs : `BaseMissileDamage` 125 / 200 / 275 · `BaseZoneDamage` 125 / 200 / 275 · `CCDuration` 1.5 · `SlowAmount` 90 · `MarkDuration` 5 · `ZoneDuration` 2.5 · `CooldownAmount` 0.5 / 1 / 1.5 · `APRatio` 1

## Builds observés (haut niveau)
Source : 553 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Irelia Top]] : 384 parties · 50% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Irelia Mid]] : 158 parties · 51% de victoires · 1er objet [[Blade of The Ruined King]]
- [[Irelia ADC]] : 11 parties · 46% de victoires · 1er objet [[Blade of The Ruined King]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Use Bladesurge to cover great distances by targeting low life minions on your way to champion targets.
- Defiant Dance is not interrupted by crowd control, try timing it for incoming disables.
- Flawless Duet does not have a maximum travel distance, try using it in creative ways.

**Contre :**
- Pay attention to Ionian Fervor stacks and try to engage Irelia when it is down.
- Minion waves greatly enhance Irelia's mobility, beware fighting her inside one.
- Beware of wasting your high impact spells on Defiant Dance.
