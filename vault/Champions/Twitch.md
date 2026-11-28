---
type: champion
id: Twitch
key: 29
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 2
magic: 3
difficulty: 6
---
# Twitch, the Plague Rat

Classes : [[Classe Marksman]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2855 apparitions : **4% de dégâts magiques**, soins 138/min, contrôle 0.3 s/min, encaisse 1127/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 98 |
| Régén PV | 3.75 | 0.6 |
| Mana | 300 | 40 |
| Régén ressource | 7.25 | 0.7 |
| Armure | 27 | 4 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.679 | 3% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Deadly Venom
Twitch's basic attacks infect the target %i:OnHit% On-Hit, dealing true damage each second.

- **Portée** : 0
- `DamagePerSecond` = ByCharLevelBreakpoints + 3% AP
- Valeurs : `Duration` 6 · `MaxStacks` 6 · `APRatio` 0.03

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ambush
Twitch becomes Camouflaged for a short duration and gains Move Speed. When leaving Camouflage, Twitch gains Attack Speed for a short duration.

When an enemy champion with Deadly Venom dies, Ambush's cooldown is reset.

**Infobulle** : Twitch Camouflages and gains {{ movespeedmod }}% Move Speed for {{ stealthduration }} seconds. The Move Speed increases to {{ hiddenspeed }}% while near an enemy champion that can't see him. After exiting Camouflage, Twitch gains {{ attackspeedmod*100 }}% Attack Speed for {{ attackspeedduration }} seconds.

When an enemy champion dies while afflicted with Venom, this Ability's Cooldown is refreshed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- **Coût** : 40
- **Portée** : 20
- Valeurs : `AttackSpeedMod` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `AttackSpeedDuration` 6 · `StealthDuration` 10 / 11 / 12 / 13 / 14 · `MaxFadeTime` 1 · `StealthDetectionRange` 500 · `MoveSpeedMod` 10 · `HiddenSpeed` 30 · `MoveBonusRange` 1000

### W · Venom Cask
Twitch hurls a cask of venom that explodes in an area, slowing targets and applying deadly venom to the target.

**Infobulle** : Twitch hurls a cask that adds a stack of Deadly Venom to all enemies struck and leaves behind a toxic cloud that persists for {{ duration }} seconds.

Enemies that remain within the cloud are Slowed by {{ totalslowamount }}% and receive an additional stack of Deadly Venom each second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 70
- **Portée** : 950
- `TotalSlowAmount` = 30 / 35 / 40 / 45 / 50 + 6% AP
- Valeurs : `BaseSlowAmount` 30 / 35 / 40 / 45 / 50 · `Duration` 3 · `AoERadius` 300 · `SlowAPRatio` 0.06

### E · Contaminate
Twitch wreaks further havoc on poisoned enemies with a blast of his vile diseases.

**Infobulle** : Deals {{ basedamage }} physical damage to all nearby enemies affected by Deadly Venom, plus an additional {{ physicaldamageperstack }} physical damage and {{ magicdamageperstack }} magical damage per stack of Deadly Venom.

Max Damage: {{ maxphysicaldamage }} physical damage and {{ maxmagicdamage }} magical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1200
- `PhysicalDamagePerStack` = 15 / 20 / 25 / 30 / 35 + 35% bonus AD
- `MagicDamagePerStack` = 35% AP
- `MaxPhysicalDamage` = 20 / 30 / 40 / 50 / 60 + ProductOfSubParts + StatBySubPart
- Valeurs : `BaseDamage` 20 / 30 / 40 / 50 / 60 · `BasePhysicalDamagePerStack` 15 / 20 / 25 / 30 / 35 · `bADRatioPerStack` 0.35 · `APRatioPerStack` 0.35 · `MaxStacks` 6

### R · Spray and Pray
Twitch unleashes the full power of his crossbow, shooting bolts over a great distance that pierce all enemies caught in their path.

**Infobulle** : Twitch unleashes his crossbow, gaining {{ bonusrange }} Attack Range and {{ bonusad }} Attack Damage, and causing his Attacks to become piercing bolts for {{ duration }} seconds. These bolts hit all enemies they pass through, but deal {{ falloffdamage*100 }}% less damage to subsequent targets, down to a minimum of {{ minimumfalloffdamage*100 }}% damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 90 s
- **Coût** : 100
- **Portée** : 1200
- Valeurs : `BonusRange` 300 · `FallOffDamage` 0.1 · `MinimumFallOffDamage` 0.6 · `BonusAD` 30 / 45 / 60 · `Duration` 6 · `OvershootMult` 0.3 · `OvershootMin` 250

## Builds observés (haut niveau)
Source : 1785 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Twitch ADC]] : 1498 parties · 50% de victoires · 1er objet [[The Collector]]
- [[Twitch Support]] : 146 parties · 43% de victoires · 1er objet [[The Collector]]
- [[Twitch Jungle]] : 88 parties · 48% de victoires · 1er objet [[The Collector]]
- [[Twitch Mid]] : 53 parties · 53% de victoires · 1er objet [[Nashor's Tooth]]

## Conseils
**Avec :**
- Twitch's Attack Speed is among the highest in the game; try purchasing items with on-hit effects such as Black Cleaver or Wit's End.
- Contaminate has a large range; apply as many stacks of Deadly Venom as possible before using it.
- You can catch up to an enemy out of attack range with Venom Cask.

**Contre :**
- Twitch is fragile. Work with teammates to focus on him when you're able to catch him out of Camouflage.
- Spell Shields won't block the damage from Deadly Venom, but they will block the effects Twitch can trigger with it.
- If you suspect Twitch has left the lane, let your teammates know that Twitch is ''MIA.''
