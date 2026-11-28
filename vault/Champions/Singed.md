---
type: champion
id: Singed
key: 27
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 8
magic: 7
difficulty: 5
---
# Singed, the Mad Chemist

Classes : [[Classe Tank]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1417 apparitions : **95% de dégâts magiques**, soins 204/min, contrôle 1.4 s/min, encaisse 2295/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 650 | 96 |
| Régén PV | 9.5 | 0.55 |
| Mana | 330 | 45 |
| Régén ressource | 7.5 | 0.55 |
| Armure | 34 | 4.2 |
| RM | 32 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.7 | 1.9% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Noxious Slipstream
Singed drafts off nearby champions, gaining a burst of Move Speed when passing them.

- **Portée** : 225
- Valeurs : `MSPercent` 0.25 · `MSDuration` 2 · `PerTargetCD` 8 · `TriggerArea` 225

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Poison Trail
Leaves a trail of poison behind Singed, dealing damage to enemies caught in the path.

**Infobulle** : Toggle: Singed lays a poisonous trail that deals {{ damagepersecond }} magic damage per second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 13
- **Portée** : 20
- `DamagePerSecond` = 20 / 30 / 40 / 50 / 60 + 42.5% AP
- Valeurs : `BaseDamagePerSecond` 20 / 30 / 40 / 50 / 60 · `APRatioPerSecond` 0.425 · `ToggleCooldown` 1 · `CloudDuration` 3.25 · `PoisonDuration` 2 · `TicksPerSecond` 4 · `MaxLingerTicks` 8

### W · Mega Adhesive
Throws a vial of mega adhesive on the ground, slowing and grounding enemies who walk on it.

**Infobulle** : Singed hurls a cask of sticky liquid, Grounding and Slowing enemies in the area by {{ slowpercent }}% for {{ wduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 / 16 / 15 / 14 / 13 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 1000
- Valeurs : `SlowPercent` 50 / 55 / 60 / 65 / 70 · `WDuration` 3 · `WRadius` 265 · `DelayExecute` 0.375

### E · Fling
Damages target enemy unit and flings them into the air behind Singed. If the target Singed flings lands in his Mega Adhesive, they are also rooted.

**Infobulle** : Singed flings an enemy over his shoulder, dealing {{ basedamage }} plus {{ maxhpdamage }}% max Health magic damage.

If Singed flings a target into his Mega Adhesive, they are Rooted for {{ rootduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 125
- `BaseDamage` = 50 / 60 / 70 / 80 / 90 + 55% AP
- Valeurs : `BaseDamageValue` 50 / 60 / 70 / 80 / 90 · `RootDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `MaxHPDamage` 6 / 6.5 / 7 / 7.5 / 8 · `FlingDistance` 420 · `NonChampionDamageCap` 300

### R · Insanity Potion
Singed drinks a potent brew of chemicals, granting him increased combat stats, and making his Poison Trail apply Grievous Wounds.

**Infobulle** : Singed drinks a potent brew of chemicals, granting him {{ statamount }} Ability Power, Armor, Magic Resist, Move Speed, Health Regen, and Mana Regen for {{ duration }} seconds. During this effect, Singed's Poison Trail also applies {{ grievousamount*100 }}% Grievous Wounds for {{ grievousduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 s
- **Coût** : 100
- **Portée** : 20
- Valeurs : `StatAmount` 25 / 55 / 85 · `Duration` 25 · `GrievousAmount` 0.4 · `GrievousDuration` 1

## Builds observés (haut niveau)
Source : 1065 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Singed Top]] : 916 parties · 55% de victoires · 1er objet [[Liandry's Torment]]
- [[Singed Mid]] : 102 parties · 56% de victoires · 1er objet [[Liandry's Torment]]
- [[Singed Support]] : 30 parties · 50% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Singed Jungle]] : 17 parties · 35% de victoires · 1er objet [[Liandry's Torment]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Poison Trail is very effective at farming and harassing, allowing Singed to dominate the flow of whatever lane he's in.
- Use Insanity Potion to trick your opponents into chasing you through your Poison Trail.
- Flinging enemies into your tower can deal heavy amounts of damage to them.

**Contre :**
- Keep your distance to avoid being Flung back into Singed's allies.
- Singed needs to run close to your team to be effective. Try to take advantage of this by using crowd control effects on him while attacking his allies.
- Be careful when chasing Singed. He's very difficult to bring down, and can leave his Poison Trail to damage you in your pursuit.
