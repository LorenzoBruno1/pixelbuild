---
type: champion
id: Riven
key: 92
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: None
attack: 8
defense: 5
magic: 1
difficulty: 8
---
# Riven, the Exile

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1536 apparitions : **0% de dégâts magiques**, soins 218/min, contrôle 1.1 s/min, encaisse 2110/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 100 |
| Régén PV | 8.5 | 0.5 |
| None | 0 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 4.4 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.625 | 3.5% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Runic Blade
Riven's abilities charge her blade, and her basic attacks expend charges to deal an additional damage.

- **Portée** : 0
- `TotalDamage` = StatBySubPart
- Valeurs : `Charges` 3 · `TowerRatio` 0.5 · `MonsterBonusDamage` 50

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Broken Wings
Riven lashes out in a series of strikes. This ability can be reactivated three times in a short time frame with the third hit knocking back nearby enemies.

**Infobulle** : Riven dashes forward, dealing {{ firstslashdamage }} physical damage. She can Recast this Ability twice. The first Recast is the same as the original, but the second has a different effect:

Recast: Riven leaps forward and slams, dealing {{ firstslashdamage }} physical damage and Knocks Up nearby enemies for 0.75 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 s
- **Portée** : 275
- `FirstSlashDamage` = 45 / 75 / 105 / 135 / 165 + 60% / 65% / 70% / 75% / 80% bonus AD
- Valeurs : `BaseDamage` 45 / 75 / 105 / 135 / 165 · `ADRatio` 0.6 / 0.65 / 0.7 / 0.75 / 0.8

### W · Ki Burst
Riven emits a Ki Burst, damaging and stunning nearby enemies.

**Infobulle** : Riven's sword emits a burst of runic energy, dealing {{ totaldamage }} physical damage and Stunning for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 260
- `TotalDamage` = 65 / 95 / 125 / 155 / 185 + 100% bonus AD
- Valeurs : `StunDuration` 0.75 · `BaseDamage` 65 / 95 / 125 / 155 / 185

### E · Valor
Riven steps forward a short distance and blocks incoming damage.

**Infobulle** : Riven quickly dashes and gains {{ totalshield }} Shield for 1.5 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Portée** : 250
- `TotalShield` = 70 / 95 / 120 / 145 / 170 + 110% bonus AD
- Valeurs : `ShieldAmount` 70 / 95 / 120 / 145 / 170 · `BaseShieldAmount` 70 / 95 / 120 / 145 / 170 · `ShieldDuration` 1.5

### R · Blade of the Exile
Riven empowers her keepsake weapon with energy, and gains Attack Damage and Range. During this time, she also gains the ability to use Wind Slash, a powerful ranged attack, once.

**Infobulle** : Riven's weapon surges with spiritual energy, granting her {{ bonusad }} Attack Damage and increased range on damaging Abilities and Attacks for {{ duration }} seconds. While active, she can Recast.

Recast: Riven fires a wind slash that deals between {{ mindamage }} and {{ maxdamage }} physical damage, based on their missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Portée** : 200
- `MinDamage` = 100 / 150 / 200 + 55% bonus AD
- `MaxDamage` = 300 / 450 / 600 + 165% bonus AD
- `BonusAD` = 20% AD
- Valeurs : `MinBase` 100 / 150 / 200 · `MaxBase` 300 / 450 / 600 · `Duration` 15 · `PercentBonusAD` 0.2 · `TooltipAttackRange` 75

## Builds observés (haut niveau)
Source : 1116 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Riven Top]] : 795 parties · 50% de victoires · 1er objet [[Eclipse]]
- [[Riven Mid]] : 178 parties · 52% de victoires · 1er objet [[Axiom Arc]]
- [[Riven ADC]] : 85 parties · 56% de victoires · 1er objet [[Axiom Arc]]
- [[Riven Jungle]] : 48 parties · 60% de victoires · 1er objet [[Axiom Arc]]
- [[Riven Support]] : 10 parties · 30% de victoires · 1er objet [[Eclipse]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Riven's Broken Wings locks onto the champion your cursor is over at the time of cast. If you want to move past your opponent, make sure that your cursor is past your opponent as well.
- Riven lacks a source of healing or strong defense and must compensate with burst combos. Lead into fights with Broken Wings and Ki Burst, while using Valor to escape and absorb counter-harass.

**Contre :**
- Riven has a great deal of mobility but she cannot move very far with any one skill. Rooting or silencing her during her combo will greatly reduce her effectiveness.
- All of Riven's damage is physical, prioritize high Armor if an opposing Riven gets out of control.
- Riven excels at dueling multiple melee attackers at once, as she will be on an almost equal footing damage-wise. If pairing up against Riven, don't go in as double melee until she has expended her full combo.
