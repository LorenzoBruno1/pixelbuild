---
type: champion
id: Talon
key: 91
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 3
magic: 1
difficulty: 7
---
# Talon, the Blade's Shadow

Classes : [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2725 apparitions : **0% de dégâts magiques**, soins 370/min, contrôle 0.2 s/min, encaisse 1657/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 658 | 109 |
| Régén PV | 8.5 | 0.75 |
| Mana | 400 | 37 |
| Régén ressource | 7.6 | 0.8 |
| Armure | 30 | 4.7 |
| RM | 36 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.625 | 2.9% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Blade's End
Talon's spells Wound champions and large monsters, stacking up to 3 times. When Talon attacks a champion with 3 stacks of Wound, they bleed for heavy damage over time.

- **Cooldown** : 0 s
- **Portée** : 0
- `BleedDamage` = 80→280 (niv. 1→18) + 210% bonus AD
- Valeurs : `MonsterMod` 1 · `StackDuration` 6 · `BleedDuration` 2 · `BonusADRatio` 2.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Noxian Diplomacy
Talon stabs the target unit. If they are within melee range, this attack deals critical damage. If they are outside melee range, Talon will leap at his target before stabbing them. Talon refunds some health and cooldown if this ability kills the target.

**Infobulle** : Talon leaps to a target and deals {{ leapdamage }} physical damage. If used in melee range, this Ability instead critically strikes for {{ criticaldamage }} physical damage.

If this Ability kills the target, Talon restores {{ totalhealing }} Health and refunds {{ cooldownrefund*100 }}% of its Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 40
- **Portée** : 575
- `TotalHealing` = 9→55 (niv. 1→18)
- `LeapDamage` = 65 / 85 / 105 / 125 / 145 + 100% bonus AD
- Valeurs : `BaseDamage` 65 / 85 / 105 / 125 / 145 · `BonusADRatio` 1 · `EnhancedDamageMod` 1.5 · `CooldownRefund` 0.5

### W · Rake
Talon sends out a volley of daggers that then return back to him, dealing physical damage every time it passes through an enemy. The returning blades deal bonus damage and slow units hit.

**Infobulle** : Talon tosses a volley of blades, dealing {{ totalinitialdamage }} physical damage. The blades then return to him, dealing {{ totalreturndamage }} physical damage and Slowing by {{ movespeedslow*100 }}% for {{ slowduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8.5 / 8 / 7.5 / 7 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 650
- `TotalInitialDamage` = 50 / 60 / 70 / 80 / 90 + 40% bonus AD
- `TotalReturnDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- Valeurs : `InitialBaseDamage` 50 / 60 / 70 / 80 / 90 · `ReturnBaseDamage` 60 / 90 / 120 / 150 / 180 · `MovespeedSlow` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `SlowDuration` 1 · `ReturnDelay` 0.7 · `MonsterDamageMod` 1 · `InitialBonusADRatio` 0.4 · `ReturnBonusADRatio` 0.9

### E · Assassin's Path
Talon vaults over any terrain or structure, up to a max distance. This ability has a low cooldown, but puts the used terrain on a long cooldown.

**Infobulle** : Talon vaults over the nearest terrain or structure. Talon cannot dash over the same terrain more than once every {{ wallcd }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 725
- Valeurs : `WallCD` 160 / 135 / 110 / 85 / 60 · `WallJumpDistance` 625 · `WallLockoutWidth` 1250 · `DisplayCD` 2

### R · Shadow Assault
Talon disperses a ring of blades and becomes Invisible while gaining additional Move Speed. When Talon emerges from Invisibility, the blades converge on his location. Each time the blades move, Shadow Assault deals physical damage to enemies hit by at least one blade.

**Infobulle** : Talon disperses a ring of blades that deal {{ damage }} physical damage, gains {{ movespeed*100 }}% Move Speed, and becomes Invisible for {{ duration }} seconds. When the Invisibility ends, the blades return to Talon, dealing {{ damage }} physical damage again.

If Talon cancels the Invisibility with an Attack or with Noxian Diplomacy, the blades return to the target instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 80 / 60 s
- **Coût** : 100
- **Portée** : 550
- `Damage` = 90 / 135 / 180 + 100% bonus AD
- Valeurs : `BaseDamage` 90 / 135 / 180 · `MoveSpeed` 0.4 / 0.55 / 0.7 · `Duration` 2.5

## Builds observés (haut niveau)
Source : 1981 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Talon Jungle]] : 1430 parties · 52% de victoires · 1er objet [[Umbral Glaive]]
- [[Talon Mid]] : 529 parties · 56% de victoires · 1er objet [[Youmuu's Ghostblade]]
- [[Talon Top]] : 22 parties · 55% de victoires · 1er objet [[Eclipse]] ⚠️ petit échantillon

## Conseils
**Avec :**
- You can use Assassin's Path to get behind the enemy and set up for Noxian Diplomacy's melee attack.
- Shadow Assault is a powerful escape tool, but can also be offensively used to assault a group.
- Remember to pick your target before the fight. Focusing all of Talon's abilities on one target can be very rewarding, but splitting them up between many may leave you helpless.

**Contre :**
- Talon's attacks are all physical damage. Build armor early to counter his burst damage.
- Talon is heavily reliant on Shadow Assault to escape a fight. When it is down he's significantly more vulnerable.
- Talon has unrivaled roaming ability. Make sure to keep track of his position or force him to stay in lane by pushing aggressively.
