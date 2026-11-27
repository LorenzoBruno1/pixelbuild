---
type: champion
id: Rengar
key: 107
patch: "16.23.1"
classes: [Assassin, Fighter]
profile: [AD, Healer, Assassin]
resource: Ferocity
attack: 7
defense: 4
magic: 2
difficulty: 8
---
# Rengar, the Pridestalker

Classes : [[Assassin]] · [[Fighter]]

## Profil mesuré en partie
Mesuré sur 273 apparitions : **6% de dégâts magiques**, soins 528/min, contrôle 0.6 s/min, encaisse 1658/min.
Tags : #AD · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 104 |
| Régén PV | 6 | 0.5 |
| Ferocity | 4 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 34 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.667 | 3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Unseen Predator
While in Brush, Rengar leaps at his target with his basic attack.

Rengar generates Ferocity whenever he casts an ability. At Max Ferocity, his next ability is empowered.

Killing enemy champions awards trophies on Rengar's Bonetooth Necklace, granting bonus attack damage.

- `EmpoweredMS` = ByCharLevelBreakpoints
- Valeurs : `MaxFerocity` 4 · `InCombatTimer` 10 · `InCombatTimerVisual` 10 · `EmpoweredMSDuration` 1.5 · `RengarPassiveRangeIncrease` 620 · `LeapFerocityGeneration` 1 · `BonusLeapRange` 620

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Savagery
Rengar's next Attack brutally stabs his target for bonus damage.

Ferocity effect: deals increased damage and grants Attack Speed.

**Infobulle** : Rengar's next 2 Attacks gain {{ asbonus }}% Attack Speed. The first Attack deals {{ qtotaldamage }} physical damage.

Max Ferocity: The first Attack deals {{ empoweredqtotaldamage }} physical damage and grants Rengar {{ empoweredqas }} Attack Speed for {{ asduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 450
- `EmpoweredQAS` = ByCharLevelBreakpoints
- `QBonusDamage` = 20 / 55 / 90 / 125 / 160 + 5% AD
- `{d4a43abe}` = ByCharLevelBreakpoints + 20% AD
- `{95c7ca04}` = SumOfSubParts
- `{f2ca2500}` = SumOfSubParts
- `QTotalDamage` = 20 / 55 / 90 / 125 / 160 + 100% AD + 5% AD
- `EmpoweredQTotalDamage` = ByCharLevelBreakpoints + 100% AD + 20% AD
- Valeurs : `BaseDamage` 20 / 55 / 90 / 125 / 160 · `BaseADRatio` 0.05 · `BaseADRatioTooltip` 5 · `EmpoweredADRatio` 0.2 · `TowerMod` 0.6 · `ASDuration` 5 · `ASBonus` 40 · `BuffDuration` 3

### W · Battle Roar
Rengar lets out a battle roar, damaging enemies and healing for some of the recent damage he has taken.

Ferocity effect: additionally breaks crowd control effects.

**Infobulle** : Rengar roars, dealing {{ totaldamage }} magic damage to nearby enemies and restoring {{ damagepercentagehealed }}% of the damage taken in the last {{ healingwindow }} seconds as Health.

Max Ferocity: Deals {{ totaldamageempowered }} magic damage and additionally cleanses Rengar of crowd control.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 450
- `BonusMonsterDamage` = 65→130 (niv. 1→18)
- `TotalDamage` = 50 / 80 / 110 / 140 / 170 + 80% AP
- `TotalDamageEmpowered` = ByCharLevelFormula + 80% AP
- Valeurs : `BaseDamage` 50 / 80 / 110 / 140 / 170 · `DamagePercentageHealed` 50 · `APRatio` 0.8 · `EmpoweredAPRatio` 0.8 · `HealingWindow` 1.5 · `CCImmuneDuration` 1.5 · `MonsterHealingMod` 100

### E · Bola Strike
Rengar throws a bola, slowing the first target hit for a short duration.

Ferocity effect: roots the target.

**Infobulle** : Rengar throws a bola, dealing {{ totaldamage }} physical damage to the first enemy hit, revealing and Slowing them by {{ slowamount }}% for {{ ccduration }} seconds.

Max Ferocity: Deals {{ totalempowereddamage }} physical damage and Roots for {{ ccduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 1000
- `TotalDamage` = 55 / 100 / 145 / 190 / 235 + 80% bonus AD
- `TotalEmpoweredDamage` = ByCharLevelBreakpoints + 80% bonus AD
- Valeurs : `RevealDuration` 2 · `BaseDamage` 55 / 100 / 145 / 190 / 235 · `SlowAmount` 30 / 45 / 60 / 75 / 90 · `CCDuration` 1.75 · `BonusADRatio` 0.8

### R · Thrill of the Hunt
Rengar's predatory instincts take over, Camouflaging him and revealing the nearest enemy champion in a large radius around him. During Thrill of the Hunt, Rengar gains Move Speed and he can leap to the tracked enemy without being in brush, reducing their armor.

**Infobulle** : Passive: Rengar will also leap Attack when Camouflaged.

Active: Rengar gains {{ stealthms }}% Move Speed and True Sight in a small area around the nearest enemy champion for {{ stealthduration }} seconds.

After {{ fadetime }} seconds, Rengar becomes Camouflaged and can leap without being in Brush. Leaping to the nearest champion deals an additional {{ bonusdamage }} physical damage, shreds {{ armorshred }} Armor for {{ armorshredduration }} seconds, and ends this Ability.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Portée** : 2500 / 3000 / 3500
- `BonusDamage` = 100% AD
- Valeurs : `StealthDuration` 12 / 16 / 20 · `EnemyDetectionRange` 1600 · `SelfVisionRange` 2500 / 3000 / 3500 · `SelfRevealRange` 750 · `StealthMS` 40 / 50 / 60 · `FadeTime` 2 · `ArmorShred` 15 / 20 / 25 · `ArmorShredDuration` 4 · `LeapRange` 725

## Builds observés (haut niveau)
Source : 198 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 187 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Umbral Glaive]] | 157 | 84% | 52% |
| 1er objet : [[Hubris]] | 13 | 7% | 38% |
| 1er objet : [[Youmuu's Ghostblade]] | 6 | 3% | 33% |
| Core : [[Umbral Glaive]] → [[Lord Dominik's Regards]] → [[Edge of Night]] | 21 | 11% | 57% |
| Core : [[Umbral Glaive]] → [[Edge of Night]] → [[Profane Hydra]] | 18 | 10% | 67% |
| Core : [[Umbral Glaive]] → [[Lord Dominik's Regards]] → [[Profane Hydra]] | 15 | 8% | 53% |
| Bottes : [[Ionian Boots of Lucidity]] | 66 | 35% | 61% |
| Bottes : [[Plated Steelcaps]] | 5 | 3% | 100% |
| Bottes : [[Boots of Swiftness]] | 5 | 3% | 60% |
| Départ : [[Gustwalker Hatchling]] + [[Stealth Ward]] | 80 | 43% | 50% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 52 | 28% | 54% |
| Sorts : Flash + Smite | 187 | 100% | 50% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 180 | 96% | 51% |
| Compétences : Q>W>E (QWEQQRQEQWRWEWW) | 5 | 3% | 60% |
| Runes : [[Fleet Footwork]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 77 | 41% | 53% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 16 | 9% | 50% |

**Objets les plus achetés** : [[Umbral Glaive]] 87% (51% V) · [[Lord Dominik's Regards]] 50% (56% V) · [[Profane Hydra]] 50% (62% V) · [[Edge of Night]] 43% (60% V) · [[Serpent's Fang]] 29% (56% V) · [[Voltaic Cyclosword]] 9% (47% V) · [[Infinity Edge]] 8% (50% V) · [[Hubris]] 8% (43% V) · [[Mortal Reminder]] 5% (50% V) · [[Youmuu's Ghostblade]] 4% (43% V) · [[Guardian Angel]] 3% (80% V) · [[Bastionbreaker]] 3% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Edge of Night]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 75% V, ×1.7 plus souvent

**Face à (même poste)** : [[Qiyana]] 58% (19) · [[Lee Sin]] 39% (18) · [[Jarvan IV]] 22% (9) · [[Viego]] 25% (8) · [[Kha'Zix]] 75% (8) · [[Nidalee]] 33% (6) · [[Naafiri]] 60% (5) · [[Rek'Sai]] 80% (5) · [[Graves]] 80% (5) · [[Vi]] 60% (5)

### Support : 11 parties · 36% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Locket of the Iron Solari]] | 6 | 55% | 17% |
| 1er objet : [[Umbral Glaive]] | 5 | 46% | 60% |
| Core : [[Locket of the Iron Solari]] → [[Knight's Vow]] → [[Mikael's Blessing]] | 2 | 18% | 0% |
| Core : [[Umbral Glaive]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 1 | 9% | 100% |
| Core : [[Locket of the Iron Solari]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 1 | 9% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 4 | 36% | 50% |
| Bottes : [[Plated Steelcaps]] | 3 | 27% | 0% |
| Bottes : [[Mercury's Treads]] | 2 | 18% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 10 | 91% | 30% |
| Départ : [[Long Sword]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] + [[Oracle Lens]] | 1 | 9% | 100% |
| Sorts : Flash + Ignite | 10 | 91% | 40% |
| Sorts : Exhaust + Flash | 1 | 9% | 0% |
| Compétences : E>W>Q (EWQEEREWEWR) | 6 | 55% | 17% |
| Compétences : Q>E>W (QWEQQRQEQEREEW) | 5 | 46% | 60% |
| Runes : [[Arcane Comet]] · [[Nimbus Cloak]] · [[Transcendence]] · [[Scorch]] / [[Sudden Impact]] · [[Sixth Sense]] · Ability Haste, Adaptive Force, Health | 6 | 55% | 17% |
| Runes : [[Electrocute]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Relentless Hunter]] / [[Triumph]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health | 2 | 18% | 50% |

**Objets les plus achetés** : [[Locket of the Iron Solari]] 55% (17% V) · [[Umbral Glaive]] 46% (60% V) · [[Knight's Vow]] 46% (20% V) · [[Profane Hydra]] 27% (33% V) · [[Edge of Night]] 18% (50% V) · [[Mikael's Blessing]] 18% (0% V) · [[Voltaic Cyclosword]] 9% (100% V) · [[Abyssal Mask]] 9% (0% V) · [[Protoplasm Harness]] 9% (0% V) · [[Mortal Reminder]] 9% (0% V)

**Face à (même poste)** : [[Alistar]] 33% (3)

## Conseils
**Avec :**
- Use Rengar's ultimate to find and assassinate high priority targets in team fights and skirmishes.
- A lot of Rengar's power comes from empowered abilities he uses at the right moment - choose wisely!
- Make sure to take paths through brush when chasing opponents to take advantage of Rengar's passive.

**Contre :**
- Rengar gains an empowered ability when his resource bar is full. Try to confront him when it's low.
- Rengar's passive enables him to leap out of brush, so avoid fighting him when near bushes.
- Rengar puts an indicator over the nearest enemy champion when he is camouflaged during his ultimate.
