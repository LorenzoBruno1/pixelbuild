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

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 100 apparitions : **0% de dégâts magiques**, soins 311/min, contrôle 0.3 s/min, encaisse 1515/min.
Tags : #AD · #Assassin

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
Source : 99 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 99 parties · 48% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 68 | 69% | 52% |
| 1er objet : [[Yun Tal Wildarrows]] | 14 | 14% | 64% |
| 1er objet : [[Hubris]] | 7 | 7% | 57% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 19 | 19% | 74% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Mortal Reminder]] | 8 | 8% | 62% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 7 | 7% | 57% |
| Bottes : [[Gluttonous Greaves]] | 37 | 37% | 49% |
| Bottes : [[Plated Steelcaps]] | 16 | 16% | 56% |
| Bottes : [[Mercury's Treads]] | 11 | 11% | 55% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 36 | 36% | 56% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 34 | 34% | 44% |
| Sorts : Exhaust + Flash | 41 | 41% | 49% |
| Sorts : Flash + Barrier | 29 | 29% | 48% |
| Compétences : E>Q>W (QEWEEREQEQRQQWW) | 55 | 56% | 53% |
| Compétences : Q>E>W (QEWQQRQEQEREEW) | 43 | 43% | 44% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 27 | 27% | 59% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 14% | 79% |

**Objets les plus achetés** : [[The Collector]] 80% (53% V) · [[Infinity Edge]] 69% (57% V) · [[Lord Dominik's Regards]] 36% (64% V) · [[Immortal Shieldbow]] 24% (54% V) · [[Yun Tal Wildarrows]] 17% (59% V) · [[Mortal Reminder]] 13% (77% V) · [[Death's Dance]] 13% (85% V) · [[Hubris]] 8% (62% V) · [[Voltaic Cyclosword]] 6% (0% V) · [[Phantom Dancer]] 5% (60% V) · [[Stormrazor]] 5% (0% V) · [[Mercurial Scimitar]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Yun Tal Wildarrows]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 58% V, ×2.2 plus souvent, **acheté en 1er**
- [[Yun Tal Wildarrows]] si ≥ 2 tanks ennemis : vs tanks, 12 parties, 67% V, ×1.9 plus souvent, **acheté en 1er**
- [[Yun Tal Wildarrows]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 50% V, ×1.7 plus souvent, **acheté en 1er**
- [[Immortal Shieldbow]] si ≥ 3 AD ennemis : vs physical damage, 15 parties, 47% V, ×1.5 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 58% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 11 parties, 55% V

**Face à (même poste)** : [[Ezreal]] 80% (10) · [[Kai'Sa]] 67% (9) · [[Jhin]] 50% (8) · [[Corki]] 14% (7) · [[Smolder]] 50% (6) · [[Tristana]] 50% (6) · [[Jinx]] 50% (6) · [[Kalista]] 60% (5) · [[Yunara]] 60% (5) · [[Samira]] 50% (4)

## Conseils
**Avec :**
-

**Contre :**
-
