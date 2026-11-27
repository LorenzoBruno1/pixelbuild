---
type: champion
id: Jinx
key: 222
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 9
defense: 2
magic: 4
difficulty: 6
---
# Jinx, the Loose Cannon

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 408 apparitions : **3% de dégâts magiques**, soins 167/min, contrôle 0.6 s/min, encaisse 1091/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 105 |
| Régén PV | 3.75 | 0.5 |
| Mana | 260 | 50 |
| Régén ressource | 6.7 | 1 |
| Armure | 26 | 4.2 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.625 | 1% |
| Portée | 525 | |
| Vitesse | 325 | |

## Passif · Get Excited!
Jinx receives massively increased Move Speed and Attack Speed whenever she helps kill or destroy an enemy champions epic jungle monster, or structure.

- **Portée** : 0
- Valeurs : `BuffDuration` 6 · `ASBuff` 25 · `MSBuff` 175 · `MSDecayRate` 0.875 · `AssistMarkerDuration` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Switcheroo!
Jinx modifies her basic attacks by swapping between Pow-Pow, her minigun and Fishbones, her rocket launcher. Attacks with Pow-Pow grant Attack Speed, while attacks with Fishbones deal area of effect damage, gain increased range, but drain Mana and attack slower.

**Infobulle** : Jinx swaps weapons between Fishbones the rocket launcher and Pow-Pow the minigun.

While using the rocket launcher, Jinx's Attacks deal {{ rocketdamage }} physical damage to the target and nearby enemies, gain {{ rocketbonusrange }} range, cost Mana, and scale {{ rocketaspdpenalty*100 }}% less with bonus Attack Speed.

While using the minigun, Jinx's Attacks grant Attack Speed for {{ minigunattackspeedduration }} seconds, stacking up to {{ minigunattackspeedstacks }} times (+{{ minigunattackspeedmax }}% %i:scaleAS% max).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.9 s
- **Coût** : 20
- **Portée** : 600
- `RocketDamage` = 110% AD
- Valeurs : `RocketAoERadius` 250 · `RocketBonusRange` 100 / 125 / 150 / 175 / 200 · `MinigunAttackSpeedMax` 30 / 55 / 80 / 105 / 130 · `MinigunAttackSpeedDuration` 2.5 · `MinigunAttackSpeedStacks` 3 · `RocketTAD` 1.1 · `RocketASPDPenalty` 0.1

### W · Zap!
Jinx uses Zapper, her shock pistol, to fire a blast that deals damage to the first enemy hit, slowing and revealing it.

**Infobulle** : Jinx fires a shock blast that deals {{ totaldamage }} physical damage to the first enemy hit, Slows them by {{ slowpercent }}%, and reveals them for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 1450
- `TotalDamage` = 10 / 60 / 110 / 160 / 210 + 140% AD
- Valeurs : `JinxLowEndWCastTime` 0.4 · `JinxWASpeedCastTimeScalarPerHundrethSecond` 0.08 · `Damage` 10 / 60 / 110 / 160 / 210 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `SlowDuration` 2 · `ADRatio` 1.4

### E · Flame Chompers!
Jinx throws out a line of snare grenades that explode after 5 seconds, lighting enemies on fire. Flame Chompers will bite enemy champions who walk over them, rooting them in place.

**Infobulle** : Jinx tosses out 3 chompers that last for {{ grenadeduration }} seconds. They explode on contact with enemy champions, Rooting them for {{ rootduration }} seconds and dealing {{ totaldamage }} magic damage to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 20.5 / 17 / 13.5 / 10 s
- **Coût** : 90
- **Portée** : 925
- `TotalDamage` = 90 / 140 / 190 / 240 / 290 + 100% AP
- Valeurs : `Damage` 90 / 140 / 190 / 240 / 290 · `RootDuration` 1.5 · `GrenadeDuration` 5 · `GrenadeArmTime` 0.5

### R · Super Mega Death Rocket!
Jinx fires a super rocket across the map that gains damage as it travels. The rocket will explode upon colliding with an enemy champion, dealing damage to it and surrounding enemies based on their missing Health.

**Infobulle** : Jinx fires a rocket that explodes on the first enemy champion hit, dealing {{ damagefloor }} to {{ damagemax }} + {{ percentdamage }}% missing Health physical damage, gaining damage over the first second of travel time. Nearby enemies take {{ aoedamagemult*100 }}% Damage.

Missing Health damage cannot exceed {{ monsterexecutemax }} against Monsters.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 85 / 65 / 45 s
- **Coût** : 100
- `DamageFloor` = 20 / 35 / 50 + 12% bonus AD
- `DamageMax` = 200 / 350 / 500 + 120% bonus AD
- Valeurs : `BaseDamage` 20 / 35 / 50 · `MaxDamage` 200 / 350 / 500 · `PercentDamage` 25 / 30 / 35 · `AoEDamageMult` 0.8 · `MonsterExecuteMax` 1200 · `AoERadius` 400

## Builds observés (haut niveau)
Source : 233 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 233 parties · 51% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hexoptics C44]] | 114 | 49% | 50% |
| 1er objet : [[Yun Tal Wildarrows]] | 74 | 32% | 53% |
| 1er objet : [[Kraken Slayer]] | 34 | 15% | 53% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Runaan's Hurricane]] | 40 | 17% | 55% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Runaan's Hurricane]] | 23 | 10% | 52% |
| Core : [[Hexoptics C44]] → [[Lord Dominik's Regards]] → [[Runaan's Hurricane]] | 16 | 7% | 38% |
| Bottes : [[Berserker's Greaves]] | 194 | 83% | 54% |
| Bottes : [[Gluttonous Greaves]] | 26 | 11% | 38% |
| Bottes : [[Plated Steelcaps]] | 1 | 0% | 0% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 103 | 44% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 96 | 41% | 52% |
| Sorts : Flash + Barrier | 155 | 66% | 51% |
| Sorts : Flash + Ghost | 37 | 16% | 43% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 226 | 97% | 52% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 46 | 20% | 44% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health Scaling | 35 | 15% | 60% |

**Objets les plus achetés** : [[Runaan's Hurricane]] 65% (52% V) · [[Infinity Edge]] 62% (57% V) · [[Hexoptics C44]] 59% (51% V) · [[Lord Dominik's Regards]] 34% (59% V) · [[Yun Tal Wildarrows]] 32% (53% V) · [[Phantom Dancer]] 17% (60% V) · [[Kraken Slayer]] 15% (51% V) · [[Mortal Reminder]] 10% (67% V) · [[Guardian Angel]] 8% (72% V) · [[Mercurial Scimitar]] 3% (75% V) · [[Stormrazor]] 3% (50% V) · [[The Collector]] 3% (67% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Kraken Slayer]] si ≥ 2 assassins ennemis : vs burst, 22 parties, 46% V, ×2.2 plus souvent, **acheté en 1er**
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 50% V, ×2.1 plus souvent
- [[Lord Dominik's Regards]] si ≥ 3 heavy CC ennemis : vs crowd control, 15 parties, 80% V, ×1.9 plus souvent

**Face à (même poste)** : [[Kai'Sa]] 58% (24) · [[Yunara]] 71% (21) · [[Ezreal]] 44% (18) · [[Jhin]] 61% (18) · [[Zeri]] 38% (13) · [[Xayah]] 31% (13) · [[Caitlyn]] 55% (11) · [[Aphelios]] 40% (10) · [[Tristana]] 50% (8) · [[Draven]] 43% (7)

## Conseils
**Avec :**
- Rockets aren't always the best choice! Jinx's minigun is incredibly powerful when fully ramped up. Switch to it whenever an enemy champion gets too close.
- Jinx's rockets deal full damage to all enemies in the explosion. Use them on minions in lane to hit nearby enemy champions without drawing minion aggro.
- When a fight starts try to stay on the edge of fray by poking with rockets and Zap!. Do not run in and unload with the minigun until you feel it is safe.

**Contre :**
- Jinx's minigun takes time to ramp up. If you see her poking with rockets try to jump on her and burst her down.
- Jinx's ultimate does less damage the closer you are to her.
- Jinx's snare grenades have a long cooldown and are her primary means of protecting herself. If she misses with them she will have a hard time escaping if engaged upon. 
