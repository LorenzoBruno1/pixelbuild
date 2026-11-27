---
type: champion
id: Vi
key: 254
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 5
magic: 3
difficulty: 4
---
# Vi, the Piltover Enforcer

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 312 apparitions : **0% de dégâts magiques**, soins 305/min, contrôle 1.0 s/min, encaisse 2015/min.
Tags : #AD · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 655 | 105 |
| Régén PV | 10 | 1 |
| Mana | 295 | 65 |
| Régén ressource | 8 | 0.65 |
| Armure | 30 | 4.7 |
| RM | 32 | 2.05 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.644 | 2% |
| Portée | 125 | |
| Vitesse | 340 | |

## Passif · Blast Shield
Vi charges a shield over time. The shield can be activated by hitting an enemy with an ability.

- **Portée** : 0
- `TotalShield` = 10% Current HP
- `ShieldCooldown` = ByCharLevelBreakpoints
- Valeurs : `ShieldDuration` 3 · `CDReductionOn3Hit` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Vault Breaker
Vi charges her gauntlets and unleashes a vault shattering punch, carrying her forward. Enemies she hits are knocked back and receive a stack of Denting Blows.

**Infobulle** : Begin Charging: Vi begins charging a powerful punch, Slowing herself by {{ selfslow }}%.

Release: Vi dashes forward dealing between {{ totaldamage }} and {{ maxdamagetooltip }} physical damage based on charge time and applying Denting Blows to all enemies hit. Vi stops upon colliding with an enemy champion, and Knocks them Back.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 10.5 / 9 / 7.5 / 6 s
- **Coût** : 50 / 60 / 70 / 80 / 90
- **Portée** : 250
- `TotalDamage` = 40 / 60 / 80 / 100 / 120 + 60% bonus AD
- Valeurs : `KnockbackDuration` 0.75 · `MinDamage` 40 / 60 / 80 / 100 / 120 · `MaxDamageMult` 2.5 · `MinionDamageMult` 1 · `MinDashRange` 250 · `ExtraDashRangeAtMaxCharge` 475 · `DashWallCheating` 50 · `ADRatio` 0.6 · `CanceledRefundTime` 3 · `ManaRefundPercent` 0.5 · `SelfSlow` 15 · `ChargeDuration` 6 · `VFXChargeDuration` 5

### W · Denting Blows
Vi's punches break her opponent's Armor, dealing bonus damage and granting her Attack Speed.

**Infobulle** : Passive: Every 3rd Attack on the same target deals an additional {{ totaldamagetooltip }} max Health physical damage, removes {{ shredamount }}% Armor and grants Vi {{ attackspeed }}% Attack Speed for {{ sharedbuffsduration }} seconds. It also reduces the remaining Cooldown of Blast Shield by {{ spell.vipassive:cdreductionon3hit }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 750
- `TotalDamageTooltip` = 4 / 5 / 6 / 7 / 8 + 3.5% bonus AD
- Valeurs : `ADCoefficient` 0.035 · `MaxHealthDamage` 4 / 5 / 6 / 7 / 8 · `SharedBuffsDuration` 4 · `AttackSpeed` 30 / 35 / 40 / 45 / 50 · `ShredAmount` 20 · `MonsterDamageCap` 300 · `MarkerBuffDuration` 4 · `StacksBeforeEffect` 2

### E · Relentless Force
Vi's next attack blasts through her target, dealing damage to enemies behind it.

**Infobulle** : Vi's next Attack deals {{ totaldamagetooltip }} physical damage to the target and enemies behind them.

This Ability has 2 charges ({{ ammorechargetime }} second refresh).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1 s
- **Coût** : 26 / 32 / 38 / 44 / 50
- `TotalDamageTooltip` = 10 / 35 / 60 / 85 / 110 + 110% AD + 100% AP
- `{36ebd3cf}` = 100% stat9 + -1
- Valeurs : `ADRatio` 1.1 · `BaseDamage` 10 / 35 / 60 / 85 / 110 · `BonusRange` 50 · `AttackBuffDuration` 6 · `StaticCooldown` 1

### R · Cease and Desist
Vi runs down an enemy, knocking aside anyone in the way. When she reaches her target she knocks it into the air, jumps after it, and slams it back into the ground.

**Infobulle** : Vi singles out an enemy champion, revealing them and dashing unstoppably towards them. Upon reaching them, Vi Knocks them Up for {{ rstunduration }} seconds and deals {{ damage }} physical damage.

Any other enemies Vi collides with are dealt damage, knocked aside, and Stunned for {{ secondarytargetstunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 115 / 90 s
- **Coût** : 100
- **Portée** : 800
- `Damage` = 150 / 250 / 350 + 90% bonus AD
- Valeurs : `RBaseSpeed` 800 · `RStunDuration` 1.3 · `RBaseDamage` 150 / 250 / 350 · `SecondaryTargetDamageMultiplier` 1 · `SecondaryTargetKnockbackDistance` 350 · `SecondaryTargetStunDuration` 0.75 · `SecondaryTargetKnockbackDuration` 0.25 · `RBonusADRatio` 0.9

## Builds observés (haut niveau)
Source : 196 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 196 parties · 55% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Trinity Force]] | 166 | 85% | 55% |
| 1er objet : [[Black Cleaver]] | 6 | 3% | 67% |
| 1er objet : [[The Collector]] | 5 | 3% | 60% |
| Core : [[Trinity Force]] → [[Guardian Angel]] → [[Black Cleaver]] | 33 | 17% | 73% |
| Core : [[Trinity Force]] → [[Black Cleaver]] → [[Death's Dance]] | 27 | 14% | 52% |
| Core : [[Trinity Force]] → [[Black Cleaver]] → [[Maw of Malmortius]] | 6 | 3% | 83% |
| Bottes : [[Plated Steelcaps]] | 91 | 46% | 62% |
| Bottes : [[Mercury's Treads]] | 56 | 29% | 61% |
| Bottes : [[Berserker's Greaves]] | 2 | 1% | 100% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] + [[Stealth Ward]] | 69 | 35% | 62% |
| Départ : [[Gustwalker Hatchling]] + [[Health Potion]] | 24 | 12% | 50% |
| Sorts : Flash + Smite | 196 | 100% | 55% |
| Compétences : Q>W>E (WEQQQRQWQWRWWEE) | 114 | 58% | 60% |
| Compétences : Q>E>W (WEQQQRQEQEREEWW) | 78 | 40% | 51% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 26 | 13% | 54% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Haste]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 23 | 12% | 35% |

**Objets les plus achetés** : [[Trinity Force]] 86% (56% V) · [[Black Cleaver]] 66% (57% V) · [[Guardian Angel]] 28% (72% V) · [[Death's Dance]] 24% (56% V) · [[The Collector]] 8% (47% V) · [[Sterak's Gage]] 8% (67% V) · [[Maw of Malmortius]] 6% (75% V) · [[Sundered Sky]] 5% (80% V) · [[Voltaic Cyclosword]] 5% (56% V) · [[Lord Dominik's Regards]] 4% (57% V) · [[Eclipse]] 2% (50% V) · [[Youmuu's Ghostblade]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Death's Dance]] si ≥ 2 tanks ennemis : vs tanks, 27 parties, 52% V, ×1.5 plus souvent
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 32 parties, 66% V
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 68 parties, 63% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 11 parties, 73% V

**Face à (même poste)** : [[Lee Sin]] 58% (31) · [[Qiyana]] 27% (15) · [[Taliyah]] 67% (9) · [[Jarvan IV]] 67% (9) · [[Talon]] 78% (9) · [[Hecarim]] 38% (8) · [[Naafiri]] 62% (8) · [[Jayce]] 57% (7) · [[Viego]] 86% (7) · [[Wukong]] 67% (6)

## Conseils
**Avec :**
- A fully charged Vault Breaker will deal double damage. It's great for catching and finishing off fleeing enemies.
- Relentless Force does full damage to anyone caught in the shockwave. Use it on minions in lane to hit enemies hiding behind them.
- Cease and Desist is a powerful initiation tool, just remember not to get too far ahead of the rest of your team.

**Contre :**
- A fully charged Vault breaker deals double damage. If you see Vi start to charge you should back off or try to dodge it.
- Vi will shred your Armor and gain Attack Speed if she manages to hit you three times in a row. Try not to engage in extended brawls with her.
- Vi cannot be stopped while using her ult. Remember to save your displacement effects until after she's done charging.
