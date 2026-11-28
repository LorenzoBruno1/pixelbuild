---
type: champion
id: Diana
key: 131
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AP, Assassin]
resource: Mana
attack: 7
defense: 6
magic: 8
difficulty: 4
---
# Diana, Scorn of the Moon

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3462 apparitions : **89% de dégâts magiques**, soins 168/min, contrôle 0.3 s/min, encaisse 1893/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 109 |
| Régén PV | 6.5 | 0.85 |
| Mana | 375 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 31 | 4.3 |
| RM | 32 | 2.05 |
| AD | 57 | 0 |
| Vitesse d'attaque | 0.625 | 2% |
| Portée | 150 | |
| Vitesse | 345 | |

## Passif · Moonsilver Blade
Every third strike cleaves nearby enemies for an additional magic damage. After casting a spell, Diana gains Attack Speed for 5 seconds.

- **Cooldown** : 28 s
- `CleaveDamage` = ByCharLevelBreakpoints + 50% AP
- `BonusAS` = 0.15→0.35 (niv. 1→18)
- Valeurs : `APRatio` 0.5 · `BuffDuration` 5 · `AttackSpeedValue` 0.3 · `AttackCount` 3 · `MonsterMod` 2.7

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Crescent Strike
Unleashes a bolt of lunar energy in an arc dealing magic damage.

Afflicts enemies struck with Moonlight, revealing them if they are not stealthed for 3 seconds.

**Infobulle** : Diana unleashes an arc of lunar energy, dealing {{ totaldamage }} magic damage and marking with Moonlight for {{ moonlightduration }} seconds. 

Moonlight reveals enemies that are not stealthed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 50
- **Portée** : 900
- `TotalDamage` = 70 / 105 / 140 / 175 / 210 + 70% AP
- Valeurs : `MoonlightDuration` 3 · `BaseDamage` 70 / 105 / 140 / 175 / 210 · `APRatio` 0.7

### W · Pale Cascade
Diana creates three orbiting spheres that detonate on contact with enemies to deal damage in an area. She also gains a temporary shield that absorbs damage. If her third sphere detonates, the shield gains additional strength.

**Infobulle** : Diana creates three orbiting spheres for {{ shieldduration }} seconds that explode on contact, each dealing {{ totaldamage }} magic damage, up to a max of {{ totalmaxdamage }} damage.

Diana also gains {{ shieldvalue }} Shield for the same duration. When the last sphere detonates, she gains an additional {{ shieldvalue }} Shield and refreshes the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 13.5 / 12 / 10.5 / 9 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `ShieldValue` = 45 / 60 / 75 / 90 / 105 + 30% AP + 14% bonus Current HP
- `TotalDamage` = 20 / 32 / 44 / 56 / 68 + 18% AP
- Valeurs : `ShieldBase` 45 / 60 / 75 / 90 / 105 · `OrbDamage` 20 / 32 / 44 / 56 / 68 · `ShieldAPRatio` 0.3 · `ShieldDuration` 5 · `OrbAPRatio` 0.18 · `ShieldBHPRatio` 0.14

### E · Lunar Rush
Becomes the living embodiment of the vengeful moon, dashing to an enemy and dealing magic damage.

Lunar Rush has no cooldown when used to dash to an enemy afflicted with Moonlight. All other enemies will have the Moonlight debuff removed regardless of whether they were the target of Lunar Rush.

**Infobulle** : Diana becomes as the vengeful moon, dashing to an enemy and dealing {{ totaldamage }} magic damage. If the target is afflicted with Moonlight, this Ability's Cooldown is refreshed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 825
- `TotalDamage` = 50 / 70 / 90 / 110 / 130 + 60% AP
- Valeurs : `BaseDamage` 50 / 70 / 90 / 110 / 130 · `APRatio` 0.6 · `CDResetTime` 0.25

### R · Moonfall
Diana reveals and draws in all nearby enemies and slows them.

If Diana pulls in one or more enemy champions, the moonlight crashes down onto her after a short delay, dealing magic damage in an area around her, increased for each target beyond the first pulled.

**Infobulle** : Diana Pulls In, Slows by {{ slowtooltip }}%, and reveals nearby enemies for {{ slowduration }} seconds.

If Diana hits at least one enemy champion, she calls to the moon, dealing {{ rexplosiondamage }} magic damage plus {{ rmultihitamplification }} for each champion pulled beyond the first, up to a max of an additional {{ maxdamage }} damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 475
- `RExplosionDamage` = 200 / 300 / 400 + 60% AP
- `RMultiHitAmplification` = MultiHitAmp + 15% AP
- Valeurs : `Damage` 200 / 300 / 400 · `Delay` 1 · `SlowPotency` -0.4 / -0.5 / -0.6 · `SlowDuration` 2 · `SlowTooltip` 40 / 50 / 60 · `MultihitAmp` 35 / 60 / 85

## Builds observés (haut niveau)
Source : 2212 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Diana Mid]] : 1167 parties · 50% de victoires · 1er objet [[Stormsurge]]
- [[Diana Jungle]] : 944 parties · 52% de victoires · 1er objet [[Dusk and Dawn]]
- [[Diana Top]] : 83 parties · 54% de victoires · 1er objet [[Stormsurge]]
- [[Diana Support]] : 18 parties · 39% de victoires · 1er objet [[Stormsurge]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Landing Crescent Strike is critically important, but don't be afraid to miss. The cooldown is short and the mana cost is low.
- Consider when to cast Lunar Rush without Moonlight and when to wait for another Crescent Strike.
- Use Moonfall and Lunar Rush to stay on targets and activate Moonsilver Blade for extra damage.

**Contre :**
- Dodge Crescent Strike, or move to safety if you are affected by Moonlight.
- Pale Cascade orbs only last a few seconds. Avoid Diana and engage her after the shield dissipates.
- Diana can play very aggressively if she uses Lunar Rush without Moonlight, but you can punish her by slowing or stunning her when she has no way to get back into position.
