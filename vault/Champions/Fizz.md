---
type: champion
id: Fizz
key: 105
patch: "16.23.1"
classes: [Assassin, Fighter]
profile: [AP, Assassin]
resource: Mana
attack: 6
defense: 4
magic: 7
difficulty: 6
---
# Fizz, the Tidal Trickster

Classes : [[Classe Assassin]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3564 apparitions : **87% de dégâts magiques**, soins 137/min, contrôle 0.4 s/min, encaisse 1304/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 106 |
| Régén PV | 8 | 0.7 |
| Mana | 317 | 52 |
| Régén ressource | 6 | 0.8 |
| Armure | 26 | 4.6 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 3.1% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · Nimble Fighter
Fizz can move through units and takes a flat amount of reduced damage from all sources

- **Coût** : 40
- **Portée** : 600
- `DamageReductionCalc` = 4 + 1% AP
- `MonsterDamageReductionCalc` = 14 + 1% AP
- Valeurs : `DamageReduction` 4 · `DamageReductionMax` 0.5 · `MonsterDamageReduction` 14 · `APRatio` 0.01

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Urchin Strike
Fizz dashes through his target, dealing magic damage and applying on hit effects.

**Infobulle** : Fizz dashes through an enemy, dealing {{ totaldamage }} physical damage plus {{ qdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Coût** : 50
- **Portée** : 550
- `QDamage` = EffectValue + 55% AP
- `TotalDamage` = 100% AD

### W · Seastone Trident
Fizz's attacks bleed his enemies, dealing magic damage over several seconds. Fizz can empower his next attack to deal bonus damage and empower his further attacks for a short time.

**Infobulle** : Passive: Fizz's Attacks cause his enemies to bleed, dealing {{ dotdamage }} magic damage over {{ bleedduration }} seconds. 

Active: Fizz's next Attack deals an additional {{ activedamage }} magic damage. If this Attack kills its target, Fizz refunds {{ onkillmanarefund }} Mana and reduces the cooldown of this Ability to {{ onkillnewcooldown }} second. If it does not kill, Fizz's Attacks deal an additional {{ onhitbuffdamage }} magic damage for {{ onhitbuffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6 / 5 / 4 / 3 s
- **Coût** : 30 / 40 / 50 / 60 / 70
- **Portée** : 600
- `DoTDamage` = 30 / 45 / 60 / 75 / 90 + 25% AP
- `ActiveDamage` = 50 / 75 / 100 / 125 / 150 + 45% AP
- `OnHitBuffDamage` = 20 / 25 / 30 / 35 / 40 + 30% AP
- Valeurs : `DoTBaseDamage` 30 / 45 / 60 / 75 / 90 · `DoTRatio` 0.25 · `ActiveBaseDamage` 50 / 75 / 100 / 125 / 150 · `ActiveRatio` 0.45 · `OnHitBuffBaseDamage` 20 / 25 / 30 / 35 / 40 · `OnHitRatio` 0.3 · `BleedDuration` 3 · `DoTTicksPerSecond` 2 · `ActiveDuration` 4 · `OnHitBuffDuration` 5 · `OnKillManaRefund` 30 / 40 / 50 / 60 / 70 · `OnKillNewCooldown` 1 · `PassiveDoTDuration` 3 · `TurretMod` 0.5 · `BonusMonsterDamage` 90

### E · Playful / Trickster
Fizz hops into the air, landing gracefully upon his spear and becoming untargetable. From this position, Fizz can either slam the ground or choose to jump again before smashing back down.

**Infobulle** : Fizz hops onto his trident, becoming Untargetable for 0.75 seconds, after which he deals {{ edamage }} magic damage to nearby enemies and Slows them by {{ slowamount*100 }}% for {{ slowduration }} seconds. 

Fizz can Recast this Ability while Untargetable to dash again, which ends the effect early, deals damage in a smaller area, and doesn't Slow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Coût** : 75 / 80 / 85 / 90 / 95
- **Portée** : 400
- `EDamage` = 80 / 130 / 180 / 230 / 280 + 95% AP
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `SmallAoESize` 225 · `LargeAoESize` 375 · `SlowDuration` 2 · `SlowAmount` 0.4 / 0.45 / 0.5 / 0.55 / 0.6

### R · Chum the Waters
Fizz tosses a fish in a direction that attaches to any champion that touches it, slowing the target. After a short delay, a shark erupts from the ground, knocking up the target and knocking any nearby enemies aside. All enemies hit are dealt magic damage and slowed.

**Infobulle** : Fizz launches a fish that attaches to the first champion hit. The victim is afflicted with True Sight and Slowed by between 40% to 80% based on how far the fish travelled before attaching. 

After {{ detonationtime }} seconds a shark erupts on the target, Knocking Up the target with the fish for 1 second, Knocking Back everything else, and dealing between {{ smallsharkdamage }} to {{ bigsharkdamage }} magic damage based on how far the fish travelled before attaching.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1300
- `SmallSharkDamage` = 180 / 300 / 420 + 60% AP
- Valeurs : `SmallDamage` 180 / 300 / 420 · `SmallAPRatio` 0.6 · `MidDamageMulti` 1.25 · `LargeDamageMulti` 1.5 · `SmallFishSize` 200 · `MidFishSize` 325 · `BigFishSize` 450 · `MissileWidthTiers` 80 / 120 / 160 · `MaxDistance` 1300 · `DetonationTime` 2 · `SlowDuration` 2 · `SlowAmount` 60

## Builds observés (haut niveau)
Source : 2227 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Fizz Mid]] : 1878 parties · 50% de victoires · 1er objet [[Lich Bane]]
- [[Fizz Jungle]] : 211 parties · 49% de victoires · 1er objet [[Dusk and Dawn]]
- [[Fizz Support]] : 63 parties · 54% de victoires · 1er objet [[Lich Bane]]
- [[Fizz Top]] : 63 parties · 48% de victoires · 1er objet [[Lich Bane]]
- [[Fizz ADC]] : 12 parties · 42% de victoires · 1er objet [[Lich Bane]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Since Fizz can move through units, find opportunities in lane to walk through minions and apply Seastone Trident's passive - following it up with the ability's active attack after a few seconds.
- Fizz's ultimate ability, Chum the Waters, can be aimed at an enemy or towards the area where you think they'll be going.
- Fizz's spells scale off Ability Power - consider getting items like Zhonya's Hourglass or Banshee's Veil against teams that have high burst threat - and items like Lich Bane or Rabadon's Deathcap if you think you can survive without the Health.

**Contre :**
- Fizz's attacks becomes more deadly for a few seconds after he uses his empowered attack - keep him away while his trident is glowing!
- Fizz is a slippery target when his abilities are not on cooldown - bait him into using them early and follow up with crowd control or hard-hitting attacks!
