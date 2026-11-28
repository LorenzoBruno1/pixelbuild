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

Classes : [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 5704 apparitions : **3% de dégâts magiques**, soins 169/min, contrôle 0.7 s/min, encaisse 1117/min.
Profils : [[Profil AD]]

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
Source : 3688 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Jinx ADC]] : 3671 parties · 51% de victoires · 1er objet [[Hexoptics C44]]
- [[Jinx Mid]] : 17 parties · 47% de victoires · 1er objet [[Hexoptics C44]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Rockets aren't always the best choice! Jinx's minigun is incredibly powerful when fully ramped up. Switch to it whenever an enemy champion gets too close.
- Jinx's rockets deal full damage to all enemies in the explosion. Use them on minions in lane to hit nearby enemy champions without drawing minion aggro.
- When a fight starts try to stay on the edge of fray by poking with rockets and Zap!. Do not run in and unload with the minigun until you feel it is safe.

**Contre :**
- Jinx's minigun takes time to ramp up. If you see her poking with rockets try to jump on her and burst her down.
- Jinx's ultimate does less damage the closer you are to her.
- Jinx's snare grenades have a long cooldown and are her primary means of protecting herself. If she misses with them she will have a hard time escaping if engaged upon. 
