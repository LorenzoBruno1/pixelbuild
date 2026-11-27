---
type: champion
id: Khazix
key: 121
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Healer, Assassin]
resource: Mana
attack: 9
defense: 4
magic: 3
difficulty: 6
---
# Kha'Zix, the Voidreaver

Classes : [[Assassin]]

## Profil mesuré en partie
Mesuré sur 392 apparitions : **7% de dégâts magiques**, soins 427/min, contrôle 0.3 s/min, encaisse 1514/min.
Tags : #AD · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 643 | 99 |
| Régén PV | 7.5 | 0.75 |
| Mana | 327 | 40 |
| Régén ressource | 7.59 | 0.5 |
| Armure | 32 | 4.2 |
| RM | 32 | 2.05 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.668 | 2.7% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Unseen Threat
Nearby enemies that are Isolated from their allies are marked. Kha'Zix's abilities have interactions with Isolated targets.

When Kha'Zix is not visible to the enemy team, he gains Unseen Threat, causing his next basic attack against an enemy champion to deal bonus magic damage and slow them for a few seconds.

- **Cooldown** : 0 s
- `TotalDamage` = ByCharLevelFormula + 50% bonus AD
- Valeurs : `SlowAmount` 0.25 · `SlowDuration` 2 · `IsolationRange` 375 · `BonusADRatio` 0.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Taste Their Fear
Deals physical damage to the target. Damage increased on Isolated targets. If he chooses to Evolve Reaper Claws, this refunds a percent of it's cooldown against Isolated targets. Kha'Zix also gains increased range on his basic attacks and Taste Their Fear.

**Infobulle** : Kha'Zix slashes a nearby enemy, dealing {{ spell.khazixq:basedamage }} physical damage. This deals {{ spell.khazixq:isodamage }} damage instead to enemies Isolated from their allies. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 20
- **Portée** : 325
- `{ba2719ef}` = 1
- `{8b6fe763}` = 0
- `BaseDamage` = EffectValue + 105% bonus AD
- Valeurs : `EvolutionIsolationCDRPercentage` 45 · `BonusADRatio` 1.05

### W · Void Spike
Kha'Zix fires exploding spikes that deal physical damage to enemies hit. Kha'Zix is healed if he is also within the explosion radius. If he chooses to Evolve Spike Racks, Void Spike now fires three spikes in a cone, slow enemies hit, and reveals enemy champions hit for 2 seconds. Isolated targets are slowed for extra.

**Infobulle** : Kha'Zix fires a spike dealing {{ basedamage }} physical damage to the first enemy hit in a small area. If Kha'Zix is inside the area, he restores {{ healamount }} Health{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 1000
- `{ba2719ef}` = 1
- `{8b6fe763}` = 0
- `BaseDamage` = EffectValue + 100% bonus AD
- `HealAmount` = 55 / 75 / 95 / 115 / 135 + 50% AP
- Valeurs : `BaseHeal` 55 / 75 / 95 / 115 / 135 · `HealAPRatio` 0.5 · `SlowPercentage` 40 · `SlowDuration` 2.25 · `IsolatedSlowPercentage` 60 · `IsolatedSlowDuration` 2.25

### E · Leap
Kha'Zix leaps to an area, dealing physical damage upon landing. If he chooses to Evolve Wings, Leap's range increases and the cooldown resets on champion kill or assist.

**Infobulle** : Kha'Zix leaps, dealing {{ totaldamage }} physical damage upon landing.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 50
- **Portée** : 700
- `{ba2719ef}` = 1
- `{8b6fe763}` = 0
- `TotalDamage` = EffectValue + 40% bonus AD
- Valeurs : `EvolvedLeapRange` 1000 · `BaseDamage` 65 / 100 / 135 / 170 / 205 · `ADRatio` 0.4

### R · Void Assault
Each rank allows Kha'Zix to evolve one of his abilities, giving it a unique additional effect. When activated, Kha'Zix becomes Invisible, triggering Unseen Threat and increasing Move Speed. If he chooses to Evolve Adaptive Cloaking, Void Assault gains increased Invisibility duration, and an additional use.

**Infobulle** : Active: Kha'Zix becomes Invisible for {{ stealthduration }} seconds and gains {{ bonusmovementspeedpercent*100 }}% Move Speed. Kha'zix may Recast this Ability once within {{ recastwindow }} seconds.

Passive: Leveling up this Ability allows Kha'zix to Evolve one of his Abilities, granting it additional effects.Taste Their Fear: Gain Ability range, Attack range, and lowers Cooldown by {{ spell.khazixq:effect4amount }}% against Isolated targets.Void Spike: Fires 3 spikes and Slows by {{ spell.khazixw:effect3amount }}%, increased against Isolated targets.Leap: Increased range and refreshes Cooldown on champion takedown.Void Assault: Invisibility duration lasts {{ evolvedstealthduration }} seconds and gains second Recast.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 100
- `{ba2719ef}` = 1
- `{8b6fe763}` = 0
- Valeurs : `StealthDuration` 1.25 · `RecastWindow` 12 · `BonusMovementSpeedPercent` 0.4 · `EvolutionsAvailable` 1 / 2 / 3 · `EvolvedStealthDuration` 2 · `RecastCD` 2 · `NumberOfCasts` 2 · `EvolvedNumberOfCasts` 3

## Builds observés (haut niveau)
Source : 269 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 269 parties · 54% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Umbral Glaive]] | 212 | 79% | 55% |
| 1er objet : [[Hubris]] | 23 | 9% | 56% |
| 1er objet : [[Youmuu's Ghostblade]] | 10 | 4% | 40% |
| Core : [[Umbral Glaive]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 35 | 13% | 66% |
| Core : [[Umbral Glaive]] → [[Bastionbreaker]] → [[Voltaic Cyclosword]] | 25 | 9% | 72% |
| Core : [[Umbral Glaive]] → [[Serpent's Fang]] → [[Voltaic Cyclosword]] | 22 | 8% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 115 | 43% | 56% |
| Bottes : [[Mercury's Treads]] | 30 | 11% | 53% |
| Bottes : [[Plated Steelcaps]] | 20 | 7% | 60% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 55 | 20% | 53% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 48 | 18% | 50% |
| Sorts : Flash + Smite | 244 | 91% | 55% |
| Sorts : Ghost + Smite | 24 | 9% | 46% |
| Compétences : Q>W>E (QWEQQRQWQWWRWEEERE) | 161 | 60% | 55% |
| Compétences : Q>E>W (QWEQQRQEQEEREWWWRW) | 107 | 40% | 51% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 62 | 23% | 56% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health | 19 | 7% | 53% |

**Objets les plus achetés** : [[Umbral Glaive]] 84% (55% V) · [[Voltaic Cyclosword]] 72% (58% V) · [[Edge of Night]] 35% (68% V) · [[Serpent's Fang]] 26% (51% V) · [[Serylda's Grudge]] 26% (66% V) · [[Bastionbreaker]] 25% (68% V) · [[Lord Dominik's Regards]] 14% (69% V) · [[Hubris]] 11% (59% V) · [[Profane Hydra]] 9% (54% V) · [[Youmuu's Ghostblade]] 9% (44% V) · [[Endless Hunger]] 7% (65% V) · [[Guardian Angel]] 5% (77% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Bastionbreaker]] si ≥ 3 AP ennemis : vs magic damage, 37 parties, 65% V, ×1.7 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 24 parties, 71% V, ×1.7 plus souvent
- [[Lord Dominik's Regards]] si ≥ 3 AD ennemis : vs physical damage, 24 parties, 79% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 18 parties, 44% V

**Face à (même poste)** : [[Lee Sin]] 55% (22) · [[Talon]] 62% (13) · [[Jarvan IV]] 46% (13) · [[Naafiri]] 50% (12) · [[Sylas]] 42% (12) · [[Viego]] 58% (12) · [[Graves]] 46% (11) · [[Wukong]] 70% (10) · [[Qiyana]] 89% (9) · [[Rengar]] 25% (8)

## Conseils
**Avec :**
- Enemies are considered isolated if they have no allies within a short distance. The damage of Taste Their Fear is massively increased against these targets.
- Unseen Threat activates when Kha'Zix cannot be seen by the enemy team. Reactivate by using brush or Void Assault. Don't forget to apply Unseen Threat by autoattacking enemy champions.
- Kha'Zix has a great deal of freedom to choose where and when to fight. Pick your battles carefully to succeed.

**Contre :**
- Taste Their Fear deals bonus damage to targets that are isolated. Gain an advantage by fighting near allied minions, champions, or turrets.
- Leap and Void Assault have long cooldowns. Kha'Zix is very vulnerable when these are not available.
