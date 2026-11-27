---
type: champion
id: Zoe
key: 142
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 7
magic: 8
difficulty: 5
---
# Zoe, the Aspect of Twilight

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 501 apparitions : **90% de dégâts magiques**, soins 111/min, contrôle 1.4 s/min, encaisse 933/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 630 | 106 |
| Régén PV | 7.5 | 0.6 |
| Mana | 425 | 25 |
| Régén ressource | 8 | 0.65 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 58 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · More Sparkles!
Zoe's next basic attack after casting a spell deals bonus magic damage.

- **Portée** : 0
- `PassiveDamage` = ByCharLevelBreakpoints + 20% AP
- Valeurs : `APRatio` 0.2 · `WPickupDurationMinion` 20 · `WPickupDurationChampion` 40

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Paddle Star!
Zoe fires a missile that she can redirect in flight. Deals more damage the longer it flies in a straight line.

**Infobulle** : Zoe fires a star that deals increasing damage the further it travels to the first enemy hit and surrounding enemies -- between {{ totaldamagetooltip }} to {{ maxdamagetooltip }} magic damage.

Zoe can Recast this Ability to redirect the missile to a new position near Zoe.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8.5 / 8 / 7.5 / 7 / 6.5 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 800
- `TotalDamageTooltip` = 50 / 80 / 110 / 140 / 170 + ByCharLevelBreakpoints + 60% AP
- Valeurs : `BaseDamage` 50 / 80 / 110 / 140 / 170 · `APRatio` 0.6 · `MinionDamageMod` 1

### W · Spell Thief
Zoe can pick up the remnants of enemy summoner spell and active item casts and cast them once herself. Whenever she casts a summoner spell, she gains 3 missiles that fire at the nearest target.

**Infobulle** : Passive: Enemies drop spell shards when casting a Summoner Spell or using an Active Item. Specific minions also drop a spell shard when Zoe or a nearby ally kills them. Zoe can pick up this shard to cast that ability once.

Passive: When Zoe casts this Ability or any Summoner Spell, she gains {{ movementspeed*100 }}% Move Speed for {{ msduration }} seconds and tosses 3 missiles at the target she Attacked most recently. These missiles deal {{ missiledamagetooltip }} magic damage each.

Active: Cast the Ability from a spell shard Zoe has picked up.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.25 s
- **Portée** : 3000 / 4500 / 6000 / 3000 / 3000
- `MissileDamageTooltip` = 15 / 25 / 35 / 45 / 55 + 10% AP
- Valeurs : `TotalBaseDamage` 15 / 25 / 35 / 45 / 55 · `TotalAPRatio` 0.1 · `MoveSpeedMod` 0.3 / 0.4 / 0.5 / 0.6 / 0.7 · `MoveSpeedDuration` 2 / 2.25 / 2.5 / 2.75 / 3 · `DurationOfSummonerCanCast` 60 · `MovementSpeed` 0.3 / 0.4 / 0.5 / 0.6 / 0.7 · `MSDuration` 2 / 2.25 / 2.5 / 2.75 / 3

### E · Sleepy Trouble Bubble
Causes the target to become drowsy, then fall asleep. While asleep, the target's Magic Resist is reduced. The first source of damage that breaks the sleep is doubled, up to a cap.

**Infobulle** : Zoe dropkicks a bubble that deals {{ totaldamagetooltip }} magic damage, lingering as a trap if it hits nothing. The bubble's range is extended when flying over terrain.

If either the bubble or trap hits an enemy champion she refreshes {{ cooldownrefresh*100 }}% of her cooldown.

After a delay, the victim falls Asleep and have their Magic Resist reduced by {{ percentpen*100 }}% for 2 seconds. Attacks and Ability hits wake them up but deal double damage, up to {{ breakdamagetooltip }} true damage.

{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 17 / 16 / 15 / 14 s
- **Coût** : 80
- **Portée** : 800
- `TotalDamageTooltip` = 70 / 110 / 150 / 190 / 230 + 45% AP
- `BreakDamageTooltip` = 70 / 110 / 150 / 190 / 230 + 45% AP
- Valeurs : `PercentPen` 0.3 · `BaseDamage` 70 / 110 / 150 / 190 / 230 · `CooldownRefresh` 0.16 / 0.195 / 0.23 / 0.265 / 0.3 · `TrapLife` 5 · `DrowsySlow` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `DrowsyDuration` 1.4 · `SleepDuration` 2.25 · `BrittleLinger` 1

### R · Portal Jump
Blink to a nearby position for 1 second. Then blink back.

**Infobulle** : Zoe teleports to a nearby position for 1 second. Afterwards, she teleports back. Zoe can use Abilities and Attack, but can't move during this time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 8 / 5 s
- **Coût** : 40
- **Portée** : 575

## Builds observés (haut niveau)
Source : 401 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Zoe Mid]] : 245 parties · 53% de victoires · 1er objet [[Luden's Echo]]
- [[Zoe Support]] : 102 parties · 57% de victoires · 1er objet [[Imperial Mandate]]
- [[Zoe Top]] : 42 parties · 40% de victoires · 1er objet [[Blackfire Torch]]
- [[Zoe ADC]] : 12 parties · 75% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Paddle Star deals more damage the further it has flown. Casting it behind yourself before redirecting can deal tons of damage.
- Break Sleep with your biggest damage source, since enemies who are asleep take double damage.
- Sleepy Trouble Bubble travels further over walls. Find a hiding spot to set up for a long distance kill.

**Contre :**
- Zoe's Paddle Star deals more damage the further it has flown.
- Zoe must return to her starting point after casting Portal Jump, making her vulnerable to a counterattack.
- Sleepy Trouble Bubble travels further over walls. Stop Zoe from hiding in fog of war to prevent her from setting the spell up.
