---
type: champion
id: Nilah
key: 895
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 8
defense: 4
magic: 4
difficulty: 10
---
# Nilah, the Joy Unbound

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1001 apparitions : **0% de dégâts magiques**, soins 334/min, contrôle 0.3 s/min, encaisse 1557/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 570 | 101 |
| Régén PV | 6 | 0.9 |
| Mana | 350 | 35 |
| Régén ressource | 8.2 | 0.7 |
| Armure | 27 | 4.2 |
| RM | 32 | 2.05 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.697 | 1.25% |
| Portée | 225 | |
| Vitesse | 340 | |

## Passif · Joy Unending
Nilah gains increased experience from last-hitting minions along with the ability to enhance and share nearby healing and shielding from her allies.

- **Portée** : 1000
- Valeurs : `ExperiencePercentage` 0.5 · `HealDistance` 1000 · `ShieldIncrease` 0.15 · `HealingIncrease` 0.075 · `ShieldMaxDuration` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Formless Blade
With a snap of her whip-blade, Nilah damages any enemies she hits in a straight line in her chosen direction. This action extends her attack range for a short duration.

**Infobulle** : Passive: Nilah gains {{ critarmorpen }} Armor Penetration, and her Attacks against champions restore {{ critlifesteal }} damage dealt as Health. Overhealing from this is converted into a Shield for {{ shieldduration }} seconds.

Active: Nilah cracks her whip-blade, dealing {{ damagecalc }} physical damage. If an enemy unit or structure is hit, Nilah gains 125 Attack Range and {{ bonusattackspeedcalc }}% Attack Speed, and her Attacks hit in a cone for {{ buffduration }} seconds.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 30
- **Portée** : 600
- `DamageCalc` = 0 / 10 / 20 / 30 / 40 + 100% AD
- `AttackTotalDamageTooltip` = 100% AD
- `BonusAttackSpeedCalc` = 10→60 (niv. 1→18)
- `CritLifesteal` = 20% Crit Dmg
- `CritArmorPen` = 30% Crit Dmg
- Valeurs : `BaseDamage` 0 / 10 / 20 / 30 / 40 · `CheatingThreshold` 20 · `QADRatio` 1 · `CastRange` 600 · `CritHealScalar` 0.2 · `CritArmorPenScalar` 0.3 · `MinionMod` 0.33 · `BuffDuration` 4 · `RangeIncrease` 125 · `MonsterMod` 1 · `ShieldDuration` 4 · `ActiveCritScaling` 0.7

### W · Jubilant Veil
Nilah envelops herself in mist, increasing her movement speed and allowing her to gracefully dodge all incoming attacks. Any allies she touches during the mist's duration will also gain this effect.

**Infobulle** : Nilah envelops herself in mist for {{ baseduration }} seconds, becoming Ghosted, gaining {{ movespeedpercent*100 }}% Move Speed, dodging Attacks, and reducing magic damage taken by {{ magicdamagereduction*100 }}%.

While active, touching allied champions envelops them in mist, granting the same benefits for {{ sharebaseduration }} seconds.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 25 / 24 / 23 / 22 s
- **Coût** : 60 / 45 / 30 / 15 / 0
- **Portée** : 150
- Valeurs : `MoveSpeedPercent` 0.15 / 0.175 / 0.2 / 0.225 / 0.25 · `BaseDuration` 2.25 · `ShareBaseDuration` 1.5 · `ExtensionBonus` 0.75 · `AreaTriggerSize` 150 · `MagicDamageReduction` 0.25

### E · Slipstream
Nilah enthusiastically dashes toward her target, dealing damage to any enemies she passes through on the way.

**Infobulle** : Nilah dashes through a unit, dealing {{ dashdamage }} physical damage to any enemies she passes through.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 40
- **Portée** : 550
- `DashDamage` = 60 / 70 / 80 / 90 / 100 + 20% bonus AD
- Valeurs : `BaseDamage` 60 / 70 / 80 / 90 / 100 · `DashSpeed` 2200 · `DashTotalDistance` 600

### R · Apotheosis
Twirling her whip-blade in joyful exuberance, Nilah deals damage to enemies around her before pulling them closer with her weapon.

**Infobulle** : Nilah whirls her whip-blade, dealing {{ damagepertickcalctooltip }} physical damage over 1 second, then finishes with a burst of {{ damagecalc }} physical damage that also Pulls nearby enemies toward her.

Apotheosis heals Nilah and her nearby allies for {{ champhealingpercent }} (+{{ spell.nilahq:critlifesteal }} Formless Blade) of the damage dealt to enemy champions, converting any overhealing into a Shield for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 95 / 80 s
- **Coût** : 100
- `DamageCalc` = 125 / 225 / 325 + 100% bonus AD
- `ShieldCalc` = 65 / 115 / 165 + 100% bonus AD
- `DamagePerTickCalc` = 15 / 25 / 35 + 10% bonus AD
- `ChampHealingPercent` = 0.2 + 10% Crit Dmg
- Valeurs : `Duration` 6 · `DamageBase` 125 / 225 / 325 · `ShieldBase` 65 / 115 / 165 · `DamagePerTick` 15 / 25 / 35 · `OtherHealingPercent` 0.1 · `Microslow` -0.1 · `NumTicks` 6 · `TickDelay` 0.2

## Builds observés (haut niveau)
Source : 981 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Nilah ADC]] : 981 parties · 55% de victoires · 1er objet [[The Collector]]

## Conseils
**Avec :**
-

**Contre :**
-
