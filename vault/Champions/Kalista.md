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

Classes : [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 501 apparitions : **18% de dégâts magiques**, soins 199/min, contrôle 0.6 s/min, encaisse 1366/min.
Profils : [[Profil AD]]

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

- [[Kalista ADC]] : 319 parties · 49% de victoires · 1er objet [[Statikk Shiv]]
- [[Kalista Top]] : 26 parties · 58% de victoires · 1er objet [[Statikk Shiv]] ⚠️ petit échantillon
- [[Kalista Mid]] : 14 parties · 64% de victoires · 1er objet [[Statikk Shiv]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Rend is a valuable last hitting aid, since its cooldown resets if it kills a target. 
- Entering a move order once to trigger Martial Poise will not clear Kalista's basic attack target.
- Due to her passive, Kalista's Move Speed is effectively increased by Attack Speed.

**Contre :**
- Kalista's mobility is dependent upon attacking. This means it is low when she is outside of her attack range and that Attack Speed slows reduce the amount of distance she can cover in an engagement.
- Kalista cannot cancel her basic attack wind up. While she is very mobile, this offers a window to land spells on her if you anticipate when she will begin attacking.
- If you can break line of sight from Kalista, including through brush, her basic attacks will miss you, falling harmlessly to the ground.
