---
type: champion
id: Brand
key: 63
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP, HeavyCC]
resource: Mana
attack: 2
defense: 2
magic: 9
difficulty: 4
---
# Brand, the Burning Vengeance

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3131 apparitions : **96% de dégâts magiques**, soins 103/min, contrôle 1.3 s/min, encaisse 1236/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 570 | 105 |
| Régén PV | 5.5 | 0.55 |
| Mana | 469 | 21 |
| Régén ressource | 11 | 0.6 |
| Armure | 24 | 4.2 |
| RM | 30 | 1.3 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.681 | 2% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Blaze
Brand's spells light his targets ablaze, dealing damage over 4 seconds, stacking up to 3 times. If Brand kills an enemy while it is ablaze he regains mana. When Blaze reaches max stacks on a Champion or large monster, it becomes unstable. It detonates in 2 seconds, applying spell effects and dealing massive damage in an area around the victim.

- **Portée** : 0
- `ManaRestore` = ByCharLevelBreakpoints
- `ExplosionDamage` = 6→12 (niv. 1→18) + 2% AP
- `{4124b2bf}` = ProductOfSubParts
- `{afbf404a}` = ProductOfSubParts
- `JungleMonsterExplosionFlatCap` = ByCharLevelBreakpoints
- Valeurs : `MonsterMod` 270 · `PercentHealthDamage` 2 · `EpicMonsterDPSCap` 80 · `JungleMonsterDPSCap` 50 · `ManaRestoration` 20

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Sear
Brand launches a ball of fire forward that deals magic damage. If the target is ablaze, Sear will stun the target.

**Infobulle** : Brand launches a fireball that deals {{ totaldamage }} magic damage to the first enemy hit.

If the target is Ablaze, they will be Stunned for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 70
- **Portée** : 1050
- `TotalDamage` = 70 / 100 / 130 / 160 / 190 + 65% AP
- Valeurs : `StunDuration` 1.75 · `SpellBaseDamage` 70 / 100 / 130 / 160 / 190

### W · Pillar of Flame
After a short delay, Brand creates a Pillar of Flame at a target area, dealing magic damage to enemy units within the area. Units that are ablaze take an additional 25% damage.

**Infobulle** : Brand creates a pillar of pure fire, dealing {{ totaldamage }} magic damage.

Units that are Ablaze take {{ empowereddamage }} damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 900
- `TotalDamage` = 75 / 120 / 165 / 210 / 255 + 70% AP
- Valeurs : `APRatio` 0.7 · `BaseDamage` 75 / 120 / 165 / 210 / 255 · `PDamageBonus` 0.25

### E · Conflagration
Brand conjures a powerful blast at his target that spreads to nearby enemies, dealing magic damage. If the target is ablaze, Conflagration's spread is doubled.

**Infobulle** : Brand conjures a powerful blast at his target, dealing {{ edamagecalc }} magic damage to surrounding units.

If the target is Ablaze, the spread range is doubled.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 625
- `EDamageCalc` = 55 / 80 / 105 / 130 / 155 + 60% AP
- Valeurs : `BaseDamage` 55 / 80 / 105 / 130 / 155 · `APRatio` 0.6

### R · Pyroclasm
Brand unleashes a devastating torrent of fire that bounces up to 5 times off of Brand and nearby enemies, dealing magic damage to enemies each time bounce. Bounces prioritize stacking Blaze to max on Champions. If a target is ablaze, Pyroclasm will briefly slow them.

**Infobulle** : Brand unleashes a devastating torrent of fire that can bounce to Brand or another enemy up to 5 times, dealing {{ totaldamage }} magic damage to enemies each bounce. Bounces prioritize stacking Blaze to max on champions.

If the target is Ablaze, they are briefly Slowed by {{ slowamount }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 750
- `TotalDamage` = 100 / 175 / 250 + 30% AP
- Valeurs : `BaseDamage` 100 / 175 / 250 · `SlowAmount` 30 / 45 / 60 · `SlowDuration` 0.25 · `APRatio` 0.3

## Builds observés (haut niveau)
Source : 1794 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Brand Support]] : 1021 parties · 52% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Brand Mid]] : 375 parties · 56% de victoires · 1er objet [[Blackfire Torch]]
- [[Brand Top]] : 178 parties · 52% de victoires · 1er objet [[Rylai's Crystal Scepter]]
- [[Brand ADC]] : 125 parties · 54% de victoires · 1er objet [[Blackfire Torch]]
- [[Brand Jungle]] : 95 parties · 47% de victoires · 1er objet [[Liandry's Torment]]

## Conseils
**Avec :**
- You can deter enemies from standing near their minions by setting them ablaze, due to Conflagration.
- You can use Brand's abilities in a variety of combinations to maximize his damage in different situations.
- Pyroclasm bounces randomly between enemies, so try to cast it on a small group of enemies if you want to hit the same target multiple times.

**Contre :**
- Brand must land an ability before his combo is able to get started. Dodging his Sear or Pillar of Flame will disrupt his rhythm.
- Try to move away from allies when you see Pyroclasm being cast. The initial missile speed is slow, which should give your team time to react.
- Brand's passive allows him to excel against teams that cluster together. Be sure to split up against him.
