---
type: champion
id: Braum
key: 201
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 3
defense: 9
magic: 4
difficulty: 3
---
# Braum, the Heart of the Freljord

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1847 apparitions : **80% de dégâts magiques**, soins 185/min, contrôle 1.5 s/min, encaisse 1903/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 112 |
| Régén PV | 8.5 | 1 |
| Mana | 311 | 45 |
| Régén ressource | 7 | 0.8 |
| Armure | 35 | 5 |
| RM | 32 | 2.05 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.644 | 3.5% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Concussive Blows
Braum's basic attacks apply Concussive Blows. Once the first stack is applied, ally basic attacks also stack Concussive Blows. 

Upon reaching 4 stacks, the target is stunned and takes magic damage. For the next few seconds they cannot receive new stacks, but take bonus magic damage from Braum's attacks.

- **Portée** : 0
- `TotalDamage` = ByCharLevelFormula
- `StunCD` = ByCharLevelBreakpoints
- `StunDuration` = ByCharLevelBreakpoints
- Valeurs : `StackDuration` 4 · `StackCap` 4 · `AlreadyStunnedDamageAmp` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Winter's Bite
Braum propels freezing ice from his shield, slowing and dealing magic damage.

Applies a stack of Concussive Blows.

**Infobulle** : Braum propels freezing ice from his shield, dealing {{ totaldamage }} magic damage to the first enemy hit and Slowing them by {{ initialslow }}% decaying over {{ slowduration }} seconds.

Applies a stack of Concussive Blows. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 1000
- `TotalDamage` = 75 / 120 / 165 / 210 / 255 + 2.5% Current HP
- Valeurs : `BaseDamage` 75 / 120 / 165 / 210 / 255 · `MaxHPDamageValue` 0.025 · `InitialSlow` 70 · `MinSlow` 30 · `SlowDuration` 2 · `MissileRange` 1050 · `DebuffDuration` 4

### W · Stand Behind Me
Braum leaps to a target allied champion or minion. On arrival, Braum and the ally gain Armor and Magic Resist for a few seconds.

**Infobulle** : Braum leaps to an allied champion or minion. On arrival, Braum grants the target {{ grantedallyarmor }} Armor and {{ grantedallymr }} Magic Resist for {{ duration }} seconds. Braum grants himself {{ grantedbraumarmor }} Armor and {{ grantedbraummr }} Magic Resist for the same duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 40
- **Portée** : 650
- `GrantedAllyArmor` = 20 / 25 / 30 / 35 / 40 + 12% bonus Armor
- `GrantedAllyMR` = 20 / 25 / 30 / 35 / 40 + 12% bonus MS
- `GrantedBraumArmor` = 20 / 25 / 30 / 35 / 40 + 36% bonus Armor
- `GrantedBraumMR` = 20 / 25 / 30 / 35 / 40 + 36% bonus MS
- Valeurs : `RangedDamageThreshold` 400 · `AllyArmorPercent` 0.12 · `BraumArmorPercent` 0.36 · `BaseResists` 20 / 25 / 30 / 35 / 40 · `Duration` 3 · `BonusDashSpeed` 750

### E · Unbreakable
Braum raises his shield in a direction for several seconds, intercepting all projectiles causing them to hit him and be destroyed. He negates the damage of the first attack completely and reduces the damage of all subsequent attacks from this direction.

**Infobulle** : Braum raises his shield for {{ shieldholdduration }} seconds, intercepting enemy missiles from the chosen direction, causing them to hit Braum and then be destroyed. The first missile Braum blocks deals no damage, and subsequent projectiles deal {{ shieldfacingdramount }}% reduced damage.

Braum gains {{ movespeedpercent }}% Move Speed while his shield is raised.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- Valeurs : `RangedReflect` 0.15 · `ShieldHoldDuration` 3 / 3.25 / 3.5 / 3.75 / 4 · `ShieldFacingDRAmount` 35 / 40 / 45 / 50 / 55 · `MoveSpeedPercent` 10

### R · Glacial Fissure
Braum slams the ground, knocking up enemies nearby and in a line in front of him. A fissure is left along the line that slows enemies.

**Infobulle** : Braum slams the ground sending forth a fissure that Knocks Up enemies in its path and nearby Braum, and deals {{ totaldamage }} magic damage. The first target hit is Knocked Up for between {{ minknockup }} and {{ maxknockup }} seconds, increasing with distance from Braum. All others hit are Knocked Up for {{ minknockup }} seconds.

The fissure also creates a zone for {{ slowzoneduration }} seconds, that Slows by {{ movespeedmod }}%.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 1250
- `TotalDamage` = 150 / 250 / 350 + 60% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `KnockupDuration` 0.6 · `FirstKnockupDuration` 1 / 1.5 / 2 · `MoveSpeedMod` 40 / 50 / 60 · `SlowZoneDuration` 4 · `SlowDebuffDuration` 0.25 · `MinKnockup` 0.6 · `MaxKnockup` 1 / 1.5 / 2 · `MaxKnockupRatio` 0.9

## Builds observés (haut niveau)
Source : 1285 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Braum Support]] : 1285 parties · 49% de victoires · 1er objet [[Locket of the Iron Solari]]

## Conseils
**Avec :**
- Work with your allies to stack Concussive Blows, encourage them to basic attack marked targets.
- Leap in front of squishy friends and shield them from projectiles with Unbreakable.
- Glacial Fissure leaves a powerful slow zone, position it well to split teamfights and slow the enemy approach.

**Contre :**
- Braum must land Winter's Bite or a basic attack to start Concussive Blows. If you get marked, exit combat range before getting hit 3 more times to avoid the stun.
- Braum's ultimate has a long cast time, use that extra time to dodge. Walking over the frozen ground left behind will slow you, position so that you don't need to cross it.
- Unbreakable gives Braum extremely strong directional defense, either wait until it is down or outposition the ability.
