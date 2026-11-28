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

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2390 apparitions : **0% de dégâts magiques**, soins 279/min, contrôle 1.0 s/min, encaisse 2006/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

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
Source : 1624 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Vi Jungle]] : 1517 parties · 52% de victoires · 1er objet [[Trinity Force]]
- [[Vi Support]] : 51 parties · 47% de victoires · 1er objet [[Umbral Glaive]]
- [[Vi Mid]] : 38 parties · 47% de victoires · 1er objet [[The Collector]]
- [[Vi Top]] : 18 parties · 39% de victoires · 1er objet [[Voltaic Cyclosword]] ⚠️ petit échantillon

## Conseils
**Avec :**
- A fully charged Vault Breaker will deal double damage. It's great for catching and finishing off fleeing enemies.
- Relentless Force does full damage to anyone caught in the shockwave. Use it on minions in lane to hit enemies hiding behind them.
- Cease and Desist is a powerful initiation tool, just remember not to get too far ahead of the rest of your team.

**Contre :**
- A fully charged Vault breaker deals double damage. If you see Vi start to charge you should back off or try to dodge it.
- Vi will shred your Armor and gain Attack Speed if she manages to hit you three times in a row. Try not to engage in extended brawls with her.
- Vi cannot be stopped while using her ult. Remember to save your displacement effects until after she's done charging.
