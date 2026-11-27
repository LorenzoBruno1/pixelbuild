---
type: champion
id: Zed
key: 238
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Assassin]
resource: Energy
attack: 9
defense: 2
magic: 1
difficulty: 7
---
# Zed, the Master of Shadows

Classes : [[Assassin]]

## Profil mesuré en partie
Mesuré sur 567 apparitions : **4% de dégâts magiques**, soins 171/min, contrôle 0.3 s/min, encaisse 1279/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 654 | 99 |
| Régén PV | 7 | 0.65 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 32 | 4.7 |
| RM | 29 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.651 | 3.3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Contempt for the Weak
Zed's basic attacks against low health targets deals bonus Magic Damage. This effect can only occur once every few seconds against the same enemy champion.

- **Portée** : 0
- `{6a1a62e9}` = ByCharLevelBreakpoints
- `{ad3d785f}` = {f3cbe7b2} + 0.02
- `TotalDamage` = StatBySubPart
- Valeurs : `CurrentHealthThreshold` 0.5 · `PerUnitCD` 10 · `MonsterDamageCap` 175 · `MonsterDamageMod` 0.75 · `ShenZedQuestKillCount` 2 · `ShenZedQuestBonus` 0.02

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Razor Shuriken
Zed and his shadows throw their shurikens.

Each shuriken deals damage to every enemy hit.

**Infobulle** : Zed and his Shadows throw their shurikens, each dealing {{ totaldamage }} physical damage to the first enemy they pass through, and {{ passthroughdamage }} physical damage to each additional enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 75 / 70 / 65 / 60 / 55
- **Portée** : 900
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 100% bonus AD
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `BonusADRatio` 1

### W · Living Shadow
Passive: Zed gains energy whenever he and his shadows strike an enemy with the same ability. Energy can only be gained once per cast ability.

Active: Zed's shadow dashes forward, remaining in place for a few seconds. Reactivating Living Shadow will cause Zed to switch positions with this shadow.

**Infobulle** : Passive: Zed gains {{ energyrestoredoublehit }} Energy whenever he and his Shadows strike an enemy with the same Ability.

Active: Zed's Shadow dashes forward, remaining in place for {{ shadowdurationtooltip }} seconds. Recasting this Ability will cause Zed to switch positions with this Shadow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 40 / 35 / 30 / 25 / 20
- **Portée** : 650
- Valeurs : `RecastRange` 2000 · `MimickRange` 25000 · `SwapTimeLimit` 5.25 · `EnergyRestoreDoubleHit` 30 / 35 / 40 / 45 / 50 · `ShadowDuration` 5.25 · `ShadowDurationTooltip` 5

### E · Shadow Slash
Zed and his Shadows slash, dealing damage to nearby enemies. Enemies hit by a Shadow's slash are slowed.

**Infobulle** : Zed and his Shadows slash, dealing {{ totaldamage }} physical damage to nearby enemies.

Each enemy champion hit by Zed's slash reduces Living Shadow's Cooldown by {{ shadowhitcdr }} seconds.

Enemies hit by a Shadow's slash are Slowed by {{ movespeedmod*-100 }}% for {{ slowduration }} seconds. Enemies hit by multiple slashes take no additional damage but are Slowed by {{ movespeedmodbonus*-100 }}% instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 / 4.5 / 4 / 3.5 / 3 s
- **Coût** : 40
- **Portée** : 290
- `TotalDamage` = 70 / 92.5 / 115 / 138 / 160 + 70% bonus AD
- Valeurs : `BaseDamage` 70 / 92.5 / 115 / 138 / 160 · `ADRatio` 0.7 · `MoveSpeedMod` -0.2 / -0.25 / -0.3 / -0.35 / -0.4 · `MoveSpeedModBonus` -0.3 / -0.375 / -0.45 / -0.525 / -0.6 · `SlowDuration` 1.5 · `ShadowHitCDR` 3 · `ZedRadius` 315 · `ShadowRadius` 290

### R · Death Mark
Zed becomes untargetable and dashes to an enemy champion, marking them. After 3 seconds the mark triggers, repeating a portion of all the damage Zed dealt to the target while they were marked.

**Infobulle** : Zed becomes Untargetable and dashes to an enemy champion, marking them. After {{ rdeathmarkduration }} seconds, the mark triggers, dealing {{ rcalculateddamage }} physical damage and repeating {{ rdamageamp*100 }}% of all damage dealt to the target by Zed while the mark was active.

The dash leaves a Shadow behind for {{ rshadowdurationdisplayed }} seconds. Zed can Recast this Ability to switch positions with this Shadow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Portée** : 625
- `{43a019eb}` = 7.5 + 0.5
- `RCalculatedDamage` = 100% AD
- Valeurs : `RDamageAmp` 0.25 / 0.4 / 0.55 · `RReactivateCD` 0.5 · `RShadowDurationDisplayed` 7.5 · `RDeathMarkDuration` 3 · `RCanSwapBuffDuration` 7.5 · `RGhostedDuration` 4 · `RVisionDuration` 0.5

## Builds observés (haut niveau)
Source : 349 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Mid : 244 parties · 46% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 173 | 71% | 53% |
| 1er objet : [[Hubris]] | 35 | 14% | 34% |
| 1er objet : [[Eclipse]] | 25 | 10% | 32% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Lord Dominik's Regards]] | 25 | 10% | 56% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Edge of Night]] | 18 | 7% | 67% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Serylda's Grudge]] | 13 | 5% | 46% |
| Bottes : [[Ionian Boots of Lucidity]] | 198 | 81% | 50% |
| Bottes : [[Mercury's Treads]] | 27 | 11% | 41% |
| Bottes : [[Gluttonous Greaves]] | 10 | 4% | 20% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 68 | 28% | 46% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 57 | 23% | 39% |
| Sorts : Flash + Ignite | 187 | 77% | 44% |
| Sorts : Flash + Teleport | 46 | 19% | 50% |
| Compétences : Q>E>W (QWEQQRQEQEEREWWWRW) | 242 | 99% | 46% |
| Compétences : E>Q>W (QEWQEREQEERW) | 1 | 0% | 0% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 24 | 10% | 38% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Jack Of All Trades]] / [[Cut Down]] · [[Legend Haste]] · Adaptive Force, Adaptive Force, Health Scaling | 23 | 9% | 52% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 87% (49% V) · [[Bastionbreaker]] 45% (50% V) · [[Lord Dominik's Regards]] 31% (51% V) · [[Serpent's Fang]] 26% (51% V) · [[Axiom Arc]] 25% (58% V) · [[Edge of Night]] 22% (57% V) · [[Serylda's Grudge]] 17% (49% V) · [[Hubris]] 16% (33% V) · [[Eclipse]] 14% (38% V) · [[Endless Hunger]] 14% (48% V) · [[Death's Dance]] 4% (44% V) · [[Maw of Malmortius]] 3% (57% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Endless Hunger]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 59% V, ×1.7 plus souvent
- [[Axiom Arc]] si ≥ 3 AP ennemis : vs magic damage, 30 parties, 57% V, ×1.6 plus souvent
- [[Serylda's Grudge]] si ≥ 2 healers ennemis : Anti-heal, 12 parties, 50% V, ×1.6 plus souvent
- [[Axiom Arc]] si ≥ 3 heavy CC ennemis : vs crowd control, 9 parties, 56% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 35% V

**Face à (même poste)** : [[Yone]] 43% (14) · [[Galio]] 50% (12) · [[Ahri]] 55% (11) · [[Akali]] 55% (11) · [[Yasuo]] 36% (11) · [[Sylas]] 55% (11) · [[Viktor]] 60% (10) · [[Twisted Fate]] 30% (10) · [[Orianna]] 56% (9) · [[Locke]] 44% (9)

### Jungle : 64 parties · 44% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 42 | 66% | 43% |
| 1er objet : [[Hubris]] | 17 | 27% | 59% |
| 1er objet : [[Youmuu's Ghostblade]] | 2 | 3% | 0% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Lord Dominik's Regards]] | 5 | 8% | 40% |
| Core : [[Hubris]] → [[Axiom Arc]] → [[Voltaic Cyclosword]] | 4 | 6% | 75% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Serpent's Fang]] | 4 | 6% | 25% |
| Bottes : [[Ionian Boots of Lucidity]] | 46 | 72% | 46% |
| Bottes : [[Mercury's Treads]] | 3 | 5% | 67% |
| Bottes : [[Gluttonous Greaves]] | 2 | 3% | 100% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 21 | 33% | 48% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 10 | 16% | 30% |
| Sorts : Flash + Smite | 64 | 100% | 44% |
| Compétences : Q>E>W (QEWQQRQEQEEREWWWRW) | 63 | 98% | 44% |
| Compétences : Q>W>E (QEWQQRQWQWR) | 1 | 2% | 0% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Treasure Hunter]] · Adaptive Force, Adaptive Force, Health Scaling | 28 | 44% | 50% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Sudden Impact]] · [[Treasure Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 5 | 8% | 60% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 88% (46% V) · [[Bastionbreaker]] 42% (41% V) · [[Axiom Arc]] 39% (60% V) · [[Lord Dominik's Regards]] 31% (55% V) · [[Hubris]] 31% (50% V) · [[Edge of Night]] 19% (50% V) · [[Serylda's Grudge]] 17% (55% V) · [[Serpent's Fang]] 16% (50% V) · [[Endless Hunger]] 9% (67% V) · [[Youmuu's Ghostblade]] 6% (25% V) · [[Eclipse]] 6% (0% V) · [[Black Cleaver]] 6% (25% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 2 assassins ennemis : vs burst, 14 parties, 50% V, ×2.1 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 13 parties, 62% V, ×1.5 plus souvent

**Face à (même poste)** : [[Lee Sin]] 25% (8) · [[Qiyana]] 43% (7) · [[Xin Zhao]] 40% (5) · [[Jarvan IV]] 50% (4) · [[Nidalee]] 50% (4) · [[Naafiri]] 67% (3) · [[Vi]] 0% (3)

### Top : 41 parties · 58% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Voltaic Cyclosword]] | 27 | 66% | 56% |
| 1er objet : [[Eclipse]] | 9 | 22% | 89% |
| 1er objet : [[Hubris]] | 2 | 5% | 0% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Lord Dominik's Regards]] | 7 | 17% | 43% |
| Core : [[Voltaic Cyclosword]] → [[Lord Dominik's Regards]] → [[Axiom Arc]] | 4 | 10% | 50% |
| Core : [[Voltaic Cyclosword]] → [[Bastionbreaker]] → [[Edge of Night]] | 3 | 7% | 67% |
| Bottes : [[Ionian Boots of Lucidity]] | 29 | 71% | 59% |
| Bottes : [[Mercury's Treads]] | 7 | 17% | 71% |
| Bottes : [[Plated Steelcaps]] | 2 | 5% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 18 | 44% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 7 | 17% | 71% |
| Sorts : Flash + Ignite | 25 | 61% | 52% |
| Sorts : Flash + Teleport | 12 | 29% | 67% |
| Compétences : Q>E>W (QWEQQRQEQEEREWWWRW) | 39 | 95% | 59% |
| Compétences : E>Q>W (QEWEEREQEQQRQWWWR) | 1 | 2% | 0% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Cosmic Insight]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 6 | 15% | 33% |
| Runes : [[First Strike]] · [[Cash Back]] · [[Triple Tonic]] · [[Jack Of All Trades]] / [[Legend Haste]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 5 | 12% | 80% |

**Objets les plus achetés** : [[Voltaic Cyclosword]] 88% (58% V) · [[Lord Dominik's Regards]] 49% (60% V) · [[Bastionbreaker]] 44% (61% V) · [[Edge of Night]] 29% (83% V) · [[Serpent's Fang]] 27% (73% V) · [[Eclipse]] 24% (80% V) · [[Axiom Arc]] 22% (33% V) · [[Endless Hunger]] 17% (57% V) · [[Serylda's Grudge]] 10% (75% V) · [[Death's Dance]] 7% (33% V) · [[Black Cleaver]] 7% (33% V) · [[Hubris]] 5% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 3 AD ennemis : vs physical damage, 10 parties, 60% V, ×1.7 plus souvent
- [[Bastionbreaker]] si ≥ 3 AP ennemis : vs magic damage, 12 parties, 67% V, ×1.6 plus souvent

**Face à (même poste)** : [[Malphite]] 50% (4) · [[Jayce]] 50% (4) · [[Singed]] 33% (3)

## Conseils
**Avec :**
- Saving energy and spell cooldowns until you use your ultimate will maximize Death Mark's damage.
- Quickly double tapping Living Shadow will teleport Zed to his shadow immediately for rapid escapes.
- Placing a Living Shadow before using Death Mark can give Zed a safe escape from combat.

**Contre :**
- Zed receives bonus effect from Attack Damage items he purchases, so Armor is super effective against him.
- After Zed uses his Living Shadow, he is at his most vulnerable as his damage, slow, and mobility are both dependent upon it.
- Zed's Shadow Slash can only slow you if his shadow hits you with it. 
