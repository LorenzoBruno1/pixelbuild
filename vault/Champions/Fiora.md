---
type: champion
id: Fiora
key: 114
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Mana
attack: 10
defense: 4
magic: 2
difficulty: 3
---
# Fiora, the Grand Duelist

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 332 apparitions : **7% de dégâts magiques**, soins 664/min, contrôle 0.4 s/min, encaisse 2299/min.
Tags : #AD · #Healer · #Tank · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 105 |
| Régén PV | 8.5 | 0.55 |
| Mana | 300 | 60 |
| Régén ressource | 8 | 0.7 |
| Armure | 33 | 4.7 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.69 | 3.2% |
| Portée | 150 | |
| Vitesse | 345 | |

## Passif · Duelist's Dance
Fiora has revealed a Vital on this Champion. If she hits the Vital, she restores Health and gains Move Speed.

- **Portée** : 1100
- `PassiveHealAmount` = 35→100 (niv. 1→18)
- `PassiveDamageTotal` = 0.03 + 0.04% bonus AD
- Valeurs : `PassiveDamageADRatio` 0.0004 · `PassiveDamageBase` 0.03 · `MovementSpeedDuration` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Lunge
Fiora lunges in a direction and stabs a nearby enemy, dealing physical damage and applying on-hit effects.

**Infobulle** : Fiora lunges in a direction and stabs the closest enemy, ward, or structure, dealing {{ totaldamage }} physical damage. The strike will prioritize Vitals and enemies it will kill.

If Fiora strikes an enemy, this Ability's Cooldown is reduced by {{ cdrefundpercent*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 11.2 / 9.5 / 7.75 / 6 s
- **Coût** : 20
- `TotalDamage` = 70 / 80 / 90 / 100 / 110 + StatBySubPart
- Valeurs : `Damage` 70 / 80 / 90 / 100 / 110 · `bADRatio` 0.9 / 0.95 / 1 / 1.05 / 1.1 · `CDRefundPercent` 0.5

### W · Riposte
Fiora parries all incoming damage and disables for a short time, then stabs in a direction. This stab slows the first enemy champion hit, or stuns them if Fiora blocked an immobilizing effect with this ability.

**Infobulle** : Fiora parries all incoming damage, disables, and negative effects for {{ parryduration }} seconds, then stabs. The stab deals {{ stabdamage }} magic damage to the first champion hit and Slows Move Speed by {{ msslowpercent*-100 }}% and Attack Speed by {{ attackslowpercent*-100 }}%  for {{ ccduration }} seconds. If Fiora parries an Immobilizing effect, the stabbed enemy is Stunned rather than Slowed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 22 / 20 / 18 / 16 s
- **Coût** : 50
- **Portée** : 750
- `StabDamage` = 110 / 150 / 190 / 230 / 270 + 100% AP
- Valeurs : `BaseDamage` 110 / 150 / 190 / 230 / 270 · `ParryDuration` 0.75 · `CCDuration` 2 · `MSSlowPercent` -0.5 · `SmallBlockPercent` 0.03 · `BigBlockPercent` 0.15 · `AttackSlowPercent` -0.25

### E · Bladework
Fiora has increased attack speed for the next two attacks. The first attack slows the target, and the second attack will critically strike.

**Infobulle** : Fiora gains {{ aspercent*100 }}% Attack Speed for her next two Attacks. The first Attack Slows by {{ slowpercent*-100 }}% for {{ slowduration }} second. The second Attack always critically strikes for {{ attacktwopercenttad*100 }}% damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 40
- **Portée** : 425
- Valeurs : `BuffDuration` 3 · `SlowDuration` 1 · `SlowPercent` -0.3 · `ASPercent` 0.5 / 0.6 / 0.7 / 0.8 / 0.9 · `AttackOnePercentTAD` 1 · `AttackTwoPercentTAD` 1.6 / 1.7 / 1.8 / 1.9 / 2

### R · Grand Challenge
Fiora reveals all four Vitals on an enemy champion and gains Move Speed while near them. If Fiora hits all four Vitals or if the target dies after she has hit at least one, Fiora and her allies in the area are healed over the next few seconds.

**Infobulle** : Passive: Duelist's Dance Move Speed bonus is increased to {{ percentms*100 }}%.

Active: Fiora reveals all four Vitals on a champion for a max of {{ spell.fiorapassive:rdamagetotal }} max Health true damage and gains Duelist's Dance's Move Speed bonus while near the target.

If Fiora strikes all four Vitals within {{ markduration }} seconds or if the target dies after she has hit at least one, Fiora restores {{ healpersecondcalc }} Health per second to surrounding allied champions for {{ healduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 90 / 70 s
- **Coût** : 100
- **Portée** : 500
- `HealPerSecondCalc` = 80 / 105 / 130 + 70% bonus AD
- Valeurs : `MarkDuration` 8 · `PassiveAS` 0.3 / 0.4 / 0.5 · `PercentMS` 0.3 / 0.4 / 0.5 · `MSRingRadius` 500 · `HealDuration` 5 · `HealPerSecond` 80 / 105 / 130 · `HealRingRadius` 600 · `HealDurationExtension` 1 · `Ratio` 0.7

## Builds observés (haut niveau)
Source : 197 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 197 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Ravenous Hydra]] | 178 | 90% | 49% |
| 1er objet : [[Trinity Force]] | 7 | 4% | 71% |
| 1er objet : [[Eclipse]] | 7 | 4% | 29% |
| Core : [[Ravenous Hydra]] → [[Trinity Force]] → [[Death's Dance]] | 36 | 18% | 64% |
| Core : [[Ravenous Hydra]] → [[Death's Dance]] → [[Eclipse]] | 7 | 4% | 57% |
| Core : [[Ravenous Hydra]] → [[Endless Hunger]] → [[Blade of The Ruined King]] | 6 | 3% | 50% |
| Bottes : [[Plated Steelcaps]] | 80 | 41% | 49% |
| Bottes : [[Mercury's Treads]] | 55 | 28% | 56% |
| Bottes : [[Boots of Swiftness]] | 13 | 7% | 62% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 79 | 40% | 60% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 66 | 34% | 35% |
| Sorts : Flash + Ignite | 160 | 81% | 51% |
| Sorts : Flash + Teleport | 24 | 12% | 42% |
| Compétences : Q>E>W (QWEQQRQEQEREEWWRWW) | 189 | 96% | 49% |
| Compétences : Q>W>E (QWEQQRQWQWRWWEEREE) | 8 | 4% | 50% |
| Runes : [[Hail of Blades]] · [[Sudden Impact]] · [[Deep Ward]] · [[Treasure Hunter]] / [[Nimbus Cloak]] · [[Scorch]] · Adaptive Force, Adaptive Force, Health | 10 | 5% | 50% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Bone Plating]] · [[Unflinching]] · Attack Speed, Adaptive Force, Health Scaling | 8 | 4% | 50% |

**Objets les plus achetés** : [[Ravenous Hydra]] 95% (50% V) · [[Trinity Force]] 42% (61% V) · [[Death's Dance]] 38% (55% V) · [[Eclipse]] 17% (35% V) · [[Endless Hunger]] 15% (57% V) · [[Maw of Malmortius]] 12% (52% V) · [[Blade of The Ruined King]] 9% (50% V) · [[Hullbreaker]] 7% (79% V) · [[Spear of Shojin]] 6% (46% V) · [[Serpent's Fang]] 3% (0% V) · [[Hubris]] 2% (80% V) · [[Guardian Angel]] 2% (80% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 15 parties, 53% V, ×2.5 plus souvent
- [[Endless Hunger]] si ≥ 2 assassins ennemis : vs burst, 18 parties, 39% V, ×1.7 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 46 parties, 56% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 13 parties, 69% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 56 parties, 46% V

**Face à (même poste)** : [[Rumble]] 50% (10) · [[Ambessa]] 40% (10) · [[Teemo]] 56% (9) · [[Jax]] 50% (8) · [[Urgot]] 12% (8) · [[Irelia]] 38% (8) · [[Sett]] 57% (7) · [[Malphite]] 14% (7) · [[Camille]] 67% (6) · [[Aatrox]] 17% (6)

## Conseils
**Avec :**
- Thanks to Duelist's Dance, Fiora excels at quick trades. Use the Move Speed boost from striking a Vital to escape unscathed or set up for the next one.
- Grand Challenge allows Fiora to take down even the most durable opponents and then recover if successful, so do not hesitate to attack the enemy's front line.

**Contre :**
- Duelist's Dance shows you where Fiora will try to attack from, so be ready to punish her when she tries.
- Be careful when casting immobilizing disables on Fiora. If her Riposte is available, she can turn their power against you.
