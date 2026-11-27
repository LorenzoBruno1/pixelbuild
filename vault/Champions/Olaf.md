---
type: champion
id: Olaf
key: 2
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Healer, Tank]
resource: Mana
attack: 9
defense: 5
magic: 3
difficulty: 3
---
# Olaf, the Berserker

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 512 apparitions : **1% de dégâts magiques**, soins 499/min, contrôle 0.5 s/min, encaisse 2204/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 119 |
| Régén PV | 6.5 | 0.6 |
| Mana | 316 | 50 |
| Régén ressource | 7.5 | 0.6 |
| Armure | 35 | 4.2 |
| RM | 32 | 2.05 |
| AD | 68 | 0 |
| Vitesse d'attaque | 0.72 | 2.7% |
| Portée | 125 | |
| Vitesse | 350 | |

## Passif · Berserker Rage
Olaf gains Attack Speed and Life Steal based on his missing Health.

- **Cooldown** : 0 s
- **Portée** : 0
- `MaxAttackSpeed` = 0.5→1 (niv. 1→18)
- `MaxLifeSteal` = 0.08→0.25 (niv. 1→18)
- Valeurs : `AttackSpeedPerMissingHPPerc` 0.009 · `MaxStatsThreshold` 0.3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Undertow
Olaf throws an axe into the ground at a target location, dealing damage to enemies it passes through and reducing their Armor and Move Speed. If Olaf picks up the axe, the ability's cooldown is reset.

**Infobulle** : Olaf throws an axe, dealing {{ totaldamage }} physical damage and Slowing by {{ slowamount*100 }}% for up to {{ maxslowduration }} seconds (based on distance travelled). Champions hit lose {{ shredamount*100 }}% Armor for {{ debuffduration }} seconds.

If Olaf picks up the axe, this Ability's Cooldown is reduced to {{ tooltipcdrefund }} seconds, or fully refunded if {{ tooltipcdrefund }} seconds has elapsed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1000
- `TotalDamage` = 70 / 120 / 170 / 220 / 270 + 100% bonus AD
- `TooltipCDRefund` = 2.5
- Valeurs : `MinimumRange` 425 · `SlowAmount` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `ShredAmount` 0.2 · `DebuffDuration` 4 · `MinimumCooldown` 2.5 · `BaseDamage` 70 / 120 / 170 / 220 / 270 · `MonsterDamage` 20 / 45 / 70 / 95 / 120 · `MaxSlowDuration` 3 · `MinSlowDuration` 1 · `MaxSlowDistance` 800 · `MinSlowDistance` 400

### W · Tough It Out
Olaf's Attack Speed is increased and he gains a Shield.

**Infobulle** : Olaf gains {{ attackspeed*100 }}% Attack Speed for {{ duration }} seconds, and {{ baseshield }} plus {{ shieldpercmissinghp*100 }}% missing Health Shield (up to a maximum of {{ maxshieldcalc }} Shield below {{ thresholdformax*100 }}% Health) for {{ shieldduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 50
- **Portée** : 700
- `ShieldCalc` = 10 / 40 / 70 / 100 / 130 + StatBySubPart
- `MaxShieldCalc` = 10 / 40 / 70 / 100 / 130 + StatBySubPart
- Valeurs : `Attackspeed` 0.4 / 0.5 / 0.6 / 0.7 / 0.8 · `Duration` 5 · `ShieldPercMissingHP` 0.175 · `ShieldDuration` 2.5 · `BaseShield` 10 / 40 / 70 / 100 / 130 · `ThresholdForMax` 0.3

### E · Reckless Swing
Olaf attacks with such force that it deals true damage to his target and himself, refunding the Health cost if he destroys the target.

**Infobulle** : Olaf ferociously swings his axes, dealing {{ totaldamage }} true damage. If the enemy dies, the cost is refunded.

Attacks lower the Cooldown of this Ability by 1 second, increased to 2 seconds when attacking monsters.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Portée** : 325
- `TotalDamage` = 70 / 115 / 160 / 205 / 250 + 50% AD
- `{fcf1daee}` = 28 / 46 / 64 / 82 / 100 + 20% AD
- Valeurs : `Cast_Time_Base` 0.25 · `Cast_Time_Min` 0.175 · `Cast_Time_Attack_Speed_Cap` 125 · `ADRatio` 0.5 · `BaseHealthCost` 28 / 46 / 64 / 82 / 100 · `HealthCostADRatio` 0.2 · `BaseDamage` 70 / 115 / 160 / 205 / 250 · `HealthCostPercent` 0.4 · `MonsterRefresh` 2 · `ChampionRefresh` 1

### R · Ragnarok
Olaf passively gains increased armor and magic resist. He can activate this ability to become immune to disables for as long as he keeps attacking.

**Infobulle** : Passive: Olaf gains {{ resists }} Armor and {{ resists }} Magic Resist.

Active: Olaf cleanses all Immobilizing and Disabling effects on himself and becomes immune to them for {{ duration }} seconds. While active, Olaf gains {{ ad }} Attack Damage. Hitting a champion with an Attack or Reckless Swing extends the duration by {{ durationextension }} seconds.

Additionally, Olaf gains {{ haste*100 }}% Move Speed towards enemy champions for {{ hasteduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- `AD` = 10 / 20 / 30 + 25% AD
- Valeurs : `Resists` 10 / 15 / 20 · `Duration` 3 · `FlatAD` 10 / 20 / 30 · `PercentTotalADAmp` 0.25 · `HasteDuration` 1 · `Haste` 0.2 / 0.45 / 0.7 · `DurationExtension` 2.5

## Builds observés (haut niveau)
Source : 401 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Olaf Top]] : 348 parties · 48% de victoires · 1er objet [[Experimental Hexplate]]
- [[Olaf Jungle]] : 31 parties · 64% de victoires · 1er objet [[Experimental Hexplate]]
- [[Olaf ADC]] : 12 parties · 42% de victoires · 1er objet [[Ravenous Hydra]] ⚠️ petit échantillon
- [[Olaf Mid]] : 10 parties · 60% de victoires · 1er objet [[Ravenous Hydra]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Olaf can combine Berserker Rage, Vicious Strikes, and Ragnarok at low life to become deceptively strong.
- The bonus healing granted by Vicious Strikes amplifies your Life Steal from all sources as well as heals from allies.

**Contre :**
- Olaf becomes more dangerous the lower life he is. Save your disables to finish him off.
- Preventing Olaf from reaching his axe will minimize the amount of harassment he can cause in the laning phase.
- Olaf has reduced defenses from damage during Ragnarok, despite being immune to disables. If you can't escape from Olaf during Ragnarok, try focusing your damage on him with your teammates.
