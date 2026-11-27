---
type: champion
id: Evelynn
key: 28
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 4
defense: 2
magic: 7
difficulty: 10
---
# Evelynn, Agony's Embrace

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 223 apparitions : **97% de dégâts magiques**, soins 382/min, contrôle 0.6 s/min, encaisse 1355/min.
Tags : #AP · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 642 | 98 |
| Régén PV | 8.5 | 0.75 |
| Mana | 315 | 42 |
| Régén ressource | 8.11 | 0.6 |
| Armure | 37 | 4.7 |
| RM | 32 | 2.05 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.667 | 2.1% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Demon Shade
When out of combat, Evelynn enters Demon Shade. Demon Shade heals Evelynn when she is low on health and grants Camouflage after level 6.

- `HealingThresholdTOOLTIP` = ByCharLevelBreakpoints + 250% AP
- `HealPerSecondTOOLTIP` = 15→150 (niv. 1→18)
- Valeurs : `DemonShadeTimer` 4 · `StealthDropTimer` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Hate Spike
Evelynn strikes out with her Lasher, dealing damage to the first unit hit. Then, Evelynn can shoot a line of spikes at nearby foes a few times.

**Infobulle** : Evelynn strikes with her Lasher, dealing {{ missiledamage }} magic damage to the first enemy hit and causing Evelynn's next 3 Attacks or Abilities on that unit to deal an additional {{ totalbonusdamage }} magic damage. Evelynn can Recast this Ability up to {{ qstackcount }} times.

Recast: Evelynn fires spikes through the nearest enemy, dealing {{ missiledamage }} magic damage to all enemies hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `MissileDamage` = 25 / 30 / 35 / 40 / 45 + 25% AP
- `TotalBonusDamage` = 15 / 25 / 35 / 45 / 55 + 25% AP
- Valeurs : `MissileBaseDamage` 30 / 35 / 40 / 45 / 50 · `BonusDamageBase` 15 / 25 / 35 / 45 / 55 · `CooldownRefund` 0.5 · `HateSpikeBaseDamage` 25 / 30 / 35 / 40 / 45 · `BonusDamageAPRatio` 0.25 · `HateSpikeAPRatio` 0.25 · `QStackCount` 3 · `FakeCD` 4

### W · Allure
Evelynn curses her target, causing her next attack or spell after a delay to charm her target and reduce their magic resist.

**Infobulle** : Evelynn marks a champion or monster for 5 seconds. If Evelynn hits the target with an Attack or Ability, she will expunge the mark, refund its cost, and Slow the target by {{ slowamount*100 }}% for {{ slowduration }} seconds.

If the mark lasts at least 2.5 seconds, expunging it has extra effects:Against champions: Charms them for {{ charmduration }} second(s) and removes {{ mrshred*100 }}% Magic Resist for {{ shredduration }} seconds.Against monsters: Charms them for {{ monstercharm }} seconds and deals {{ monsterdamagetotaltooltip }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 1200 / 1300 / 1400 / 1500 / 1600
- `MonsterDamageTotalTOOLTIP` = 250 / 300 / 350 / 400 / 450 + 60% AP
- Valeurs : `CharmDuration` 1.25 / 1.5 / 1.75 / 2 / 2.25 · `MonsterCharm` 3 / 3.25 / 3.5 / 3.75 / 4 · `MRShred` 0.35 / 0.375 / 0.4 / 0.425 / 0.45 · `ShredDuration` 4 · `MonsterDamage` 250 / 300 / 350 / 400 / 450 · `SlowAmount` 0.45 · `SlowDuration` 0.75 · `MonsterExtraCharm` 2 · `SlowDuringCharm` -0.45 · `ActualCD` 15 / 14 / 13 / 12 / 11 · `BuffDuration` 5 · `NonCharmSlowDuration` 1.5

### E · Whiplash
Evelynn whips her target with her Lasher, dealing damage. She then gains Move Speed for a short duration.

**Infobulle** : Evelynn whips an enemy, dealing {{ basedamage }} plus {{ percenthealthbasetooltip }} max Health magic damage. Evelynn gains {{ speedamount*100 }}% Move Speed for {{ speedduration }} seconds.

Entering Demon Shade refreshes this Ability's cooldown and empowers it. When this Ability is empowered, Evelynn dashes to the target and deals {{ empowereddamage }} plus {{ percenthealthempoweredtooltip }} max Health magic damage to her target and everyone she passes through instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 210
- `PercentHealthBaseTOOLTIP` = 3 + 1.5% AP
- `PercentHealthEmpoweredTOOLTIP` = 4 + 2.5% AP
- Valeurs : `BaseDamage` 60 / 90 / 120 / 150 / 180 · `EmpoweredDamage` 80 / 120 / 160 / 200 / 240 · `BasePercentHealth` 3 · `EmpoweredPercentHealth` 4 · `MonsterCap` 450 · `SpeedAmount` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `SpeedDuration` 2 · `MoveSpeed` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `MSDuration` 2 · `MonsterDamageCamp` 450

### R · Last Caress
Evelynn briefly goes untargetable and decimates the area in front of her before warping backwards a long distance.

**Infobulle** : Evelynn unleashes her demonic energy, dealing heavy damage, becoming Untargetable and teleporting backwards. She deals {{ damage }} magic damage, increased to {{ critdamage }} against enemies below 30% Health. Upon cast, set Demon Shade to a 1.25 second cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- `Damage` = 125 / 250 / 375 + 75% AP
- Valeurs : `CritMultiplier` 2.4 · `PassiveReset` 1.25 · `BaseDamage` 125 / 250 / 375 · `CritBonus` 1.4 · `CritTreshold` 0.3

## Builds observés (haut niveau)
Source : 150 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 150 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 144 | 96% | 50% |
| 1er objet : [[Stormsurge]] | 2 | 1% | 0% |
| 1er objet : [[Hextech Rocketbelt]] | 1 | 1% | 0% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Void Staff]] | 16 | 11% | 44% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 15 | 10% | 60% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Cryptbloom]] | 12 | 8% | 42% |
| Bottes : [[Sorcerer's Shoes]] | 97 | 65% | 52% |
| Bottes : [[Mercury's Treads]] | 14 | 9% | 57% |
| Bottes : [[Boots of Swiftness]] | 10 | 7% | 20% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 52 | 35% | 54% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 29 | 19% | 41% |
| Sorts : Flash + Smite | 150 | 100% | 49% |
| Compétences : Q>W>E (QEQWQRQWQWRWWEEREE) | 86 | 57% | 48% |
| Compétences : Q>E>W (QEWQQRQEQEREEWWRWW) | 62 | 41% | 52% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Sudden Impact]] · [[Relentless Hunter]] · Adaptive Force, Adaptive Force, Health | 14 | 9% | 50% |
| Runes : [[Stormraider's Surge]] · [[Axiom Arcanist]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Sudden Impact]] · [[Ultimate Hunter]] · Adaptive Force, Adaptive Force, Health | 13 | 9% | 54% |

**Objets les plus achetés** : [[Lich Bane]] 97% (50% V) · [[Rabadon's Deathcap]] 48% (54% V) · [[Shadowflame]] 37% (43% V) · [[Void Staff]] 22% (46% V) · [[Cryptbloom]] 13% (37% V) · [[Banshee's Veil]] 10% (67% V) · [[Stormsurge]] 10% (47% V) · [[Zhonya's Hourglass]] 5% (50% V) · [[Hextech Rocketbelt]] 5% (38% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Void Staff]] si ≥ 3 AP ennemis : vs magic damage, 19 parties, 47% V, ×2.3 plus souvent
- [[Cryptbloom]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 50% V, ×1.8 plus souvent

**Face à (même poste)** : [[Lee Sin]] 57% (14) · [[Graves]] 78% (9) · [[Nidalee]] 22% (9) · [[Hecarim]] 25% (8) · [[Kha'Zix]] 71% (7) · [[Viego]] 57% (7) · [[Sylas]] 71% (7) · [[Talon]] 33% (6) · [[Jarvan IV]] 67% (6) · [[Vi]] 50% (6)

## Conseils
**Avec :**
- Allure's arm time might seem long, but the Charm and magic resist shred put Evelynn at an exteme advantage so are worth the wait.
- While stealthed, pay attention to when you are (near) being detected by enemy champions. This is identified by the glowing yellow and red eyes over nearby enemy champions.
- If at low health, you can take advantage of Demon Shade's healing and Camouflage to return to the fight and surprise opponents.

**Contre :**
- Purchasing Vision Wards can help you detect Evelynn's location in order to prepare for her ambushes.
- A large share of Evelynn's threat is in her charm, 'Allure.' Protect allies marked with 'Allure' or, if you are marked, make sure allies are between you and where Evelynn may attack from.
- If you suspect Evelynn is about to ambush one of your teammates, let them know by pinging the minimap and typing in chat.
