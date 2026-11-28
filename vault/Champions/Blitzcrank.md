---
type: champion
id: Blitzcrank
key: 53
patch: "16.23.1"
classes: [Tank, Support]
profile: [AP, HeavyCC, Tank]
resource: Mana
attack: 4
defense: 8
magic: 5
difficulty: 4
---
# Blitzcrank, the Great Steam Golem

Classes : [[Classe Tank]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3402 apparitions : **67% de dégâts magiques**, soins 117/min, contrôle 1.7 s/min, encaisse 1761/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 109 |
| Régén PV | 7.5 | 0.75 |
| Mana | 267 | 40 |
| Régén ressource | 8.5 | 0.8 |
| Armure | 37 | 4.7 |
| RM | 32 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.625 | 1.13% |
| Portée | 125 | |
| Vitesse | 325 | |

## Passif · Mana Barrier
Blitzcrank gains a shield based on their mana when dropping to low health.

- **Portée** : 0
- `ShieldAmount` = AbilityResourceByCoefficient
- Valeurs : `HealthThreshold` 0.3 · `ManaPercent` 0.35 · `ShieldDuration` 10 · `Cooldown` 90 · `ManaRatio` 1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rocket Grab
Blitzcrank fires their right hand to grab an opponent on its path, dealing damage and dragging it back to them.

**Infobulle** : Blitzcrank fires their right hand, Pulling the first enemy hit towards them and dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 100
- **Portée** : 1079
- `TotalDamage` = 110 / 160 / 210 / 260 / 310 + 120% AP
- Valeurs : `BaseDamage` 110 / 160 / 210 / 260 / 310 · `LolipopLength` 70 · `APRatio` 1.2

### W · Overdrive
Blitzcrank super charges themself to get dramatically increased Move and Attack Speed. They are temporarily slowed after the effect ends.

**Infobulle** : Blitzcrank supercharges themself, gaining {{ movespeedmod*100 }}% decaying Move Speed and {{ attackspeedmod*100 }}% Attack Speed for {{ duration }} seconds.

Afterwards, Blitzcrank is Slowed by {{ movespeedmodreduction*100 }}% for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 75
- **Portée** : 1
- `{c01903c1}` = ByCharLevelBreakpoints
- Valeurs : `MoveSpeedMod` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `AttackSpeedMod` 0.3 / 0.4 / 0.5 / 0.6 / 0.7 · `Duration` 5 · `MoveSpeedModReduction` 0.3 · `SlowDuration` 1.5 · `MoveSpeedModMin` 0.1 · `MoveSpeedModMinTime` 2.5 · `PercentHealthDamage` 0.01

### E · Power Fist
Blitzcrank charges up their fist to make the next attack deal double damage and pop their target up in the air.

**Infobulle** : Blitzcrank charges up their fist, causing their next Attack to Knock Up for {{ ccduration }} second(s) and deal {{ totaldamage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.5 / 6 / 5.5 / 5 s
- **Coût** : 25
- **Portée** : 300
- `TotalDamage` = 200% AD + 25% AP
- `{a9d6b924}` = 175% AD + 125% AP
- Valeurs : `CCDuration` 1

### R · Static Field
Enemies attacked by Blitzcrank are marked and take lightning damage after 1 second. Additionally, Blitzcrank can activate this ability to remove nearby enemies' shields, damage them, and silence them briefly.

**Infobulle** : Passive: While this ability is available, lightning charges Blitzcrank's fists, marking those  Attacked. After 1 second, they are shocked for {{ passivedamage }} magic damage.

Active: Blitzcrank overcharges, dealing {{ activedamage }} magic damage and Silencing nearby enemies for {{ silenceduration }} seconds. Their shields are also destroyed.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 60 / 40 / 20 s
- **Coût** : 100
- **Portée** : 600
- `ActiveDamage` = 275 / 400 / 525 + 100% AP
- `PassiveDamage` = 50 / 100 / 150 + 30% / 40% / 50% AP + AbilityResourceByCoefficient
- Valeurs : `PassiveBaseDamage` 50 / 100 / 150 · `ZapCountdown` 1 · `ActiveRange` 600 · `ActiveBaseDamage` 275 / 400 / 525 · `SilenceDuration` 0.5 · `PassiveAPRatio` 0.3 / 0.4 / 0.5 · `ActiveAPRatio` 1 · `PassiveManaRatio` 0.05

## Builds observés (haut niveau)
Source : 2218 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Blitzcrank Support]] : 2218 parties · 51% de victoires · 1er objet [[Locket of the Iron Solari]]

## Conseils
**Avec :**
- The 1-2-3 combo of Rocket Grab, Power Fist, and Static Field can devastate an individual opponent.
- Using Blitzcrank's grab to pull an enemy into your tower range followed by a Power Fist will allow the tower to get several hits on them.

**Contre :**
- Blitzcrank's passive Mana Barrier grants him a shield when he is low on health.
- Staying behind creeps can prevent you from being Rocket Grabbed. Blitzcrank's Rocket Grab only pulls the first enemy target it encounters.
