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

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1964 apparitions : **8% de dégâts magiques**, soins 670/min, contrôle 0.4 s/min, encaisse 2379/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]] · [[Profil Assassin]]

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
Source : 1438 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Fiora Top]] : 1383 parties · 52% de victoires · 1er objet [[Ravenous Hydra]]
- [[Fiora Mid]] : 25 parties · 36% de victoires · 1er objet [[Ravenous Hydra]] ⚠️ petit échantillon
- [[Fiora ADC]] : 16 parties · 56% de victoires · 1er objet [[Ravenous Hydra]] ⚠️ petit échantillon
- [[Fiora Support]] : 14 parties · 50% de victoires · 1er objet [[Eclipse]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Thanks to Duelist's Dance, Fiora excels at quick trades. Use the Move Speed boost from striking a Vital to escape unscathed or set up for the next one.
- Grand Challenge allows Fiora to take down even the most durable opponents and then recover if successful, so do not hesitate to attack the enemy's front line.

**Contre :**
- Duelist's Dance shows you where Fiora will try to attack from, so be ready to punish her when she tries.
- Be careful when casting immobilizing disables on Fiora. If her Riposte is available, she can turn their power against you.
