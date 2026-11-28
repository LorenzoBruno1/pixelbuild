---
type: champion
id: Nautilus
key: 111
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 6
magic: 6
difficulty: 6
---
# Nautilus, the Titan of the Depths

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 5854 apparitions : **69% de dégâts magiques**, soins 118/min, contrôle 2.3 s/min, encaisse 2221/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 646 | 100 |
| Régén PV | 8.5 | 0.55 |
| Mana | 400 | 47 |
| Régén ressource | 8.65 | 0.5 |
| Armure | 39 | 4.95 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.706 | 1% |
| Portée | 175 | |
| Vitesse | 325 | |

## Passif · Staggering Blow
Nautilus' first Attack against a target deals increased physical damage and roots them briefly.

- **Portée** : 0
- `BonusDamage` = ByCharLevelFormula
- `TotalDamageTooltip` = ByCharLevelFormula + 100% AD
- `RootDuration` = ByCharLevelBreakpoints
- Valeurs : `PerTargetCD` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dredge Line
Nautilus hurls his anchor forward.  Colliding with an enemy pulls them and Nautilus together, dealing magic damage.  Colliding with terrain pulls Nautilus towards it.

**Infobulle** : Nautilus hurls his anchor forward. If it hits an enemy, Nautilus drags himself and the target together, dealing {{ qdamagecalc }} magic damage and Stunning them briefly. If the anchor hits terrain, Nautilus will drag himself towards it.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13 / 12 / 11 / 10 s
- **Coût** : 60
- **Portée** : 1150
- `QDamageCalc` = 85 / 125 / 165 / 205 / 245 + 90% AP
- Valeurs : `BaseDamage` 85 / 125 / 165 / 205 / 245 · `TerrainCDR` 0.5 · `TerrainMana` 0.5 · `TerrainReduction` 0.5 · `TerrainManaRefund` 0.5

### W · Titan's Wrath
Nautilus gains a temporary Shield.  While it persists, his Attacks deal damage over time to his target and surrounding enemies.

**Infobulle** : Nautilus gains a {{ shieldcalc }} Shield for {{ shieldduration }} seconds. While the Shield persists, Nautilus' Attacks deal an additional {{ dotdamagecalc }} magic damage over 2 seconds to his target and all surrounding enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60
- **Portée** : 350
- `DotDamageCalc` = 30 / 40 / 50 / 60 / 70 + 40% AP
- `ShieldCalc` = 50 / 60 / 70 / 80 / 90 + 8% / 9% / 10% / 11% / 12% Current HP
- Valeurs : `ShieldBase` 50 / 60 / 70 / 80 / 90 · `ShieldHealthRatio` 0.08 / 0.09 / 0.1 / 0.11 / 0.12 · `ShieldDuration` 6 · `DotDamageBase` 30 / 40 / 50 / 60 / 70 · `DotDamageAPRatio` 0.4

### E · Riptide
Nautilus creates three exploding waves around himself. Each explosion damages and slows enemies.

**Infobulle** : Nautilus creates three exploding waves around himself, each dealing {{ damagecalc }} magic damage to enemies in the area and Slows them by {{ slowpercent*100 }}% decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 600
- `DamageCalc` = 55 / 90 / 125 / 160 / 195 + 50% AP
- `MonsterBonusCalc` = 125 / 165 / 205 / 245 / 285 + 50% AP
- Valeurs : `DamageBase` 55 / 90 / 125 / 160 / 195 · `SlowPercent` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `SlowDuration` 1.25 · `MultiHitReduction` 0.5 · `DamageMonsterMod` 1.5 · `DamageAPRatio` 0.5 · `ExtraWavePenalty` 0.5 · `DamageRadius` 125 · `MonsterBonusDamage` 125 / 165 / 205 / 245 / 285

### R · Depth Charge
Nautilus fires a shockwave into the earth that chases an opponent. This shockwave rips up the earth above it, knocking enemies into the air. When it reaches the opponent, the shockwave erupts, knocking his target into the air and stunning them.

**Infobulle** : Nautilus fires a shockwave that chases an enemy champion, dealing {{ primarytargetdamage }} magic damage, Knocking them Up and Stunning them for {{ stunduration }} seconds. Other enemies hit by the shockwave are also Knocked Up and Stunned and take {{ secondarytargetdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 825
- `PrimaryTargetDamage` = 150 / 275 / 400 + 80% AP
- `SecondaryTargetDamage` = 125 / 175 / 225 + 40% AP
- Valeurs : `PrimaryDamage` 150 / 275 / 400 · `SecondaryDamage` 125 / 175 / 225 · `StunDuration` 1 / 1.5 / 2

## Builds observés (haut niveau)
Source : 3964 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Nautilus Support]] : 3908 parties · 50% de victoires · 1er objet [[Locket of the Iron Solari]]
- [[Nautilus Jungle]] : 30 parties · 37% de victoires · 1er objet [[Hextech Rocketbelt]]
- [[Nautilus Top]] : 26 parties · 42% de victoires · 1er objet [[Sunfire Aegis]] ⚠️ petit échantillon

## Conseils
**Avec :**
- While ganking, consider aiming Dredge Line at nearby terrain and following it up with Riptide for a higher hit rate.
- Riptide has a delayed blast timing on activation - you can use this while running away or when enemies are incoming to serve as a deterrent.

**Contre :**
- If Nautilus uses Riptide right next to you, hold in place until the ripple effect finishes before running. Running early will run straight into the secondary explosions, causing you to take additional damage and slow.
- While Nautilus is shielded, he is capable of dealing large amounts of area of effect damage with his basic attacks - consider taking down the shield if you have time.
