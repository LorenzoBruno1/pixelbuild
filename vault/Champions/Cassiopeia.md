---
type: champion
id: Cassiopeia
key: 69
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 3
magic: 9
difficulty: 10
---
# Cassiopeia, the Serpent's Embrace

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 382 apparitions : **98% de dégâts magiques**, soins 250/min, contrôle 1.0 s/min, encaisse 1404/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 98 |
| Régén PV | 5.5 | 0.5 |
| Mana | 450 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 4.7 |
| RM | 32 | 1.3 |
| AD | 53 | 0 |
| Vitesse d'attaque | 0.647 | 1.5% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Serpentine Grace
All Move Speed bonuses are more effective on Cassiopeia.

- **Portée** : 0
- `PercentHasteMod` = ByCharLevelBreakpoints

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Noxious Blast
Cassiopeia blasts an area with Poison after a brief delay, granting her increased Move Speed if she hits an enemy champion.

**Infobulle** : Cassiopeia blasts noxious gas, Poisoning enemies and dealing {{ tooltiptotaldamage }} magic damage over {{ poisonduration }} seconds. Hitting a champion grants Cassiopeia {{ champhitmsbonus }}% Move Speed decaying over {{ champhitmsduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3.5 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 850
- `TooltipTotalDamage` = 65 / 100 / 135 / 170 / 205 + 75% AP
- Valeurs : `BaseDamage` 65 / 100 / 135 / 170 / 205 · `PoisonDuration` 3 · `ChampHitMSBonus` 30 / 35 / 40 / 45 / 50 · `ChampHitMSDuration` 3 · `NumDamageTicks` 7

### W · Miasma
Cassiopeia releases several clouds of poison, slowing, grounding, and lightly damaging enemies that pass through them. Grounded enemies cannot use Movement abilities.

**Infobulle** : Cassiopeia spews venom, leaving toxic clouds for {{ cloudduration }} seconds. Enemies in the clouds take {{ damagepersecond }} magic damage per second, are Poisoned, Grounded, and Slowed by {{ slowpercent }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 22 / 20 / 18 / 16 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 700
- `DamagePerSecond` = 20 / 25 / 30 / 35 / 40 + 10% AP
- Valeurs : `BaseDamage` 20 / 25 / 30 / 35 / 40 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `PoisonDuration` 1 · `CloudDuration` 5

### E · Twin Fang
Cassiopeia lets loose an attack that deals increased damage to Poisoned targets and heals her for a percentage of the damage dealt. If the target dies from this attack, Cassiopeia regains Mana.

**Infobulle** : Cassiopeia launches deadly fangs, dealing {{ basicdamage }} magic damage. If the enemy is Poisoned, they take an additional {{ bonuspoisoneddamage }} magic damage and Cassiopeia restores {{ healcalc }} Health, reduced to {{ healcalcminion }} Health against lane minions and small monsters.

If this kills the target, Cassiopeia restores {{ cost }} Mana.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.75 s
- **Coût** : 40
- **Portée** : 700
- `HealCalc` = 10% / 11.5% / 13% / 14.5% / 16% AP
- `BonusPoisonedDamage` = 20 / 45 / 70 / 95 / 120 + 45% AP
- `BasicDamage` = ByCharLevelBreakpoints + 20% AP
- Valeurs : `BasicAPRatio` 0.2 · `BonusDamage` 20 / 45 / 70 / 95 / 120 · `BonusAPRatio` 0.45 · `HealRatio` 0.1 / 0.115 / 0.13 / 0.145 / 0.16 · `MinionReductionModifier` 0.25

### R · Petrifying Gaze
Cassiopeia releases a swirl of magical energy from her eyes, stunning any enemies in front of her that are facing her and slowing any others with their back turned.

**Infobulle** : Cassiopeia unleashes a petrifying gaze, dealing {{ rdamage }} magic damage and Stunning enemies facing her for {{ rccduration }} seconds. Enemies facing away are Slowed by {{ rslowpercent }}% decaying over the same duration instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 825
- `RDamage` = 125 / 225 / 325 + 75% AP
- Valeurs : `RCCDuration` 2 · `RSlowPercent` 40 · `RBaseDamage` 125 / 225 / 325 · `APRatio` 0.75

## Builds observés (haut niveau)
Source : 309 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Cassiopeia Mid]] : 192 parties · 53% de victoires · 1er objet [[Rod of Ages]]
- [[Cassiopeia ADC]] : 61 parties · 52% de victoires · 1er objet [[Blackfire Torch]]
- [[Cassiopeia Top]] : 56 parties · 45% de victoires · 1er objet [[Rod of Ages]]

## Conseils
**Avec :**
- Use Twin Fang on poisoned stationary targets like monsters and units stunned by her Petrifying Gaze for maximum damage.
- Lead your enemy when targeting with Noxious Blast to ensure the hit.

**Contre :**
- Be wary of Cassiopeia's damage potential with Twin Fang when she has you poisoned.
- Turn away from Cassiopeia when she is casting Petrifying Gaze to get slowed instead of stunned.
