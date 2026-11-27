---
type: champion
id: Caitlyn
key: 51
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 8
defense: 2
magic: 2
difficulty: 6
---
# Caitlyn, the Sheriff of Piltover

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 459 apparitions : **3% de dégâts magiques**, soins 170/min, contrôle 0.6 s/min, encaisse 1068/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 107 |
| Régén PV | 3.5 | 0.55 |
| Mana | 315 | 40 |
| Régén ressource | 7.4 | 0.7 |
| Armure | 27 | 4.7 |
| RM | 33 | 1.1 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.681 | 4% |
| Portée | 650 | |
| Vitesse | 325 | |

## Passif · Headshot
Every few basic attacks, or against a target she has trapped or netted, Caitlyn will fire a headshot dealing bonus damage that scales with her critical strike chance. On trapped or netted targets, Caitlyn's Headshot attack range is doubled.

- `HeadShotBonusDamage` = StatBySubPart
- `HeadShotMinionBonusDamage` = StatBySubPart
- `BrushAttackTotal` = SumOfSubParts
- `{36ebd3cf}` = 100% stat9
- `{42962485}` = SumOfSubParts
- Valeurs : `CriticalStrikeScaling` 0.8 · `TowerCap` 2.5 · `AttacksPerHeadshot` 5 · `BrushStackBonus` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Piltover Peacemaker
Caitlyn revs up her rifle for 1 second to unleash a penetrating shot that deals physical damage (deals less damage to subsequent targets).

**Infobulle** : Caitlyn revs her rifle to fire a piercing shot dealing {{ initialdamage }} physical damage. After the bolt strikes the first target, it opens into a wider shot that deals {{ secondarydamage }} physical damage.

Enemies revealed by Yordle Snap Trap always take full damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 1250
- `InitialDamage` = 50 / 95 / 140 / 185 / 230 + StatBySubPart
- Valeurs : `BaseDamage` 50 / 95 / 140 / 185 / 230 · `SecondaryMult` 0.6 · `tADRatio` 1.25 / 1.45 / 1.65 / 1.85 / 2.05

### W · Yordle Snap Trap
Caitlyn sets a trap that, when sprung, reveals and immobilizes the enemy champion for 1.5 seconds, granting Caitlyn an empowered Headshot.

**Infobulle** : Caitlyn sets a trap that Roots the first champion that steps on it for {{ rootduration }} seconds and granting True Sight of them for 3 seconds. Traps last for {{ trapduration }} seconds, and {{ maximumtraps }} traps may be active at once. This Ability has {{ maximumcharges }} charges ({{ ammorechargetime }} second refresh).

Targets rooted by this Ability take an additional {{ headshotbonusdamage }} physical damage from Headshot.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 20
- **Portée** : 800
- `HeadShotBonusDamage` = 35 / 80 / 125 / 170 / 215 + 30% bonus AD
- Valeurs : `BaseDamage` 35 / 80 / 125 / 170 / 215 · `ADRatio` 0.3 · `TrapDuration` 30 / 35 / 40 / 45 / 50 · `MaximumTraps` 3 / 3 / 4 / 4 / 5 · `RootDuration` 1.5 · `MaximumCharges` 3 / 3 / 4 / 4 / 5

### E · 90 Caliber Net
Caitlyn fires a heavy net to slow her target. The recoil knocks Caitlyn back.

**Infobulle** : Caitlyn fires a net, pushing her backwards. The net Slows the first target hit by {{ slowamount }}% for {{ slowduration }} second and deals {{ netdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14 / 12 / 10 / 8 s
- **Coût** : 75
- **Portée** : 750
- `NetDamage` = 80 / 130 / 180 / 230 / 280 + 80% AP
- Valeurs : `Damage` 80 / 130 / 180 / 230 / 280 · `SlowDuration` 1 · `SlowAmount` 50

### R · Ace in the Hole
Caitlyn takes time to line up the perfect shot, dealing massive damage to a single target at a huge range. Enemy champions can intercept the bullet for their ally.

**Infobulle** : Caitlyn takes a moment to channel and line up the perfect shot, then she fires, dealing {{ rtotaldamage }} physical damage, but other enemy champions can intercept it. This Ability grants True Sight of the target during the channel.

Damage scales with Caitlyn's Critical Strike chance and Critical Strike Damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 90 s
- **Coût** : 100
- **Portée** : 3500
- `RTotalDamage` = 300 / 475 / 650 + 100% bonus AD
- Valeurs : `RBaseDamage` 300 / 475 / 650 · `RADRatio` 1 · `CriticalStrikeModifier` 0.3

## Builds observés (haut niveau)
Source : 262 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 262 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hexoptics C44]] | 124 | 47% | 52% |
| 1er objet : [[The Collector]] | 82 | 31% | 44% |
| 1er objet : [[Yun Tal Wildarrows]] | 22 | 8% | 46% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 45 | 17% | 51% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Rapid Firecannon]] | 29 | 11% | 52% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 19 | 7% | 47% |
| Bottes : [[Berserker's Greaves]] | 197 | 75% | 44% |
| Bottes : [[Gluttonous Greaves]] | 23 | 9% | 61% |
| Bottes : [[Boots of Swiftness]] | 11 | 4% | 55% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 113 | 43% | 43% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 99 | 38% | 50% |
| Sorts : Flash + Barrier | 176 | 67% | 46% |
| Sorts : Flash + Ghost | 51 | 20% | 45% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEE) | 249 | 95% | 48% |
| Compétences : Q>E>W (QEWQQRQEQER) | 8 | 3% | 12% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Coup de Grace]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health Scaling | 57 | 22% | 54% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 37 | 14% | 38% |

**Objets les plus achetés** : [[Infinity Edge]] 84% (49% V) · [[Hexoptics C44]] 53% (52% V) · [[Lord Dominik's Regards]] 42% (56% V) · [[The Collector]] 34% (43% V) · [[Rapid Firecannon]] 32% (53% V) · [[Stormrazor]] 11% (43% V) · [[Mortal Reminder]] 10% (52% V) · [[Yun Tal Wildarrows]] 9% (48% V) · [[Guardian Angel]] 8% (73% V) · [[Phantom Dancer]] 8% (52% V) · [[Bloodthirster]] 4% (46% V) · [[Immortal Shieldbow]] 3% (75% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rapid Firecannon]] si ≥ 3 AD ennemis : vs physical damage, 52 parties, 52% V, ×1.6 plus souvent

**Face à (même poste)** : [[Jhin]] 47% (34) · [[Yunara]] 41% (27) · [[Ezreal]] 56% (23) · [[Kai'Sa]] 69% (16) · [[Zeri]] 29% (14) · [[Jinx]] 46% (11) · [[Varus]] 36% (11) · [[Corki]] 44% (9) · [[Kalista]] 56% (9) · [[Xayah]] 44% (9)

## Conseils
**Avec :**
- Make use of her Yordle Snap Traps by placing them pre-emptively to ensure that you'll have one off of cooldown during combat.
- Avoid using Ace in the Hole in large team melees as it might be blocked by the wrong target.
- Fire 90 Caliber Net away from the opponent to close the gap or hop over walls.

**Contre :**
- Keep behind allied minions if Caitlyn is harassing you with Piltover Peacemaker (it deals less damage with each subsequent target).
- You can intercept Ace in the Hole's missile from hitting an ally if you stand in its path.
