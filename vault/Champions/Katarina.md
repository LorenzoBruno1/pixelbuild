---
type: champion
id: Katarina
key: 55
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: None
attack: 4
defense: 3
magic: 9
difficulty: 8
---
# Katarina, the Sinister Blade

Classes : [[Classe Assassin]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2742 apparitions : **78% de dégâts magiques**, soins 187/min, contrôle 0.1 s/min, encaisse 1550/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 672 | 108 |
| Régén PV | 7.5 | 0.7 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 4.7 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 2.74% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Voracity
Whenever an enemy champion dies that Katarina has damaged recently, her remaining ability cooldowns are dramatically reduced.

If Katarina picks up a Dagger, she uses it to slash through all nearby enemies, dealing magic damage.

- **Portée** : 340
- `TotalDamage` = ByCharLevelFormula + 60% bonus AD + StatBySubPart
- `{e1ba6b0f}` = ByCharLevelBreakpoints
- Valeurs : `ResetWindow` 3 · `ResetCDR` 15 · `DaggerRadius` 340 · `DaggerDuration` 4 · `BonusADRatio` 0.6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bouncing Blade
Katarina throws a Dagger at the target that then bounces to nearby enemies before ricocheting onto the ground.

**Infobulle** : Katarina throws a Dagger, dealing {{ totaldamage }} magic damage to the target and {{ maxbounces }} nearby enemies. The Dagger then ricochets onto the ground behind the primary target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 625
- `TotalDamage` = 80 / 115 / 150 / 185 / 220 + 40% AP
- Valeurs : `BaseDamage` 80 / 115 / 150 / 185 / 220 · `BounceOffset` 350 · `BounceRadius` 450 · `MaxBounces` 2 · `QAPRatio` 0.4

### W · Preparation
Katarina gains a burst of Move Speed, tossing a Dagger into the air directly above herself.

**Infobulle** : Katarina tosses a Dagger into the air and gains {{ movespeedamount }}% Move Speed decaying over {{ movespeedduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- Valeurs : `MovespeedDuration` 1.25 · `MovespeedAmount` 50 / 60 / 70 / 80 / 90

### E · Shunpo
Katarina blinks to the target, striking it if its an enemy, or striking the nearest enemy otherwise.

**Infobulle** : Katarina blinks in the wink of an eye to the target ally, enemy, or Dagger. If it is an enemy, Katarina strikes for {{ totaldamage }} magic damage - otherwise she strikes the nearest enemy in range.

Picking up a Dagger will reduce this Ability's Cooldown by {{ daggercooldownreduction }} seconds ({{ tooltipdaggerreduction }}). Katarina can blink to any location near the target.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Portée** : 725
- `TotalDamage` = 20 / 30 / 40 / 50 / 60 + 25% AP + 40% AD
- `{016cd4b3}` = ByCharLevelBreakpoints
- `TooltipDaggerReduction` = ByCharLevelBreakpoints
- Valeurs : `BaseDamage` 20 / 30 / 40 / 50 / 60 · `DataCooldown` 12 / 11 / 10 / 9 / 8 · `EADRatio` 0.4 · `EAPRatio` 0.25

### R · Death Lotus
Katarina becomes a flurry of blades, dealing massive magic damage while she channels to the 3 nearest enemy champions.

**Infobulle** : Katarina becomes a flurry of blades, rapidly attacking the three nearest enemy champions with a flurry of knives. Each knife deals {{ damagecalc }} magic damage and {{ addamagecalc }} physical damage, and applies {{ grievousamount*100 }}% Grievous Wounds for {{ grievousduration }} seconds.

Total over {{ duration }} seconds to each enemy: {{ totaldamagecalc }} magic damage and {{ totaladdamagecalc }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 75 / 60 / 45 s
- **Portée** : 550
- `DamageCalc` = 25 / 37.5 / 50 + 19% AP
- `ADDamageCalc` = StatBySubPart
- Valeurs : `DamagePerTick` 25 / 37.5 / 50 · `TicksPerSecond` 6 · `Duration` 2.5 · `GrievousDuration` 3 · `GrievousAmount` 0.4 · `OnHitRatio` 0.25 / 0.3 / 0.35 · `RAPRatio` 0.19

## Builds observés (haut niveau)
Source : 1970 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Katarina Mid]] : 1668 parties · 49% de victoires · 1er objet [[Lich Bane]]
- [[Katarina ADC]] : 214 parties · 43% de victoires · 1er objet [[Kraken Slayer]]
- [[Katarina Top]] : 59 parties · 56% de victoires · 1er objet [[Kraken Slayer]]
- [[Katarina Support]] : 29 parties · 38% de victoires · 1er objet [[Lich Bane]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Picking up Daggers will significantly reduce Shunpo's cooldown.
- Try waiting until the other team is distracted with fighting your team, and use Shunpo to teleport into the fray and unleash a devastating Death Lotus.
- Using Shunpo on an allied Champion, Dagger, or minion can be a great escape tactic.

**Contre :**
- Katarina's abilities deal magic damage, so even if she's building Attack Damage items, get magic resistance to counter her.
- Try to save a disable for when Katarina uses her Death Lotus.
