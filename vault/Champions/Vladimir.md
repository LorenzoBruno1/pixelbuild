---
type: champion
id: Vladimir
key: 8
patch: "16.23.1"
classes: [Mage, Fighter]
profile: [AP, Healer]
resource: Crimson Rush
attack: 2
defense: 6
magic: 8
difficulty: 7
---
# Vladimir, the Crimson Reaper

Classes : [[Classe Mage]] · [[Classe Fighter]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 306 apparitions : **96% de dégâts magiques**, soins 1010/min, contrôle 0.2 s/min, encaisse 1705/min.
Profils : [[Profil AP]] · [[Profil Healer]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 110 |
| Régén PV | 7 | 0.6 |
| Crimson Rush | 2 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 24 | 4.5 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 2% |
| Portée | 450 | |
| Vitesse | 330 | |

## Passif · Crimson Pact
Every 30 points of bonus Health gives Vladimir 1 Ability Power and every 1 point of Ability Power gives Vladimir 1.6 bonus Health (does not stack with itself).

- **Portée** : 0
- `ApproximateAPBonusAvoidingRecursion` = ProductOfSubParts
- `ApproximateHPBonusAvoidingRecursion` = ProductOfSubParts
- Valeurs : `HPforAP` 30 · `APRatioBonusHP` 1.6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Transfusion
Vladimir steals life from the target enemy. When Vladimir's resource is full, Transfusion will benefit from massively increased damage and healing for a brief time.

**Infobulle** : Vladimir drains his target's lifeforce, dealing {{ basedamagetooltip }} magic damage and restoring {{ basehealtooltip }} Health. After using this Ability twice, Vladimir gains {{ movementspeedonq2 }}% Move Speed for 0.5 seconds and empowers the next use of this Ability for {{ frenzyduration }} seconds.

The empowered version of this Ability deals {{ empowereddamagetooltip }} magic damage instead and restores an additional {{ empoweredhealtooltip }} plus {{ empoweredhealpercenttooltip }} missing Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 / 7.9 / 6.8 / 5.7 / 4.6 s
- **Portée** : 600
- `BaseDamageTooltip` = 80 / 100 / 120 / 140 / 160 + 60% AP
- `BaseHealTooltip` = 20 / 25 / 30 / 35 / 40 + 35% AP
- `{097cda4f}` = 30→200 (niv. 1→18)
- `EmpoweredHealPercent` = 5 + 4% AP
- `MovementSpeedOnQ2` = ByCharLevelBreakpoints
- Valeurs : `HealAPRatio` 0.35 · `BaseDamage` 80 / 100 / 120 / 140 / 160 · `BaseHeal` 20 / 25 / 30 / 35 / 40 · `Empowered___HealPer100AP_0_1_` 0.04 · `DamagePercentAmp` 85 · `FrenzyDuration` 2.5 · `MinionHealPercent` 35

### W · Sanguine Pool
Vladimir sinks into a pool of blood, becoming untargetable for 2 seconds. Additionally, enemies on the pool are slowed and Vladimir siphons life from them.

**Infobulle** : Vladimir sinks into a pool of blood for 2 seconds, gaining {{ hasteboost*100 }}% decaying Move Speed for {{ hasteduration }} second and becoming Untargetable and Ghosted while Slowing enemies in the pool by {{ movespeedmod*-100 }}%.

Vladimir deals {{ totaldamage }} magic damage and restores {{ totalheal }} Health per enemy over the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 28 / 25 / 22 / 19 / 16 s
- **Portée** : 350
- `TotalDamage` = 80 / 135 / 190 / 245 / 300 + 15% bonus Current HP
- Valeurs : `MinionHealingMod` 0.6 · `BaseDamage` 80 / 135 / 190 / 245 / 300 · `HealthCost` 0.15 · `BonusHealthRatio` 0.15 · `MoveSpeedMod` -0.4 · `VampPercent` 0.3 · `HasteBoost` 0.375 · `HasteDuration` 1

### E · Tides of Blood
Vladimir pays his own health to charge up a reservoir of blood which, when released, deals damage in the area around him but can be blocked by enemy units.

**Infobulle** : Begin Charging: Vladimir charges up a reservoir of blood, spending up to {{ chargehealthtooltip }} Health. While at full charge, Vladimir is Slowed by 20%.

Release: Vladimir unleashes a torrent of blood missiles at surrounding enemies, dealing between {{ mindamagetooltip }} and {{ maxdamagetooltip }} magic damage based on charge time. If this Ability was charged for at least 1 second, it also Slows targets by {{ slowpercent }}% for 0.5 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 11 / 9 / 7 / 5 s
- **Portée** : 600
- `MinDamageTooltip` = 30 / 45 / 60 / 75 / 90 + 1.5% Current HP + 35% AP
- `MaxDamageTooltip` = 60 / 90 / 120 / 150 / 180 + 6% Current HP + 80% AP
- `ChargeHealthTooltip` = 8% Current HP
- Valeurs : `SlowPercent` 40 / 45 / 50 / 55 / 60 · `MaxHealthCost` 8 · `BaseDamage` 30 / 45 / 60 / 75 / 90 · `TotalMaxHPDamage` 6 · `MaxChannelTime` 1.5 · `TimetoRampMaxDamage` 1 · `BaseMaxDamage` 60 / 90 / 120 / 150 / 180

### R · Hemoplague
Vladimir infects an area with a virulent plague. Affected enemies take increased damage for the duration. After a few seconds, Hemoplague deals magic damage to infected enemies and heals Vladimir for each enemy Champion hit.

**Infobulle** : Vladimir creates a virulent plague, causing its victims to take {{ damageamp }}% increased damage from all sources for {{ duration }} seconds. After it expires, Vladimir deals {{ damage }} magic damage to all infected targets. Vladimir restores {{ damage }} Health if he hits a champion, and restores an additional {{ secondaryhealingtooltip }} Health for each champion beyond the first.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Portée** : 625
- `Damage` = 150 / 250 / 350 + 70% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `DamageAmp` 10 · `VampPercentFirstChamp` 100 · `Duration` 4 · `VampPercentAdditionalChamp` 40

## Builds observés (haut niveau)
Source : 187 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Vladimir Mid]] : 111 parties · 54% de victoires · 1er objet [[Stormsurge]]
- [[Vladimir Top]] : 49 parties · 57% de victoires · 1er objet [[Stormsurge]]
- [[Vladimir ADC]] : 27 parties · 56% de victoires · 1er objet [[Stormsurge]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Transfusion instantly deals damage to the enemy before healing Vladimir, making it one of the best last hitting tools in the game.
- Cast Hemoplague where it will afflict the most units.
- Sanguine Pool pops incoming missiles, so it can be used to dodge disables.

**Contre :**
- Try to take Vladimir down before Hemoplague detonates, as it will heal him for each afflicted enemy Champion.
- Making Vladimir use Sanguine Pool at the start of a fight will maximize the Health cost of the ability to him.
- Items that counter Health stacking, such as Liandry's Torment and Blade of the Ruined King, are very effective against Vladimir.
