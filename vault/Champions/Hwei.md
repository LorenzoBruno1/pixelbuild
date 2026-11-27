---
type: champion
id: Hwei
key: 910
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 7
defense: 1
magic: 8
difficulty: 9
---
# Hwei, the Visionary

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 413 apparitions : **96% de dégâts magiques**, soins 87/min, contrôle 1.0 s/min, encaisse 1002/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 109 |
| Régén PV | 5.5 | 0.55 |
| Mana | 480 | 30 |
| Régén ressource | 7.5 | 0.75 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.69 | 2.5% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Signature of the Visionary
Hwei primes enemy champions he damages with his abilities for his signature finishing touch.

Hitting an enemy with a second damaging spell completes his signature, leaving it beneath them. The signature detonates after a short delay, dealing magic damage to all enemies in range.

- **Portée** : 0
- `TotalDamage` = 40→285 (niv. 1→18) + 35% AP
- Valeurs : `InkTimeout` 25000 · `Duration` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Subject: Disaster
Hwei envisions a series of disasters, allowing him to paint a devastating blow.

This ability replaces Hwei's abilities with damaging abilities: Devastating Fire, Severing Bolt, and Molten Fissure.

**Infobulle** : Hwei paints visions of disaster that deal large damage to enemies.

Devastating Fire
Hwei launches a blazing fast fireball that explodes on the first enemy hit, dealing {{ tooltip_qqdamage }} plus {{ tooltip_qqbonusdamage }}% max health magic damage.

Severing Bolt
Hwei strikes over far distances with a delayed lightning bolt, dealing {{ tooltip_qwdamage }} magic damage. Hitting an Isolated or Immobilized target increases the damage up to {{ tooltip_qwbonusdamage }} magic damage, based on the target's missing health.

Molten Fissure
Hwei unleashes a path of eruptions, dealing {{ tooltip_qedamage }} magic damage in an area and leaving behind pools of lava that Slow enemies by {{ spell.hweiqe:slowpercent }}% and deal {{ tooltip_qedamagepersecond }} magic damage per second for {{ spell.hweiqe:duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 80 / 90 / 100 / 110 / 120
- **Portée** : 0
- `Tooltip_QQDamage` = 50 / 80 / 110 / 140 / 170 + 80% AP
- `Tooltip_QWDamage` = 60 / 85 / 110 / 135 / 160 + 30% AP
- `Tooltip_QEDamage` = 20 / 35 / 50 / 65 / 80 + 30% AP
- `Tooltip_QEDamagePerSecond` = 20 / 35 / 50 / 65 / 80 + 24% AP
- Valeurs : `Tooltip_QQBaseDamage` 50 / 80 / 110 / 140 / 170 · `Tooltip_QQBonusDamage` 3 / 4 / 5 / 6 / 7 · `Tooltip_QWBaseDamage` 60 / 85 / 110 / 135 / 160 · `Tooltip_QWBonusDamageMult` 2 / 2.38 / 2.75 / 3.12 / 3.5 · `Tooltip_QEBaseDamage` 20 / 35 / 50 / 65 / 80 · `Tooltip_QEBaseDPS` 20 / 35 / 50 / 65 / 80

### W · Subject: Serenity
Hwei envisions a series of serenities, allowing him to paint invigorating settings.

This ability replaces Hwei's abilities with utility abilities: Fleeting Current, Pool of Reflection, and Stirring Lights.

**Infobulle** : Hwei paints visions of serenity that provide utility for himself and allied champions.

Fleeting Current
Hwei launches a current of swift waters in a line that grants allies {{ tooltip_wqmovespeed }} Move Speed.

Pool of Reflection
Hwei forms a protective pool that grants {{ tooltip_wwshieldamount }} Shields over time to allied champions inside reduced by {{ spell.hweiww:tooltipallymod*100 }}% for allies.

Stirring Lights
Hwei creates three swirling lights that empower his next three Abilities or Attacks to deal an additional {{ tooltip_weonhitdamage }} magic damage and restore {{ tooltip_weonhitmanarestore }} Mana each.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17.5 / 17 / 16.5 / 16 s
- **Coût** : 90 / 95 / 100 / 105 / 110
- **Portée** : 0
- `Tooltip_WQMoveSpeed` = 30 / 32.5 / 35 / 37.5 / 40 + 3% AP
- `Tooltip_WWShieldAmount` = 100 / 140 / 180 / 220 / 260 + 60% AP
- `Tooltip_WWStartShieldAmount` = 100 / 140 / 180 / 220 / 260 + 60% AP
- `Tooltip_WEOnHitDamage` = 20 / 30 / 40 / 50 / 60 + 15% AP
- Valeurs : `Tooltip_WQBaseMoveSpeed` 30 / 32.5 / 35 / 37.5 / 40 · `Tooltip_WQAreaDuration` 4 / 4.5 / 5 / 5.5 / 6 · `Tooltip_WWShieldAmountBase` 100 / 140 / 180 / 220 / 260 · `Tooltip_WEBaseOnHitDamage` 20 / 30 / 40 / 50 / 60 · `Tooltip_WEOnHitManaRestore` 45 / 50 / 55 / 60 / 65

### E · Subject: Torment
Hwei envisions a series of torments, allowing him to paint controlling visages.

This ability replaces Hwei's abilities with crowd control abilities: Grim Visage, Gaze of the Abyss, and Crushing Maw.

**Infobulle** : Hwei paints visions of torment that control enemies.

Grim Visage
Hwei launches a terrifying face that causes the first enemy hit to Flee for {{ tooltip_eqfleeduration }} second(s) and take {{ tooltip_eqdamage }} magic damage.

Gaze of the Abyss
Hwei forms an eye that lingers and provides vision locking onto the first enemy champion that enters and launching a homing missile that Roots the first enemy hit for {{ tooltip_ewrootduration }} seconds dealing {{ tooltip_ewdamage }} magic damage.

Crushing Maw
Hwei paints a set of jaws at a target location that Drags enemies to the center dealing {{ tooltip_eedamage }} magic damage and Slowing enemies caught by {{ tooltip_eeslowamount }}% decaying over 1.25 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12.5 / 12 / 11.5 / 11 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 0
- `Tooltip_EQDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- `Tooltip_EWDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- `Tooltip_EEDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- Valeurs : `Tooltip_EQBaseDamage` 70 / 110 / 150 / 190 / 230 · `Tooltip_EWBaseDamage` 70 / 110 / 150 / 190 / 230 · `Tooltip_EWRootDuration` 1.2 / 1.4 / 1.6 / 1.8 / 2 · `Tooltip_EEBaseDamage` 70 / 110 / 150 / 190 / 230 · `Tooltip_EESlowAmount` 40 / 47.5 / 55 / 62.5 / 70 · `Tooltip_EQFleeDuration` 1 / 1.12 / 1.25 / 1.38 / 1.5

### R · Spiraling Despair
Hwei paints a vision of pure despair. The first enemy champion struck becomes the center of an expanding painting that slows and damages nearby enemies. The vision explodes after reaching its maximum size or when the champion dies.

**Infobulle** : Hwei launches a vision of pure despair that sticks to an enemy champion for {{ duration }} seconds. The vision expands over time applying a Slow to enemies for {{ slowpercentperstack }}% stacking every 0.25 seconds, and dealing {{ damageovertime }} magic damage per second.

Upon completion, the vision shatters, dealing {{ damage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1300
- `Damage` = 200 / 325 / 450 + 80% AP
- `DamageOverTime` = 10 / 20 / 30 + 5% AP
- `TotalMaxDamage` = SumOfSubParts + 95% AP
- Valeurs : `RBaseDamage` 200 / 325 / 450 · `Duration` 3 · `BaseDamageOverTime` 10 / 20 / 30 · `SlowPercentPerStack` 10 · `SlowDuration` 0.35 · `MaxDamageHelper` 230 / 360 / 490

## Builds observés (haut niveau)
Source : 304 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Hwei Mid]] : 178 parties · 50% de victoires · 1er objet [[Blackfire Torch]]
- [[Hwei ADC]] : 92 parties · 54% de victoires · 1er objet [[Blackfire Torch]]
- [[Hwei Support]] : 23 parties · 39% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon
- [[Hwei Top]] : 11 parties · 55% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Calm down, breathe, and focus.
- Each stroke requires precision and intention.

**Contre :**
- Hwei needs to predict your positioning and take time to cast, catch him by surprise.
- Hwei's lightning is deadly but slow; it deals more damage when you are alone or unable to move.
- After Hwei paints a Torment spell he is vulnerable to being rushed down.
