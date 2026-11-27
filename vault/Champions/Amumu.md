---
type: champion
id: Amumu
key: 32
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 2
defense: 6
magic: 8
difficulty: 3
---
# Amumu, the Sad Mummy

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 135 apparitions : **86% de dégâts magiques**, soins 165/min, contrôle 1.6 s/min, encaisse 1738/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 685 | 94 |
| Régén PV | 9 | 0.85 |
| Mana | 285 | 40 |
| Régén ressource | 7.4 | 0.55 |
| Armure | 33 | 4 |
| RM | 32 | 2.05 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.736 | 2.18% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Cursed Touch
Amumu's basic attacks Curse his enemies, causing them to take bonus true damage from incoming magic damage.

- **Cooldown** : 0 s
- **Portée** : 0
- Valeurs : `DebuffDuration` 3 · `DamageAmp` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bandage Toss
Amumu tosses a sticky bandage at a target, stunning and damaging the target while he pulls himself to them.

**Infobulle** : Amumu launches a bandage, pulling himself to the first enemy hit, Stunning them for {{ stunduration }} second, and dealing {{ totaldamage }} magic damage.

This Ability has 2 charges.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Coût** : 50
- **Portée** : 1100
- `TotalDamage` = 70 / 95 / 120 / 145 / 170 + 85% AP
- Valeurs : `BaseDamage` 70 / 95 / 120 / 145 / 170 · `StunDuration` 1 · `DashSpeed` 1800

### W · Despair
Overcome by anguish, nearby enemies lose a percentage of their maximum Health each second and have their Curses refreshed.

**Infobulle** : Toggle: Amumu begins crying, dealing {{ basedamage }} plus {{ totalhealthdamage }}% max Health magic damage to nearby enemies every second and refreshing Curse.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1 s
- **Coût** : 8
- **Portée** : 300
- `{c8e45bc3}` = 10
- `TotalHealthDamage` = 1 / 1.25 / 1.5 / 1.75 / 2 + 0.5% AP
- Valeurs : `BaseDamage` 10 · `HealthDamage` 1 / 1.25 / 1.5 / 1.75 / 2 · `APRatio` 0.005

### E · Tantrum
Permanently reduces the physical damage Amumu would take. Amumu can unleash his rage, dealing damage to surrounding enemies. Each time Amumu is hit, the cooldown on Tantrum is reduced.

**Infobulle** : Passive: Amumu takes {{ damagereduction }} reduced physical damage. Additionally, when Amumu is hit by an Attack, this Ability's Cooldown is reduced by {{ cdronhit }} seconds.

Active: Amumu throws a tantrum, dealing {{ tantrumdamage }} magic damage to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 8 / 7 / 6 / 5 s
- **Coût** : 35
- **Portée** : 350
- `DamageReduction` = 5 / 7 / 9 / 11 / 13 + 3% bonus Armor + 3% bonus MS
- `TantrumDamage` = 65 / 95 / 125 / 155 / 185 + 50% AP
- Valeurs : `FlatDamageReductionMax` 0.5 · `BaseDamage` 65 / 95 / 125 / 155 / 185 · `BaseDamageReduction` 5 / 7 / 9 / 11 / 13 · `CDROnHit` 0.75 · `PassiveScaling` 0.03

### R · Curse of the Sad Mummy
Amumu entangles surrounding enemy units in bandages, applying his Curse, damaging and stunning them.

**Infobulle** : Amumu flares out his bandages, Stunning for {{ rduration }} seconds, dealing {{ rcalculateddamage }} magic damage and applying Curse.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 150 / 125 / 100 s
- **Coût** : 100 / 150 / 200
- **Portée** : 550
- `RCalculatedDamage` = 200 / 300 / 400 + 80% AP
- Valeurs : `RDamage` 200 / 300 / 400 · `RDuration` 1.5 · `RCoefficient` 0.8

## Builds observés (haut niveau)
Source : 104 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Amumu Support]] : 87 parties · 54% de victoires · 1er objet [[Zeke's Convergence]]
- [[Amumu Jungle]] : 17 parties · 47% de victoires · 1er objet [[Liandry's Torment]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Amumu is highly dependent on teammates, so try laning with your friends for maximum effectiveness.
- Cooldown Reduction on Amumu is very strong, but it's often difficult to itemize for it. Grab the Golem buff whenever possible to gain Cooldown Reduction without sacrificing stats.
- Despair is very effective against other tanks, so make sure you're in range of opponents with the highest Health.

**Contre :**
- Avoid bunching up with other allies when Amumu has his ultimate available.
- Erratic movement, or hiding behind creep waves can make it difficult for Amumu to instigate a fight with Bandage Toss.
- Amumu's Despair makes purchasing primarily Health items a risky proposition.
