---
type: champion
id: Mordekaiser
key: 82
patch: "16.23.1"
classes: [Fighter, Mage]
profile: [AP, Tank]
resource: Shield
attack: 4
defense: 6
magic: 7
difficulty: 4
---
# Mordekaiser, the Iron Revenant

Classes : [[Classe Fighter]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3241 apparitions : **88% de dégâts magiques**, soins 360/min, contrôle 0.5 s/min, encaisse 2563/min.
Profils : [[Profil AP]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 104 |
| Régén PV | 5 | 0.75 |
| Shield | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 37 | 4.2 |
| RM | 32 | 2.05 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.625 | 1% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · Darkness Rise
Mordekaiser gains a powerful damage aura and Move Speed after landing 3 attacks or spells against champions or monsters.

- **Cooldown** : 0 s
- **Portée** : 0
- `AuraDamagePerStack` = 5 + 30% AP
- `PercentHealthForAura` = 1→5 (niv. 1→18)
- `MaxAuraMonsterDamage` = 40→200 (niv. 1→18)
- `BonusAPAuto` = 40% AP
- `PassiveMovementSpeed` = ByCharLevelBreakpoints
- Valeurs : `CombatTrackingDuration` 4 · `MaximumStacks` 3 · `PercentAPAddedToAutos` 0.4 · `FuryForQHit` 1 · `FuryForAutoHit` 1 · `FuryForEHit` 1 · `DoTRadius` 375 · `MovementSpeed` 0.03

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Obliterate
Mordekaiser smashes the ground with his mace dealing damage to each enemy struck. Damage is increased when hitting a single enemy.

**Infobulle** : Mordekaiser smashes the ground with Nightfall dealing {{ qdamage }} magic damage, increased to {{ empowereddamagetooltip }} if it hits only a single enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Portée** : 675
- `QDamage` = 80 / 115 / 150 / 185 / 220 + ByCharLevelBreakpoints + 120% bonus AD + 70% AP
- Valeurs : `QBaseDamage` 80 / 115 / 150 / 185 / 220 · `APRatio` 0.7 · `IsolationScalar` 1.3 / 1.35 / 1.4 / 1.45 / 1.5 · `IsolationTooltip` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `MaceStartDistance` 400 · `MaceLength` 625 · `RectangleWidth` 160 · `ADRatio` 1.2

### W · Indestructible
Mordekaiser stores damage he deals and takes to create a shield. He may consume the shield to heal.

**Infobulle** : Passive: Mordekaiser stores {{ damageconversion*100 }}% of the damage he deals and {{ damagetakenconversion*100 }}% of the damage he takes.

Active: Mordekaiser gains the stored damage as Shield. He may Recast this Ability to restore {{ healingpercent*100 }}% of the remaining Shield as Health.

Minimum Shield: {{ minhealthtooltip }}
Maximum Shield: {{ maxhealthtooltip }}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- `HealthDecay` = 0.5% Current HP
- `MaxHealthTooltip` = 30% Current HP
- `MinHealthTooltip` = 5% Current HP
- Valeurs : `Duration` 5 · `DamageConversion` 0.45 · `BaseShield` 0.05 · `HealingPercent` 0.35 / 0.375 / 0.4 / 0.425 / 0.45 · `MinionPenalty` 0.25 · `DamageTakenConversion` 0.075 · `MaxHealthCap` 0.3 · `TimeBeforeDecay` 1 · `DecayPerSecond` 0.005

### E · Death's Grasp
Mordekaiser pulls all enemies in an area.

**Infobulle** : Passive: Mordekaiser gains {{ magicpen*100 }}% Magic Penetration.

Active: Pulls enemies in his direction, dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16 / 14 / 12 / 10 s
- **Portée** : 700
- `TotalDamage` = 60 / 80 / 100 / 120 / 140 + 45% AP
- Valeurs : `Damage` 60 / 80 / 100 / 120 / 140 · `DelayBeforeMovement` 0.5 · `MaxDistance` 550 · `KnockTowardsDistance` 250 · `StandAsideRange` 900 · `MagicPen` 0.05 / 0.075 / 0.1 / 0.125 / 0.15

### R · Realm of Death
Mordekaiser drags his victim to a different dimension with him and steals a portion of their stats. If he kills them, he keeps the stats until the victim respawns.

**Infobulle** : Mordekaiser banishes a champion to the Death Realm with him for {{ spiritrealmduration }}s, stealing {{ statstealpercentscalar*100 }}% of their core stats for the duration.

If Mordekaiser kills that enemy in the Death Realm he consumes their soul, keeping the stats he stole until the target respawns.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 120 / 100 s
- **Portée** : 650
- Valeurs : `SpiritRealmDuration` 7 · `StatStealPercentScalar` 0.1 · `ZoneRadius` 1200 · `GhostAPRatio` 0.6

## Builds observés (haut niveau)
Source : 1957 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Mordekaiser Top]] : 1776 parties · 53% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Mordekaiser Jungle]] : 100 parties · 50% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Mordekaiser Mid]] : 69 parties · 48% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Mordekaiser Support]] : 12 parties · 17% de victoires · 1er objet [[Rylai's Crystal Scepter]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Offense is your defense. Keep fighting to build up larger Indestructible shields.
- Hitting multiple champions with the same ability can help quickly activate Darkness Rise.
- Use Realm of Death on a low health enemy to guarantee the kill and keep their stats for the rest of a teamfight.

**Contre :**
- Mordekaiser builds up a powerful damage aura when fighting champions, so keep your distance.
- Damage he deals can be converted into a large shield, and consumed for health
- Realm of Death will cut you off from your teammates completely. Try to save mobility spells to escape Mordekaiser once inside
