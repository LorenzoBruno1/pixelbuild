---
type: champion
id: Kalista
key: 429
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 8
defense: 2
magic: 4
difficulty: 7
---
# Kalista, the Spear of Vengeance

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 501 apparitions : **18% de dégâts magiques**, soins 199/min, contrôle 0.6 s/min, encaisse 1366/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 560 | 114 |
| Régén PV | 4 | 0.75 |
| Mana | 300 | 45 |
| Régén ressource | 6.3 | 0.8 |
| Armure | 24 | 5.2 |
| RM | 33 | 1.1 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.694 | 4.5% |
| Portée | 525 | |
| Vitesse | 330 | |

## Passif · Martial Poise
Enter a movement command while winding up Kalista's basic attack or Pierce to lunge a short distance when she launches her attack.

- **Portée** : 0
- `MoveSpeedMultiplier` = 280 + 200% Crit
- `{c3169619}` = 100% bonus stat4 + 1
- `{091295b4}` = 100% stat4
- `{5728f7e1}` = ClampSubParts
- Valeurs : `DashSpeedDivisor` 1.5 · `GameModeInteger` 1 · `ModesASCap` 6 · `ModesAStoADRatio` 0.7

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Pierce
Throw a fast moving spear that passes through enemies it kills.

**Infobulle** : Kalista hurls a spear, dealing {{ totaldamage }} physical damage to the first target hit. If this kills the target, the spear continues onward, carrying any Rend stacks to the next target hit.

Kalista can dash after using this Ability using Martial Poise.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1150
- `TotalDamage` = 10 / 75 / 140 / 205 / 270 + 105% AD
- Valeurs : `BaseDamage` 10 / 75 / 140 / 205 / 270 · `TotalADRatio` 1.05

### W · Sentinel
Gain bonus damage when Kalista and her Oathsworn strike the same target. 

Activate to send a soul to scout out the path, revealing the area in front of it.

**Infobulle** : Passive: When Kalista and her Oathsworn both Attack the same target, she deals {{ maxhealthdamage*100 }}% max Health magic damage. This effect has a {{ pertargetcooldown }} second Cooldown per target and a cap of {{ maximummonsterdamage }} to non-champions.

Active: Kalista sends a ghost to patrol an area for three laps. Champions spotted are revealed for 4 seconds. This ability has 2 charges ({{ ammorechargetooltip }} second refresh).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 30 s
- **Portée** : 5000
- Valeurs : `MarkDuration` 4 · `MaximumMonsterDamage` 100 / 125 / 150 / 175 / 200 · `MaxHealthDamage` 0.1 / 0.12 / 0.14 / 0.16 / 0.18 · `PerTargetCooldown` 10 · `AmmoRechargeTooltip` 90 / 80 / 70 / 60 / 50

### E · Rend
Attacks impale their targets with spears. Activate to rip the spears out, slowing and dealing escalating damage.

**Infobulle** : Passive: Kalista's spears linger in their target for 4 seconds, stacking any number of times.

Active: Kalista rips the spears from nearby enemies, dealing {{ normaldamage }} plus {{ additionaldamage }} physical damage per spear beyond the first. Slows enemies hit by {{ totalslowamount }} for {{ slowduration }} seconds.

If this Ability kills at least one target, its Cooldown is refreshed and it refunds {{ manarefund }} Mana.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 30
- **Portée** : 1000
- `NormalDamage` = 5 / 15 / 25 / 35 / 45 + 70% AD + 65% AP
- `AdditionalDamage` = 7 / 14 / 21 / 28 / 35 + 20% / 27.5% / 35% / 42.5% / 50% AD + 50% AP
- `TotalSlowAmount` = 0.1 / 0.18 / 0.26 / 0.34 / 0.42 + 0.05% AP
- Valeurs : `EpicMonsterDamageMod` 0.5 · `BaseDamage` 5 / 15 / 25 / 35 / 45 · `MaxSpears` 254 · `AdditionalBaseDamage` 7 / 14 / 21 / 28 / 35 · `ManaRefund` 10 / 15 / 20 / 25 / 30 · `SlowAmount` 0.1 / 0.18 / 0.26 / 0.34 / 0.42 · `SlowDuration` 2 · `AdditionalADRatio` 0.2 / 0.275 / 0.35 / 0.425 / 0.5 · `FakedCooldown` 10 / 9.5 / 9 / 8.5 / 8 · `APRatio` 0.65 · `SlowAPRatio` 0.0005 · `BaseADRatio` 0.7 · `AdditionalAPRatio` 0.5

### R · Fate's Call
Kalista teleports the Oathsworn ally to herself. They gain the ability to dash toward a position, knocking enemy champions back.

**Infobulle** : Kalista puts her Oathsworn into Stasis and draws them to herself for up to 4 seconds. The Oathsworn can click to launch themselves, stopping at the first champion hit and Knocking Back all nearby enemies. If the Oathsworn hits a champion, they are placed at their maximum attack range from it.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 140 / 120 s
- **Coût** : 100
- **Portée** : 1000
- Valeurs : `KnockupDuration` 1 / 1.5 / 2

## Builds observés (haut niveau)
Source : 359 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 319 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 311 | 98% | 49% |
| 1er objet : [[Blade of The Ruined King]] | 7 | 2% | 57% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 194 | 61% | 53% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Jak'Sho, The Protean]] | 11 | 3% | 64% |
| Core : [[Statikk Shiv]] → [[Wit's End]] → [[Guinsoo's Rageblade]] | 8 | 2% | 50% |
| Bottes : [[Gluttonous Greaves]] | 245 | 77% | 49% |
| Bottes : [[Berserker's Greaves]] | 40 | 12% | 65% |
| Bottes : [[Plated Steelcaps]] | 16 | 5% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 144 | 45% | 51% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 136 | 43% | 44% |
| Sorts : Flash + Barrier | 139 | 44% | 50% |
| Sorts : Exhaust + Flash | 97 | 30% | 50% |
| Compétences : E>Q>W (EQWEEREQEQRQQW) | 305 | 96% | 50% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWR) | 5 | 2% | 20% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health | 106 | 33% | 45% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health | 76 | 24% | 41% |

**Objets les plus achetés** : [[Statikk Shiv]] 98% (49% V) · [[Guinsoo's Rageblade]] 87% (51% V) · [[Terminus]] 65% (53% V) · [[Jak'Sho, The Protean]] 38% (51% V) · [[Randuin's Omen]] 12% (56% V) · [[Wit's End]] 8% (38% V) · [[Guardian Angel]] 5% (44% V) · [[Mercurial Scimitar]] 4% (36% V) · [[Blade of The Ruined King]] 3% (46% V) · [[Runaan's Hurricane]] 2% (50% V) · [[Kaenic Rookern]] 1% (0% V) · [[Bloodthirster]] 1% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Randuin's Omen]] si ≥ 2 assassins ennemis : vs burst, 26 parties, 54% V, ×2.6 plus souvent
- [[Randuin's Omen]] si ≥ 3 AD ennemis : vs physical damage, 24 parties, 62% V, ×1.7 plus souvent
- [[Berserker's Greaves]] si ≥ 2 tanks ennemis : vs tanks, 24 parties, 58% V

**Face à (même poste)** : [[Jhin]] 68% (37) · [[Yunara]] 40% (35) · [[Ezreal]] 57% (30) · [[Kai'Sa]] 59% (22) · [[Corki]] 44% (18) · [[Aphelios]] 75% (12) · [[Varus]] 18% (11) · [[Lucian]] 46% (11) · [[Zeri]] 40% (10) · [[Tristana]] 60% (10)

### Top : 26 parties · 58% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 23 | 88% | 65% |
| 1er objet : [[Guinsoo's Rageblade]] | 2 | 8% | 0% |
| 1er objet : [[Blade of The Ruined King]] | 1 | 4% | 0% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 13 | 50% | 54% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Jak'Sho, The Protean]] | 3 | 12% | 67% |
| Core : [[Statikk Shiv]] → [[Hextech Gunblade]] → [[Terminus]] | 1 | 4% | 100% |
| Bottes : [[Gluttonous Greaves]] | 11 | 42% | 64% |
| Bottes : [[Berserker's Greaves]] | 10 | 38% | 40% |
| Bottes : [[Plated Steelcaps]] | 4 | 15% | 75% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 15 | 58% | 53% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 9 | 35% | 67% |
| Sorts : Exhaust + Flash | 20 | 77% | 60% |
| Sorts : Flash + Barrier | 6 | 23% | 50% |
| Compétences : E>Q>W (EQEQEREQEQRQWWWRW) | 22 | 85% | 64% |
| Compétences : Q>E>W (EQEQQEQEQERRWWWRW) | 4 | 15% | 25% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 9 | 35% | 67% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health | 3 | 12% | 33% |

**Objets les plus achetés** : [[Guinsoo's Rageblade]] 96% (56% V) · [[Statikk Shiv]] 88% (65% V) · [[Terminus]] 62% (62% V) · [[Jak'Sho, The Protean]] 35% (44% V) · [[Blade of The Ruined King]] 15% (0% V) · [[Randuin's Omen]] 8% (0% V) · [[Hextech Gunblade]] 4% (100% V) · [[Mercurial Scimitar]] 4% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Terminus]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 50% V, ×1.9 plus souvent
- [[Berserker's Greaves]] si ≥ 3 AD ennemis : vs physical damage, 8 parties, 50% V
- [[Gluttonous Greaves]] si ≥ 2 assassins ennemis : vs burst, 9 parties, 56% V

**Face à (même poste)** : [[Jayce]] 33% (3)

### Mid : 14 parties · 64% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Statikk Shiv]] | 14 | 100% | 64% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Terminus]] | 9 | 64% | 67% |
| Core : [[Statikk Shiv]] → [[Guinsoo's Rageblade]] → [[Jak'Sho, The Protean]] | 1 | 7% | 100% |
| Bottes : [[Berserker's Greaves]] | 6 | 43% | 50% |
| Bottes : [[Mercury's Treads]] | 3 | 21% | 100% |
| Bottes : [[Gluttonous Greaves]] | 2 | 14% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 50% | 57% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 5 | 36% | 100% |
| Sorts : Exhaust + Flash | 10 | 71% | 70% |
| Sorts : Cleanse + Flash | 3 | 21% | 67% |
| Compétences : E>Q>W (EQEQEQEQEQRRWWWWRW) | 13 | 93% | 62% |
| Compétences : Q>E>W (EQEQEQQRQEERWW) | 1 | 7% | 100% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Triple Tonic]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 4 | 29% | 100% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 3 | 21% | 100% |

**Objets les plus achetés** : [[Statikk Shiv]] 100% (64% V) · [[Guinsoo's Rageblade]] 93% (69% V) · [[Terminus]] 64% (67% V) · [[Jak'Sho, The Protean]] 29% (75% V) · [[Randuin's Omen]] 7% (100% V) · [[Wit's End]] 7% (100% V)

**Face à (même poste)** : [[Twisted Fate]] 67% (3)

## Conseils
**Avec :**
- Rend is a valuable last hitting aid, since its cooldown resets if it kills a target. 
- Entering a move order once to trigger Martial Poise will not clear Kalista's basic attack target.
- Due to her passive, Kalista's Move Speed is effectively increased by Attack Speed.

**Contre :**
- Kalista's mobility is dependent upon attacking. This means it is low when she is outside of her attack range and that Attack Speed slows reduce the amount of distance she can cover in an engagement.
- Kalista cannot cancel her basic attack wind up. While she is very mobile, this offers a window to land spells on her if you anticipate when she will begin attacking.
- If you can break line of sight from Kalista, including through brush, her basic attacks will miss you, falling harmlessly to the ground.
