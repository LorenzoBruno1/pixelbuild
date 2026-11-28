---
type: champion
id: Alistar
key: 12
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, Healer, HeavyCC, Tank]
resource: Mana
attack: 6
defense: 9
magic: 5
difficulty: 7
---
# Alistar, the Minotaur

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3478 apparitions : **84% de dégâts magiques**, soins 553/min, contrôle 2.1 s/min, encaisse 2294/min.
Profils : [[Profil AP]] · [[Profil Healer]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 685 | 120 |
| Régén PV | 8.5 | 0.85 |
| Mana | 350 | 40 |
| Régén ressource | 8.5 | 0.8 |
| Armure | 40 | 4.7 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 2.125% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Triumphant Roar
Alistar charges his roar by stunning or displacing enemy champions or when nearby enemies die. When fully charged he heals himself all nearby allied champions.

- **Cooldown** : 3 s
- **Portée** : 950
- `BaseHeal` = 5% Current HP
- Valeurs : `AlistarPassiveHealRatio` 0.05 · `AlistarPassiveAllyHealRatio` 1.4 · `PassiveCooldown` 3 · `PassiveMaxStacks` 7 · `PassiveStacksChampionKill` 7 · `PassiveAllyNumHeal` 15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Pulverize
Alistar smashes the ground, dealing damage to nearby enemies and tossing them into the air.

**Infobulle** : Alistar smashes the ground, Knocking Up enemies for {{ knockupduration }} second and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 365
- `TotalDamage` = 60 / 100 / 140 / 180 / 220 + 80% AP
- Valeurs : `BaseDamage` 60 / 100 / 140 / 180 / 220 · `APRatio` 0.8 · `AoERadius` 375 · `KnockupDuration` 1

### W · Headbutt
Alistar rams a target with his head, dealing damage and knocking the target back.

**Infobulle** : Alistar rams into an enemy, Knocking them Back and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 650
- `TotalDamage` = 55 / 110 / 165 / 220 / 275 + 100% AP
- Valeurs : `KnockBackDistance` 700 · `Damage` 55 / 110 / 165 / 220 / 275 · `StunDuration` 0.75 · `KnockUpDuration` 0.75 · `APRatio` 1

### E · Trample
Alistar tramples nearby enemy units, ignoring unit collision and gaining stacks if he damages an enemy champion. At full stacks Alistar's next basic attack against an enemy champion deals additional magic damage and stuns them.

**Infobulle** : Alistar begins trampling the ground, becoming Ghosted and dealing {{ totaldamage }} magic damage over {{ duration }} seconds to nearby enemies. Each pulse that damages a champion grants a stack.

At {{ maxstacks }} stacks, Alistar's next Attack against champions Stuns for {{ stunduration }} second and deals an additional {{ attackbonusdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 350
- `TotalDamage` = 80 / 110 / 140 / 170 / 200 + 70% AP
- `AttackBonusDamage` = ByCharLevelBreakpoints
- Valeurs : `APRatio` 0.7 · `TrampleDamage` 80 / 110 / 140 / 170 / 200 · `BonusAARange` 50 · `Duration` 5 · `Radius` 350 · `MaxStacks` 5 · `StunDuration` 1 · `ProcDamageBase` 20 · `ProcDamageScale` 15 · `FullChargeDuration` 5

### R · Unbreakable Will
Alistar lets out a wild roar, removing all crowd control effects on himself, and reducing incoming physical and magical damage for the duration.

**Infobulle** : Alistar immediately cleanses all Disabling effects and takes {{ rdamagereduction }}% reduced damage for {{ rduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1
- Valeurs : `RDuration` 7 · `RDamageReduction` 55 / 65 / 75

## Builds observés (haut niveau)
Source : 2463 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Alistar Support]] : 2439 parties · 53% de victoires · 1er objet [[Zeke's Convergence]]
- [[Alistar Top]] : 24 parties · 42% de victoires · 1er objet [[Imperial Mandate]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Using Pulverize can allow you to establish better positioning for Headbutt.
- Move Speed is very important on Alistar. Consider which boots to buy carefully.
- Using Flash can allow you catch your target off guard to knock them back into your allies with Pulverize and Headbutt.

**Contre :**
- Alistar is very disruptive but very tough - try to target more fragile damage dealers.
- Watch out for the Pulverize-Headbutt combo when around turrets.
- When Alistar uses his ultimate, it's often better to move back and wait until the effect wears off before attacking him.
