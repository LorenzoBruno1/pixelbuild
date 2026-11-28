---
type: champion
id: Ezreal
key: 81
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AD]
resource: Mana
attack: 7
defense: 2
magic: 6
difficulty: 7
---
# Ezreal, the Prodigal Explorer

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 9657 apparitions : **32% de dégâts magiques**, soins 205/min, contrôle 0.1 s/min, encaisse 1247/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 102 |
| Régén PV | 4 | 0.65 |
| Mana | 375 | 70 |
| Régén ressource | 8.5 | 1 |
| Armure | 24 | 4.2 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.625 | 2.5% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Rising Spell Force
Ezreal gains increasing Attack Speed each time he successfully hits a spell, stacking up to 5 times.

- **Portée** : 0
- Valeurs : `AttackSpeedPerStack` 0.1 · `StackDuration` 6 · `MaxStacks` 5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Mystic Shot
Ezreal fires a damaging bolt of energy which reduces all of his cooldowns slightly if it strikes an enemy unit.

**Infobulle** : Ezreal fires a bolt of energy, dealing {{ damage }} physical damage to the first enemy hit and reducing his Ability Cooldowns by {{ cdrefund }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5.5 / 5.25 / 5 / 4.75 / 4.5 s
- **Coût** : 28 / 31 / 34 / 37 / 40
- **Portée** : 1150
- `Damage` = 20 / 45 / 70 / 95 / 120 + 130% AD + 40% AP
- Valeurs : `BaseDamage` 20 / 45 / 70 / 95 / 120 · `CDRefund` 1.5 · `BaseDamageADRatio` 1.3 · `BaseDamageAPRatio` 0.4

### W · Essence Flux
Ezreal fires an orb that sticks to the first champion or objective hit. If Ezreal hits an enemy with the orb, it detonates and deals damage.

**Infobulle** : Ezreal fires a magical orb that sticks to the first champion, structure, or epic jungle monster hit for {{ detonationtimeout }} seconds. If Ezreal hits that target with an Attack or Ability, it detonates, dealing {{ damage }} magic damage. Detonating with an Ability refunds the Mana cost of that Ability plus {{ manareturn }} Mana.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 50
- **Portée** : 1150
- `Damage` = 80 / 135 / 190 / 245 / 300 + 115% bonus AD + 100% AP
- Valeurs : `BaseDamage` 80 / 135 / 190 / 245 / 300 · `ManaReturn` 60 · `DetonationTimeout` 4 · `APRatio` 1

### E · Arcane Shift
Ezreal teleports to a target nearby location and fires a homing bolt which strikes the nearest enemy unit. Prioritizes enemies stuck with Essence Flux.

**Infobulle** : Ezreal teleports then fires a bolt at the nearest enemy, dealing {{ damage }} magic damage. The bolt prioritizes enemies affected by Essence Flux.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 26 / 23 / 20 / 17 / 14 s
- **Coût** : 70
- **Portée** : 475
- `Damage` = 80 / 130 / 180 / 230 / 280 + 60% bonus AD + 75% AP
- Valeurs : `BaseDamage` 80 / 130 / 180 / 230 / 280 · `MissileRange` 750 · `CherryBonusHaste` 15 · `EAPRatio` 0.75

### R · Trueshot Barrage
Ezreal winds up before firing a powerful barrage of energy that deals massive damage to each unit it passes through (damage is reduced for minions and non-epic monsters).

**Infobulle** : Ezreal fires a massive energy arc that deals {{ damage }} magic damage. Damage to minions and non-epic jungle monsters is reduced to {{ damageminionmonster }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- `Damage` = 350 / 600 / 850 + 110% bonus AD + 120% AP
- `DamageMinionMonster` = 150 / 225 / 300 + 100% bonus AD + 110% AP
- Valeurs : `BaseDamage` 350 / 600 / 850 · `DamageReductionPerHit` 0.1 · `MinimumDamagePercent` 0.3 · `RAPRatio` 1.2 · `BaseDamageMinionMonster` 150 / 225 / 300

## Builds observés (haut niveau)
Source : 6449 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Ezreal ADC]] : 5991 parties · 47% de victoires · 1er objet [[Trinity Force]]
- [[Ezreal Mid]] : 323 parties · 42% de victoires · 1er objet [[Hextech Gunblade]]
- [[Ezreal Support]] : 70 parties · 37% de victoires · 1er objet [[Umbral Glaive]]
- [[Ezreal Top]] : 51 parties · 37% de victoires · 1er objet [[Trinity Force]]
- [[Ezreal Jungle]] : 14 parties · 43% de victoires · 1er objet [[Trinity Force]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Use Arcane Shift to help line up your other skill shots.
- You can play Ezreal either as a Attack Damage carry or Ability Power carry depending on how you build him.
- You can line up Trueshot Barrage to hit multiple minion waves or even Monsters.

**Contre :**
- Ezreal is a very fragile champion so take the fight to him.
- Ezreal is completely skill shot based, so make sure to keep minions in between you.
- Mystic Shot applies on-hit effects including the Crest of Cinders.
