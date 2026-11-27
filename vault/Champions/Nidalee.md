---
type: champion
id: Nidalee
key: 76
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Healer, Assassin]
resource: Mana
attack: 5
defense: 4
magic: 7
difficulty: 8
---
# Nidalee, the Bestial Huntress

Classes : [[Assassin]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 376 apparitions : **91% de dégâts magiques**, soins 854/min, contrôle 0.4 s/min, encaisse 1587/min.
Tags : #AP · #Healer · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 610 | 109 |
| Régén PV | 6 | 0.6 |
| Mana | 295 | 45 |
| Régén ressource | 6 | 0.8 |
| Armure | 32 | 5 |
| RM | 30 | 1.45 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.638 | 3.22% |
| Portée | 525 | |
| Vitesse | 335 | |

## Passif · Prowl
Moving through brush increases Nidalee's Move Speed by 10% for 2 seconds, increased to 30% toward visible enemy champions within 1400 range.

Hitting champions or monsters with Javelin Toss or Bushwhack triggers a Hunt, granting True Sight of them for 4 seconds. During this time, Nidalee gains 10% Move Speed (increased to 30% toward the Hunted target) and her Takedown and Pounce are enhanced against them.

- **Portée** : 1400

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Javelin Toss / Takedown
In human form, Nidalee throws a spiked javelin at her target that gains damage as it flies.  As a cougar, her next attack will attempt to fatally wound her target, dealing more damage the less life they have.

**Infobulle** : Human Form: Nidalee throws her javelin, dealing {{ humanminimumdamage }} magic damage, increased up to {{ humanmaximumdamage }} magic damage based on distance flown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1500
- `HumanMinimumDamage` = 70 / 90 / 110 / 130 / 150 + 50% AP
- `{38f95809}` = 5 / 30 / 55 / 80 / 105
- Valeurs : `TooltipCougarMinimumDamage` 5 / 30 / 55 / 80 / 105 · `SpearMinimumAPRatio` 0.5 · `SpearMinimumDamage` 70 / 90 / 110 / 130 / 150 · `SpearMaximumDamage` 228 / 292 / 358 / 422 / 488 · `DamageMulti` 3.25 · `RangeThreshold` 525

### W · Bushwhack / Pounce
In human form, Nidalee lays a trap for unwary opponents that, when sprung, damages and reveals its target. As a cougar, she jumps in a direction, dealing damage in an area where she lands.

**Infobulle** : Human Form: Nidalee places an invisible trap for 2 minutes. When an enemy walks over it, they are dealt {{ damagepersecond }} magic damage per second for {{ dotduration }} seconds.

{{ maxtraps }} traps may be active at once.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 12 / 11 / 10 / 9 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 900
- `MaxTraps` = ByCharLevelBreakpoints + ModesBonusMaxTraps
- `DamagePerSecond` = 10 / 20 / 30 / 40 / 50 + 5% AP
- Valeurs : `DotDuration` 4 · `BaseDamagePerTick` 10 / 20 / 30 / 40 / 50 · `TrapLifetime` 120 · `TotalFlatDamage` 40 / 80 / 120 / 160 / 200

### E · Primal Surge / Swipe
In human form, Nidalee channels the spirit of the cougar to heal her allies and imbue them with Attack Speed for a short duration. As a cougar, she claws in a direction, dealing damage to enemies in front of her.

**Infobulle** : Human Form: Nidalee restores {{ totalhealing }} Health increased up to {{ maxhealing }} based on missing Health and grants them {{ bonusas*100 }}% Attack Speed for {{ asduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 900
- `TotalHealing` = 50 / 75 / 100 / 125 / 150 + 35% AP
- Valeurs : `BaseHeal` 50 / 75 / 100 / 125 / 150 · `MaxHealMult` 1 · `MaxHealThreshold` 0.05 · `BonusAS` 0.2 / 0.3 / 0.4 / 0.5 / 0.6 · `ASDuration` 7

### R · Aspect Of The Cougar
Nidalee transforms into a cougar, gaining new abilities.

**Infobulle** : Passive: While in Human Form, applying Hunted refreshes this Ability's Cooldown.

Human Form: Nidalee transforms into Cougar Form, gaining melee Attacks and replacing her Active Abilities.

Cougar Form: Nidalee transforms into Human Form, gaining ranged Attacks and replacing her Active Abilities.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 3 s
- **Portée** : 20
- `TotalPounceDamage` = 50 / 90 / 130 + 50% bonus AD + 30% AP
- `TotalSwipeDamage` = 70 / 130 / 190 + 70% bonus AD + 55% AP
- `TotalTakedownDamage` = 5 / 30 / 55 + 75% AD + 40% AP
- Valeurs : `PassivePercentMS` 10 · `TakedownBaseDamage` 5 / 30 / 55 · `TakedownADRatio` 0.75 · `TakedownAPRatio` 0.4 · `TakedownDamageAmp` 1 / 1.25 / 1.5 · `PounceCooldown` 3 / 2.5 / 2 · `PounceDamage` 50 / 90 / 130 · `PounceADRatio` 0.5 · `PounceAPRatio` 0.3 · `SwipeDamage` 70 / 130 / 190 · `SwipeADRatio` 0.7 · `SwipeAPRatio` 0.55

## Builds observés (haut niveau)
Source : 255 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 255 parties · 53% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Lich Bane]] | 223 | 88% | 53% |
| 1er objet : [[Stormsurge]] | 15 | 6% | 47% |
| 1er objet : [[Hextech Rocketbelt]] | 9 | 4% | 56% |
| Core : [[Lich Bane]] → [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] | 46 | 18% | 56% |
| Core : [[Lich Bane]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 29 | 11% | 38% |
| Core : [[Lich Bane]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 9 | 4% | 78% |
| Bottes : [[Sorcerer's Shoes]] | 191 | 75% | 55% |
| Bottes : [[Ionian Boots of Lucidity]] | 33 | 13% | 46% |
| Bottes : [[Mercury's Treads]] | 11 | 4% | 82% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 122 | 48% | 52% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 34 | 13% | 56% |
| Sorts : Flash + Smite | 254 | 100% | 53% |
| Sorts : Exhaust + Smite | 1 | 0% | 0% |
| Compétences : Q>E>W (EQWQQRQEQEREEWWRWW) | 252 | 99% | 53% |
| Compétences : Q>W>E (EQWQQRQWQW) | 3 | 1% | 33% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Grisly Mementos]] · [[Treasure Hunter]] / [[Transcendence]] · [[Waterwalking]] · Attack Speed, Adaptive Force, Health Scaling | 45 | 18% | 58% |
| Runes : [[Dark Harvest]] · [[Sudden Impact]] · [[Sixth Sense]] · [[Treasure Hunter]] / [[Transcendence]] · [[Waterwalking]] · Ability Haste, Adaptive Force, Health | 26 | 10% | 50% |

**Objets les plus achetés** : [[Lich Bane]] 88% (53% V) · [[Zhonya's Hourglass]] 47% (52% V) · [[Hextech Rocketbelt]] 43% (61% V) · [[Shadowflame]] 31% (50% V) · [[Rabadon's Deathcap]] 16% (64% V) · [[Void Staff]] 10% (58% V) · [[Liandry's Torment]] 8% (63% V) · [[Stormsurge]] 6% (44% V) · [[Banshee's Veil]] 5% (67% V) · [[Horizon Focus]] 2% (50% V) · [[Bloodletter's Curse]] 2% (67% V) · [[Blackfire Torch]] 2% (50% V)

**Face à (même poste)** : [[Lee Sin]] 45% (29) · [[Qiyana]] 67% (21) · [[Jarvan IV]] 36% (14) · [[Naafiri]] 62% (13) · [[Graves]] 50% (12) · [[Kindred]] 46% (11) · [[Jayce]] 22% (9) · [[Viego]] 56% (9) · [[Evelynn]] 78% (9) · [[Bel'Veth]] 62% (8)

## Conseils
**Avec :**
- Use brush to your advantage! Moving in and out of brush can heavily alter your effectiveness in battle.
- Start team fights by harassing with your Javelin Toss, and then switch to cougar form to chase down Hunted targets.
- Bushwhack traps deal damage based on their victim's current Health. Set them up in your team's backline before fights break out during sieges to help your team deal damage to the enemy frontline.

**Contre :**
- Nidalee's Hunt debuff is only applied with Javelin Toss and Bushwhack. Avoiding being hit by these abilities will impair her ability to deal follow-up damage.
- Nidalee's Javelin Toss deals more damage the farther she is. If she is far away, it's imperative to dodge it.
- Nidalee's Takedown deals extreme damage to Hunted targets, but she has to get close to use it. Save your crowd control or defensive abilities for when she goes in for the kill.
