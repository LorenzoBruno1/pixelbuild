---
type: champion
id: Twitch
key: 29
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 2
magic: 3
difficulty: 6
---
# Twitch, the Plague Rat

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 248 apparitions : **10% de dégâts magiques**, soins 128/min, contrôle 0.3 s/min, encaisse 1126/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 98 |
| Régén PV | 3.75 | 0.6 |
| Mana | 300 | 40 |
| Régén ressource | 7.25 | 0.7 |
| Armure | 27 | 4 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.679 | 3% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Deadly Venom
Twitch's basic attacks infect the target %i:OnHit% On-Hit, dealing true damage each second.

- **Portée** : 0
- `DamagePerSecond` = ByCharLevelBreakpoints + 3% AP
- Valeurs : `Duration` 6 · `MaxStacks` 6 · `APRatio` 0.03

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Ambush
Twitch becomes Camouflaged for a short duration and gains Move Speed. When leaving Camouflage, Twitch gains Attack Speed for a short duration.

When an enemy champion with Deadly Venom dies, Ambush's cooldown is reset.

**Infobulle** : Twitch Camouflages and gains {{ movespeedmod }}% Move Speed for {{ stealthduration }} seconds. The Move Speed increases to {{ hiddenspeed }}% while near an enemy champion that can't see him. After exiting Camouflage, Twitch gains {{ attackspeedmod*100 }}% Attack Speed for {{ attackspeedduration }} seconds.

When an enemy champion dies while afflicted with Venom, this Ability's Cooldown is refreshed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 s
- **Coût** : 40
- **Portée** : 20
- Valeurs : `AttackSpeedMod` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `AttackSpeedDuration` 6 · `StealthDuration` 10 / 11 / 12 / 13 / 14 · `MaxFadeTime` 1 · `StealthDetectionRange` 500 · `MoveSpeedMod` 10 · `HiddenSpeed` 30 · `MoveBonusRange` 1000

### W · Venom Cask
Twitch hurls a cask of venom that explodes in an area, slowing targets and applying deadly venom to the target.

**Infobulle** : Twitch hurls a cask that adds a stack of Deadly Venom to all enemies struck and leaves behind a toxic cloud that persists for {{ duration }} seconds.

Enemies that remain within the cloud are Slowed by {{ totalslowamount }}% and receive an additional stack of Deadly Venom each second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 70
- **Portée** : 950
- `TotalSlowAmount` = 30 / 35 / 40 / 45 / 50 + 6% AP
- Valeurs : `BaseSlowAmount` 30 / 35 / 40 / 45 / 50 · `Duration` 3 · `AoERadius` 300 · `SlowAPRatio` 0.06

### E · Contaminate
Twitch wreaks further havoc on poisoned enemies with a blast of his vile diseases.

**Infobulle** : Deals {{ basedamage }} physical damage to all nearby enemies affected by Deadly Venom, plus an additional {{ physicaldamageperstack }} physical damage and {{ magicdamageperstack }} magical damage per stack of Deadly Venom.

Max Damage: {{ maxphysicaldamage }} physical damage and {{ maxmagicdamage }} magical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 1200
- `PhysicalDamagePerStack` = 15 / 20 / 25 / 30 / 35 + 35% bonus AD
- `MagicDamagePerStack` = 35% AP
- `MaxPhysicalDamage` = 20 / 30 / 40 / 50 / 60 + ProductOfSubParts + StatBySubPart
- Valeurs : `BaseDamage` 20 / 30 / 40 / 50 / 60 · `BasePhysicalDamagePerStack` 15 / 20 / 25 / 30 / 35 · `bADRatioPerStack` 0.35 · `APRatioPerStack` 0.35 · `MaxStacks` 6

### R · Spray and Pray
Twitch unleashes the full power of his crossbow, shooting bolts over a great distance that pierce all enemies caught in their path.

**Infobulle** : Twitch unleashes his crossbow, gaining {{ bonusrange }} Attack Range and {{ bonusad }} Attack Damage, and causing his Attacks to become piercing bolts for {{ duration }} seconds. These bolts hit all enemies they pass through, but deal {{ falloffdamage*100 }}% less damage to subsequent targets, down to a minimum of {{ minimumfalloffdamage*100 }}% damage.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 90 s
- **Coût** : 100
- **Portée** : 1200
- Valeurs : `BonusRange` 300 · `FallOffDamage` 0.1 · `MinimumFallOffDamage` 0.6 · `BonusAD` 30 / 45 / 60 · `Duration` 6 · `OvershootMult` 0.3 · `OvershootMin` 250

## Builds observés (haut niveau)
Source : 131 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 120 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 51 | 42% | 59% |
| 1er objet : [[Yun Tal Wildarrows]] | 33 | 28% | 42% |
| 1er objet : [[Nashor's Tooth]] | 27 | 22% | 56% |
| Core : [[The Collector]] → [[Fiendhunter Bolts]] → [[Infinity Edge]] | 16 | 13% | 75% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Runaan's Hurricane]] | 13 | 11% | 62% |
| Core : [[Nashor's Tooth]] → [[Rabadon's Deathcap]] → [[Zhonya's Hourglass]] | 12 | 10% | 50% |
| Bottes : [[Berserker's Greaves]] | 83 | 69% | 52% |
| Bottes : [[Ionian Boots of Lucidity]] | 13 | 11% | 69% |
| Bottes : [[Boots of Swiftness]] | 6 | 5% | 17% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 37 | 31% | 51% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 36 | 30% | 44% |
| Sorts : Flash + Barrier | 57 | 48% | 47% |
| Sorts : Exhaust + Flash | 25 | 21% | 40% |
| Compétences : E>Q>W (QEWEEREQEQRQQ) | 96 | 80% | 52% |
| Compétences : E>W>Q (QEWEEREWEWRWW) | 21 | 18% | 43% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Axiom Arcanist]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 16 | 13% | 56% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 10 | 8% | 80% |

**Objets les plus achetés** : [[Infinity Edge]] 51% (57% V) · [[The Collector]] 45% (57% V) · [[Lord Dominik's Regards]] 35% (52% V) · [[Runaan's Hurricane]] 34% (49% V) · [[Fiendhunter Bolts]] 31% (54% V) · [[Yun Tal Wildarrows]] 28% (42% V) · [[Nashor's Tooth]] 22% (56% V) · [[Rabadon's Deathcap]] 18% (46% V) · [[Zhonya's Hourglass]] 15% (50% V) · [[Banshee's Veil]] 6% (43% V) · [[Guardian Angel]] 5% (67% V) · [[Blade of The Ruined King]] 5% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 64% V, ×2.7 plus souvent
- [[Yun Tal Wildarrows]] si ≥ 2 tanks ennemis : vs tanks, 23 parties, 52% V, ×1.9 plus souvent, **acheté en 1er**
- [[Runaan's Hurricane]] si ≥ 2 tanks ennemis : vs tanks, 27 parties, 63% V, ×1.6 plus souvent
- [[Rabadon's Deathcap]] si ≥ 2 healers ennemis : Anti-heal, 8 parties, 25% V, ×1.5 plus souvent

**Face à (même poste)** : [[Yunara]] 64% (11) · [[Kai'Sa]] 22% (9) · [[Ezreal]] 25% (8) · [[Aphelios]] 38% (8) · [[Kalista]] 57% (7) · [[Zeri]] 71% (7) · [[Jhin]] 50% (6) · [[Draven]] 60% (5) · [[Corki]] 50% (4) · [[Tristana]] 75% (4)

### Mid : 11 parties · 36% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Nashor's Tooth]] | 8 | 73% | 25% |
| 1er objet : [[The Collector]] | 2 | 18% | 50% |
| 1er objet : [[Dusk and Dawn]] | 1 | 9% | 100% |
| Core : [[Nashor's Tooth]] → [[Rabadon's Deathcap]] → [[Zhonya's Hourglass]] | 1 | 9% | 0% |
| Core : [[The Collector]] → [[Fiendhunter Bolts]] → [[Infinity Edge]] | 1 | 9% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 3 | 27% | 33% |
| Bottes : [[Boots of Swiftness]] | 2 | 18% | 50% |
| Bottes : [[Mercury's Treads]] | 2 | 18% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 4 | 36% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 4 | 36% | 25% |
| Sorts : Flash + Ignite | 10 | 91% | 40% |
| Sorts : Cleanse + Flash | 1 | 9% | 0% |
| Compétences : E>W>Q (QWEEEREWEWWWQQ) | 6 | 55% | 50% |
| Compétences : E>Q>W (EQWEEREQEQWRW) | 5 | 46% | 20% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 2 | 18% | 50% |
| Runes : [[Press the Attack]] · [[Presence of Mind]] · [[Legend Haste]] · [[Coup de Grace]] / [[Absolute Focus]] · [[Gathering Storm]] · Attack Speed, Adaptive Force, Health | 1 | 9% | 0% |

**Objets les plus achetés** : [[Nashor's Tooth]] 73% (25% V) · [[Rabadon's Deathcap]] 55% (50% V) · [[Zhonya's Hourglass]] 18% (0% V) · [[The Collector]] 18% (50% V) · [[Fiendhunter Bolts]] 18% (50% V) · [[Banshee's Veil]] 9% (0% V) · [[Dusk and Dawn]] 9% (100% V) · [[Infinity Edge]] 9% (0% V)

## Conseils
**Avec :**
- Twitch's Attack Speed is among the highest in the game; try purchasing items with on-hit effects such as Black Cleaver or Wit's End.
- Contaminate has a large range; apply as many stacks of Deadly Venom as possible before using it.
- You can catch up to an enemy out of attack range with Venom Cask.

**Contre :**
- Twitch is fragile. Work with teammates to focus on him when you're able to catch him out of Camouflage.
- Spell Shields won't block the damage from Deadly Venom, but they will block the effects Twitch can trigger with it.
- If you suspect Twitch has left the lane, let your teammates know that Twitch is ''MIA.''
