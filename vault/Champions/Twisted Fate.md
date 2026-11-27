---
type: champion
id: TwistedFate
key: 4
patch: "16.23.1"
classes: [Mage, Marksman]
profile: [AP, HeavyCC]
resource: Mana
attack: 6
defense: 2
magic: 6
difficulty: 9
---
# Twisted Fate, the Card Master

Classes : [[Classe Mage]] · [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 766 apparitions : **85% de dégâts magiques**, soins 163/min, contrôle 1.4 s/min, encaisse 1272/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 604 | 108 |
| Régén PV | 5.5 | 0.6 |
| Mana | 333 | 39 |
| Régén ressource | 8 | 0.8 |
| Armure | 24 | 4.35 |
| RM | 30 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Loaded Dice
Upon killing a unit, Twisted Fate rolls his 'lucky' dice receiving 1 to 6 bonus gold.

- **Portée** : 0
- Valeurs : `GoldRatioMinCherry` 0.02 · `GoldRatioMaxCherry` 0.08 · `GameModeInteger` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Wild Cards
Twisted Fate throws three cards, dealing damage to each enemy unit they pass through.

**Infobulle** : Twisted Fate throws three cards that deal {{ totaldamage }} magic damage each.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.75 / 5.5 / 5.25 / 5 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 10000
- `TotalDamage` = 60 / 105 / 150 / 195 / 240 + 50% bonus AD + 85% AP
- Valeurs : `BaseDamage` 60 / 105 / 150 / 195 / 240 · `APRatio` 0.85 · `BonusADRatio` 0.5

### W · Pick a Card
Twisted Fate chooses a magic card from his deck, and uses that for his next attack, causing bonus effects.

**Infobulle** : Twisted Fate begins shuffling his deck, allowing him to Recast to lock in one of three cards and enhance his next Attack.
The Blue Card deals {{ bluedamage }} magic damage and restores {{ e6 }} Mana.The Red Card deals {{ reddamage }} to nearby enemies and Slows by {{ e2 }}% for 2.5 seconds.The Gold Card deals {{ golddamage }} and Stuns for {{ e3 }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 200
- `BlueDamage` = 40 / 60 / 80 / 100 / 120 + 100% AD + 100% AP + StatBySubPart
- `RedDamage` = 30 / 45 / 60 / 75 / 90 + 100% AD + 70% AP + StatBySubPart
- `GoldDamage` = 15 / 22.5 / 30 / 37.5 / 45 + 100% AD + 50% AP + StatBySubPart
- Valeurs : `BlueBase` 40 / 60 / 80 / 100 / 120 · `RedBase` 30 / 45 / 60 / 75 / 90 · `GoldBase` 15 / 22.5 / 30 / 37.5 / 45 · `BlueCritMultiplier` 0.575 · `RedCritMultiplier` 0.35 · `GoldCritMultiplier` 0.25 · `ttBlueAP` 1 · `ttRedAP` 0.7 · `ttGoldAP` 0.5 · `ttAD` 1

### E · Stacked Deck
Every 4 attacks, Twisted Fate deals bonus damage. In addition, his Attack Speed is increased.

**Infobulle** : Passive: Twisted Fate gains {{ attackspeedbonus }}% Attack Speed and every 4th Attack deals an additional {{ bonusdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 0
- `BonusDamage` = 65 / 90 / 115 / 140 / 165 + 20% bonus AD + 40% AP
- Valeurs : `AttackSpeedBonus` 15 / 25 / 35 / 45 / 55 · `Damage` 65 / 90 / 115 / 140 / 165 · `APRatio` 0.4 · `BonusADRatio` 0.2 · `TowerEffectiveness` 0.5

### R · Destiny
Twisted Fate predicts the fortunes of his foes, revealing all enemy champions and enabling the use of Gate, which teleports Twisted Fate to any target location in 1.5 seconds.

**Infobulle** : Twisted Fate focuses on his cards, granting True Sight of all enemy champions on the map for {{ e1 }} seconds and allowing him to Recast.

Recast: Twisted Fate teleports up to {{ e4 }} units away.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 170 / 140 / 110 s
- **Coût** : 100
- **Portée** : 5500
- Valeurs : `RecastDuration` 6 / 8 / 10

## Builds observés (haut niveau)
Source : 541 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Twisted Fate Mid]] : 464 parties · 52% de victoires · 1er objet [[Rod of Ages]]
- [[Twisted Fate Top]] : 35 parties · 54% de victoires · 1er objet [[Kraken Slayer]]
- [[Twisted Fate ADC]] : 26 parties · 54% de victoires · 1er objet [[Kraken Slayer]] ⚠️ petit échantillon
- [[Twisted Fate Support]] : 16 parties · 50% de victoires · 1er objet [[Imperial Mandate]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Coordinate with your allies for the best time to use Destiny to ambush enemies.
- Stealth characters often escape a battle with very low hit points. Take advantage of Destiny's ability to reveal stealthed units to finish them off.
- Twisted Fate is viable as an Attack Damage or Ability Power character, letting him fit on many different team compositions.

**Contre :**
- Focus on dodging Wild Cards early when your champion doesn't have the hit points to afford getting hit.
- If you have low Health, use Destiny as an indicator to run to safety. It will give you a head start in escaping any possible ganks.
