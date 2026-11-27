---
type: champion
id: JarvanIV
key: 59
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 6
defense: 8
magic: 3
difficulty: 5
---
# Jarvan IV, the Exemplar of Demacia

Classes : [[Fighter]] · [[Tank]]

## Profil mesuré en partie
Mesuré sur 644 apparitions : **8% de dégâts magiques**, soins 291/min, contrôle 0.8 s/min, encaisse 2034/min.
Tags : #AD · #Tank

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 104 |
| Régén PV | 8 | 0.7 |
| Mana | 300 | 55 |
| Régén ressource | 6.5 | 0.45 |
| Armure | 36 | 4.6 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Martial Cadence
Jarvan's first basic attack on an enemy deals bonus physical damage based on their current Health. This effect cannot occur again on the same enemy for a few seconds.

- **Portée** : 0
- `TooltipCooldown` = ByCharLevelBreakpoints
- Valeurs : `MaximumCadenceDamage` 400 · `MinimumCadenceDamage` 20 · `TooltipCurrentHealthDamage` 0.08

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dragon Strike
Jarvan IV extends his lance, dealing physical damage and lowering the Armor of enemies in its path. Additionally, this will pull Jarvan to his Demacian Standard, knocking up enemies in his path.

**Infobulle** : Jarvan extends his lance, dealing {{ totaldamage }} physical damage and removing {{ basearshred*100 }}% Armor for {{ e3 }} seconds.

If the lance connects with Demacian Standard, Jarvan will pull himself to it, Knocking Up those in his path for 0.75 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 770
- `TotalDamage` = 90 / 130 / 170 / 210 / 250 + 145% bonus AD
- Valeurs : `BaseDamage` 90 / 130 / 170 / 210 / 250 · `BaseARShred` 0.1 / 0.14 / 0.18 / 0.22 / 0.26

### W · Golden Aegis
Jarvan IV calls upon the ancient kings of Demacia to shield him from harm and slow surrounding enemies.

**Infobulle** : Jarvan summons an aegis, Slowing nearby enemies by {{ baseslowamount*100 }}% for {{ e5 }} seconds and granting him a {{ totalshield }} Shield, increased by {{ bonusshield }} for each enemy champion hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 30
- **Portée** : 625
- `TotalShield` = EffectValue + 70% bonus AD
- `BonusShield` = 1.3% Current HP
- Valeurs : `BaseSlowAmount` 0.15 / 0.2 / 0.25 / 0.3 / 0.35

### E · Demacian Standard
Jarvan IV carries the pride of Demacia, passively granting him bonus Attack Speed. Activating Demacian Standard allows Jarvan IV to place a Demacian flag that deals magic damage on impact and grants Attack Speed to nearby allied champions.

**Infobulle** : Passive: Jarvan gains {{ permanentattackspeed*100 }}% Attack Speed.

Active: Jarvan throws a standard into the ground, dealing {{ totaldamage }} magic damage and granting allies near the standard {{ baseauraas*100 }}% Attack Speed for {{ e4 }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 55
- **Portée** : 860
- `TotalDamage` = EffectValue + 80% AP
- Valeurs : `EDashSpeed` 1400 · `EBehindJarvanCheck` 400 · `EKnockUpAoE` 180 · `PermanentAttackSpeed` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `APRatio` 0.8 · `BaseAuraAS` 0.2 / 0.225 / 0.25 / 0.275 / 0.3

### R · Cataclysm
Jarvan IV heroically leaps into battle at a target with such force that he terraforms the surrounding area to create an arena around them. Nearby enemies are damaged at the moment of impact.

**Infobulle** : Jarvan heroically leaps to an enemy Champion, dealing {{ damagecalc }} physical damage to them and surrounding enemies and creating an arena of impassable terrain around them for {{ wallduration }} seconds.

Jarvan can Recast to collapse the terrain.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 650
- `DamageCalc` = 200 / 325 / 450 + 180% bonus AD
- Valeurs : `BaseDamage` 200 / 325 / 450 · `WallDuration` 3.5

## Builds observés (haut niveau)
Source : 396 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 382 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Profane Hydra]] | 162 | 42% | 51% |
| 1er objet : [[Eclipse]] | 107 | 28% | 51% |
| 1er objet : [[Black Cleaver]] | 68 | 18% | 62% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 27 | 7% | 67% |
| Core : [[Profane Hydra]] → [[Bastionbreaker]] → [[Voltaic Cyclosword]] | 19 | 5% | 68% |
| Core : [[Profane Hydra]] → [[Death's Dance]] → [[Axiom Arc]] | 18 | 5% | 50% |
| Bottes : [[Plated Steelcaps]] | 131 | 34% | 62% |
| Bottes : [[Mercury's Treads]] | 123 | 32% | 51% |
| Bottes : [[Ionian Boots of Lucidity]] | 33 | 9% | 46% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 113 | 30% | 58% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 65 | 17% | 48% |
| Sorts : Flash + Smite | 382 | 100% | 52% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWR) | 375 | 98% | 52% |
| Compétences : Q>W>E (EQWQQRQWQWREWEW) | 2 | 0% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 112 | 29% | 49% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 23 | 6% | 39% |

**Objets les plus achetés** : [[Profane Hydra]] 45% (50% V) · [[Death's Dance]] 44% (60% V) · [[Black Cleaver]] 40% (58% V) · [[Eclipse]] 30% (51% V) · [[Voltaic Cyclosword]] 23% (56% V) · [[Guardian Angel]] 18% (70% V) · [[Axiom Arc]] 13% (52% V) · [[Bastionbreaker]] 11% (62% V) · [[Serpent's Fang]] 9% (56% V) · [[Maw of Malmortius]] 8% (53% V) · [[Sundered Sky]] 8% (38% V) · [[Endless Hunger]] 7% (57% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Black Cleaver]] si ≥ 3 heavy CC ennemis : vs crowd control, 16 parties, 56% V, ×1.6 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 85 parties, 51% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 85 parties, 58% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 69% V

**Face à (même poste)** : [[Lee Sin]] 49% (43) · [[Qiyana]] 45% (20) · [[Sylas]] 56% (16) · [[Graves]] 50% (16) · [[Naafiri]] 60% (15) · [[Nidalee]] 64% (14) · [[Jayce]] 38% (13) · [[Hecarim]] 54% (13) · [[Kha'Zix]] 54% (13) · [[Talon]] 36% (11)

### Support : 14 parties · 71% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Zeke's Convergence]] | 7 | 50% | 86% |
| 1er objet : [[Umbral Glaive]] | 3 | 21% | 67% |
| 1er objet : [[Locket of the Iron Solari]] | 1 | 7% | 0% |
| Core : [[Zeke's Convergence]] → [[Protoplasm Harness]] → [[Knight's Vow]] | 1 | 7% | 100% |
| Core : [[Zeke's Convergence]] → [[Redemption]] → [[Locket of the Iron Solari]] | 1 | 7% | 100% |
| Core : [[Umbral Glaive]] → [[Axiom Arc]] → [[Voltaic Cyclosword]] | 1 | 7% | 0% |
| Bottes : [[Mercury's Treads]] | 4 | 29% | 75% |
| Bottes : [[Plated Steelcaps]] | 4 | 29% | 75% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 21% | 67% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 7 | 50% | 71% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Oracle Lens]] | 4 | 29% | 75% |
| Sorts : Flash + Ignite | 6 | 43% | 67% |
| Sorts : Flash + Heal | 4 | 29% | 100% |
| Compétences : Q>E>W (EQWQQRQEQERE) | 7 | 50% | 71% |
| Compétences : E>W>Q (EQWEEREWEWRQWW) | 3 | 21% | 100% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Triumph]] · [[Legend Haste]] · Attack Speed, Health Scaling, Health | 2 | 14% | 100% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Relentless Hunter]] · [[Sudden Impact]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 14% | 50% |

**Objets les plus achetés** : [[Zeke's Convergence]] 64% (78% V) · [[Locket of the Iron Solari]] 43% (67% V) · [[Umbral Glaive]] 29% (75% V) · [[Protoplasm Harness]] 14% (100% V) · [[Voltaic Cyclosword]] 14% (50% V) · [[Serpent's Fang]] 14% (100% V) · [[Edge of Night]] 14% (50% V) · [[Knight's Vow]] 7% (100% V) · [[Redemption]] 7% (100% V) · [[Axiom Arc]] 7% (0% V) · [[Hollow Radiance]] 7% (100% V) · [[Titanic Hydra]] 7% (100% V)

## Conseils
**Avec :**
- You can use the Dragon Strike / Demacian Standard combo to get out of your own Cataclysm arenas.
- Split your basic attacks on different champions at the beginning of fights to maximize damage.
- Use Demacian Standard as a scouting tool when worried about incoming enemies.

**Contre :**
- Keep out of the path between Jarvan IV and his Demacian Standard to avoid being knocked up in the air.
- Cataclysm's terrain is a frightening force to fight against, but movement abilities can go through it.
