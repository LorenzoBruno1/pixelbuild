---
type: champion
id: Tryndamere
key: 23
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Fury
attack: 10
defense: 5
magic: 2
difficulty: 5
---
# Tryndamere, the Barbarian King

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 228 apparitions : **1% de dégâts magiques**, soins 587/min, contrôle 0.6 s/min, encaisse 2432/min.
Tags : #AD · #Healer · #Tank · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 696 | 108 |
| Régén PV | 8.5 | 0.9 |
| Fury | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 4.8 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.67 | 3.4% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Battle Fury
Tryndamere gains Fury for each attack, critical strike, and killing blow he makes. Fury passively increases his Critical Strike Chance and can be consumed with his Bloodlust spell.

- `PassiveCritConversionTooltip` = 0.5
- `{dc63b617}` = ByCharLevelBreakpoints
- Valeurs : `CherryFuryModifier` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bloodlust
Tryndamere thrives on the thrills of combat, increasing his Attack Damage as he is more and more wounded. He can cast Bloodlust to consume his Fury and heal himself.

**Infobulle** : Passive: Tryndamere thirsts for blood, gaining up to {{ maximumbonusad }} Attack Damage based on his missing Health.

Active: Tryndamere consumes his Fury, restoring {{ baseheal }} plus {{ healperfury }} Health per Fury (max: {{ maximumheal }}). {{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- `BaseHeal` = 30 / 40 / 50 / 60 / 70 + 30% AP
- `HealPerFury` = 0.5 / 0.95 / 1.4 / 1.85 / 2.3 + 1.2% AP
- `MaximumHeal` = 30 / 40 / 50 / 60 / 70 + 30% AP + ProductOfSubParts
- Valeurs : `BaseHealing` 30 / 40 / 50 / 60 / 70 · `BonusHealPerFury` 0.5 / 0.95 / 1.4 / 1.85 / 2.3 · `APRatio` 0.3 · `APRatioPerFury` 0.012 · `MaximumBonusAD` 20 / 35 / 50 / 65 / 80 · `RemainingHealthThreshold` 0.1

### W · Mocking Shout
Tryndamere lets out an insulting cry, decreasing surrounding champions' Attack Damage. Enemies with their backs turned to Tryndamere also have their Move Speed reduced.

**Infobulle** : Tryndamere hurls insults, reducing champions' Attack Damage by {{ adreduction*-1 }} for {{ reductionduration }} seconds and Slowing by {{ slowpotency*-100 }}% while cowering from him for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Portée** : 850
- Valeurs : `ADReduction` -20 / -35 / -50 / -65 / -80 · `SlowPotency` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `ReductionDuration` 4 · `SlowDuration` 3.25

### E · Spinning Slash
Tryndamere slices toward a target unit, dealing damage to enemies in his path.

**Infobulle** : Tryndamere spins through his enemies, dealing {{ totaldamage }} physical damage and generating {{ nonchampfurygain }} Fury per enemy hit, increased to {{ champfurygain }} Fury against enemy champions.

This Ability's Cooldown is reduced by {{ nonchampcdrefund }} seconds when Tryndamere critically strikes, and reduced by {{ champcdrefund }} seconds when critically striking a champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Portée** : 650
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 100% bonus AD + 80% AP
- Valeurs : `Damage` 80 / 120 / 160 / 200 / 240 · `ADRatio` 1 · `APRatio` 0.8 · `NonChampCDRefund` 0.75 · `ChampCDRefund` 1.5 · `NonChampFuryGain` 2 · `ChampFuryGain` 5 · `DamageAoE` 225

### R · Undying Rage
Tryndamere's lust for battle becomes so strong that he is unable to die, no matter how wounded he becomes.

**Infobulle** : Tryndamere becomes completely immune to death for {{ tryndrduration }} seconds, refusing to be reduced below {{ tryndrminhealth }} Health, and instantly gains {{ tryndrfurygain }} Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- Valeurs : `TryndRFuryGain` 50 / 75 / 100 · `TryndRMinHealth` 30 / 50 / 70 · `TryndRDuration` 5

## Builds observés (haut niveau)
Source : 137 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 112 parties · 36% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ravenous Hydra]] | 91 | 81% | 38% |
| 1er objet : [[Yun Tal Wildarrows]] | 11 | 10% | 36% |
| 1er objet : [[Profane Hydra]] | 2 | 2% | 0% |
| Core : [[Ravenous Hydra]] → [[Infinity Edge]] → [[Yun Tal Wildarrows]] | 11 | 10% | 55% |
| Core : [[Ravenous Hydra]] → [[Yun Tal Wildarrows]] → [[Lord Dominik's Regards]] | 8 | 7% | 12% |
| Core : [[Ravenous Hydra]] → [[Lord Dominik's Regards]] → [[Phantom Dancer]] | 6 | 5% | 17% |
| Bottes : [[Berserker's Greaves]] | 88 | 79% | 33% |
| Bottes : [[Mercury's Treads]] | 5 | 4% | 80% |
| Bottes : [[Boots of Swiftness]] | 5 | 4% | 20% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 25 | 22% | 36% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 25 | 22% | 20% |
| Sorts : Flash + Ignite | 80 | 71% | 36% |
| Sorts : Exhaust + Flash | 18 | 16% | 39% |
| Compétences : Q>E>W (EQQWQRQEQEREEWWRWW) | 111 | 99% | 36% |
| Compétences : E>Q>W (EQQWERQEQER) | 1 | 1% | 0% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Last Stand]] · [[Legend Alacrity]] · Adaptive Force, Adaptive Force, Health | 16 | 14% | 38% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Legend Alacrity]] · [[Last Stand]] · Attack Speed, Adaptive Force, Health | 13 | 12% | 38% |

**Objets les plus achetés** : [[Ravenous Hydra]] 81% (38% V) · [[Yun Tal Wildarrows]] 34% (40% V) · [[Lord Dominik's Regards]] 26% (38% V) · [[Phantom Dancer]] 24% (48% V) · [[Navori Flickerblade]] 20% (36% V) · [[Infinity Edge]] 19% (43% V) · [[Mortal Reminder]] 15% (29% V) · [[Endless Hunger]] 7% (50% V) · [[Blade of The Ruined King]] 7% (50% V) · [[The Collector]] 6% (29% V) · [[Serpent's Fang]] 4% (20% V) · [[Serylda's Grudge]] 4% (25% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Navori Flickerblade]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 33% V, ×2.2 plus souvent
- [[Lord Dominik's Regards]] si ≥ 3 AD ennemis : vs physical damage, 19 parties, 42% V, ×2.0 plus souvent
- [[Yun Tal Wildarrows]] si ≥ 2 tanks ennemis : vs tanks, 25 parties, 36% V, ×1.9 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 tanks ennemis : vs tanks, 19 parties, 42% V, ×1.9 plus souvent
- [[Lord Dominik's Regards]] si ≥ 2 assassins ennemis : vs burst, 19 parties, 42% V, ×1.9 plus souvent
- [[Phantom Dancer]] si ≥ 3 AP ennemis : vs magic damage, 13 parties, 54% V, ×1.5 plus souvent
- [[Infinity Edge]] si ≥ 3 AP ennemis : vs magic damage, 10 parties, 60% V, ×1.5 plus souvent

**Face à (même poste)** : [[Ambessa]] 50% (6) · [[Urgot]] 20% (5) · [[Jayce]] 60% (5) · [[Teemo]] 40% (5) · [[Malphite]] 25% (4) · [[K'Sante]] 50% (4) · [[Olaf]] 75% (4) · [[Warwick]] 0% (4) · [[Darius]] 50% (4) · [[Udyr]] 0% (3)

### Mid : 25 parties · 48% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ravenous Hydra]] | 21 | 84% | 48% |
| 1er objet : [[Profane Hydra]] | 2 | 8% | 100% |
| 1er objet : [[Yun Tal Wildarrows]] | 1 | 4% | 0% |
| Core : [[Ravenous Hydra]] → [[Infinity Edge]] → [[Yun Tal Wildarrows]] | 3 | 12% | 67% |
| Core : [[Ravenous Hydra]] → [[Mortal Reminder]] → [[Navori Flickerblade]] | 2 | 8% | 50% |
| Core : [[Ravenous Hydra]] → [[Lord Dominik's Regards]] → [[Essence Reaver]] | 2 | 8% | 100% |
| Bottes : [[Berserker's Greaves]] | 21 | 84% | 43% |
| Bottes : [[Ionian Boots of Lucidity]] | 2 | 8% | 100% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 9 | 36% | 56% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 5 | 20% | 40% |
| Sorts : Flash + Ignite | 16 | 64% | 44% |
| Sorts : Flash + Ghost | 5 | 20% | 60% |
| Compétences : Q>E>W (EQQWQRQEQEEERWWRW) | 25 | 100% | 48% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Last Stand]] · [[Legend Alacrity]] · Adaptive Force, Adaptive Force, Health | 5 | 20% | 80% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Ultimate Hunter]] / [[Legend Alacrity]] · [[Last Stand]] · Attack Speed, Adaptive Force, Health | 5 | 20% | 60% |

**Objets les plus achetés** : [[Ravenous Hydra]] 84% (48% V) · [[Navori Flickerblade]] 28% (57% V) · [[Phantom Dancer]] 24% (17% V) · [[Yun Tal Wildarrows]] 20% (60% V) · [[Lord Dominik's Regards]] 20% (60% V) · [[Infinity Edge]] 16% (75% V) · [[Mortal Reminder]] 16% (50% V) · [[Profane Hydra]] 8% (100% V) · [[The Collector]] 8% (100% V) · [[Essence Reaver]] 8% (100% V) · [[Serylda's Grudge]] 4% (100% V) · [[Wit's End]] 4% (0% V)

## Conseils
**Avec :**
- Delaying the activation of Undying Rage is a very effective way to make an enemy champion over-commit to trying to kill you.
- Bloodlust is an excellent way to heal Tryndamere. Try not to let it fade off before you activate it.
- If the enemy is stacking Armor, try building items like Last Whisper or Youmuu's Ghostblade.

**Contre :**
- Try harassing Tryndamere early so he can't kill minions and heal with Bloodlust.
- Remember, Tryndamere can only slow you if you are facing away from him.
- Most of Tryndamere's damage is physical. If he's getting too strong, consider buying a Thornmail.
