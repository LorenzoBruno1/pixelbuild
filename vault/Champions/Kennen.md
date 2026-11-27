---
type: champion
id: Kennen
key: 85
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Energy
attack: 6
defense: 4
magic: 7
difficulty: 4
---
# Kennen, the Heart of the Tempest

Classes : [[Mage]]

## Profil mesuré en partie
Mesuré sur 180 apparitions : **84% de dégâts magiques**, soins 160/min, contrôle 0.9 s/min, encaisse 1279/min.
Tags : #AP

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 98 |
| Régén PV | 5.5 | 0.65 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 29 | 4.95 |
| RM | 30 | 1.3 |
| AD | 48 | 0 |
| Vitesse d'attaque | 0.625 | 3.4% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Mark of the Storm
Kennen stuns enemies he hits 3 times with his abilities.

- **Portée** : 0
- Valeurs : `EnergyRestore` 25 · `StunDuration` 1.25 · `ReducedStunDuration` 0.5 · `MarkDuration` 6 · `DiminishingReturnDuration` 6

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Thundering Shuriken
Kennen throws a fast moving shuriken towards a location, causing damage and adding a Mark of the Storm to any opponent that it hits.

**Infobulle** : Kennen throws a shuriken, dealing {{ totaldamage }} magic damage to the first enemy hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 / 6.25 / 5.5 / 4.75 / 4 s
- **Coût** : 60 / 55 / 50 / 45 / 40
- **Portée** : 950
- `TotalDamage` = 75 / 125 / 175 / 225 / 275 + 75% AP
- Valeurs : `BaseDamage` 75 / 125 / 175 / 225 / 275

### W · Electrical Surge
Kennen passively deals extra damage and adds a Mark of the Storm to his target every few attacks, and he can activate this ability to damage and add another Mark of the Storm to targets who are already marked.

**Infobulle** : Passive: Every 5th Attack deals an additional {{ totaldamagepassive }} magic damage %i:OnHit% On-Hit.

Active: Kennen sends out a blast of electricity, dealing {{ totaldamageactive }} magic damage to nearby enemies affected by Mark of the Storm.
{{ spellmodifierdescriptionappend }}

- **Cooldown** : 13 / 11.2 / 9.5 / 7.75 / 6 s
- **Coût** : 40
- **Portée** : 725
- `TotalDamagePassive` = 35 / 45 / 55 / 65 / 75 + 35% AP + StatBySubPart
- `TotalDamageActive` = 70 / 95 / 120 / 145 / 170 + 80% AP
- Valeurs : `bADRatio` 0.8 / 0.9 / 1 / 1.1 / 1.2 · `BaseOnHitDamage` 35 / 45 / 55 / 65 / 75 · `BaseDamageActive` 70 / 95 / 120 / 145 / 170 · `APRatioActive` 0.8

### E · Lightning Rush
Kennen morphs into a lightning form, enabling him to pass through units and apply a Mark of the Storm. Kennen gains Move Speed when entering this form, and attack speed when leaving it.

**Infobulle** : Kennen turns into a ball of lightning, gaining {{ movementspeed*100 }}% Move Speed, dealing {{ totaldamage }} magic damage to enemies he passes through, and becoming Ghosted for {{ durationasball }} seconds. If Kennen damages at least one enemy, he gains {{ energyrefund }} Energy. 

After this ability ends, Kennen gains {{ totalas*100 }}% Attack Speed for {{ durationafterball }} seconds. Critical Strikes extend this duration by {{ critdurationbonus }} second(s). Kennen can Recast to end this Ability early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 80
- **Portée** : 170
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 80% AP
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `EnergyRefund` 40 · `MovementSpeed` 1 · `DurationAsBall` 2 · `TotalAS` 0.5 / 0.6 / 0.7 / 0.8 / 0.9 · `DurationAfterBall` 4 · `DamageToMinions` 0.65 · `DamageRadius` 200 · `linger` 0.15 · `CritDurationBonus` 1

### R · Slicing Maelstrom
Kennen summons a storm that strikes at nearby enemy champions for magical damage.

**Infobulle** : Kennen unleashes a magical storm, dealing {{ pertickdamagecalculated }} magic damage to all nearby enemies every {{ kennenrtickrate }} seconds, and gaining {{ kennenrdefenses }} Armor and {{ kennenrdefenses }} Magic Resist for {{ kennenrduration }} seconds. Successive hits deal {{ damageamp*100 }}% increased damage for each hit the enemy has already suffered.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 s
- **Portée** : 550
- `PerTickDamageCalculated` = 40 / 80 / 120 + 25% AP
- Valeurs : `BaseDamage` 40 / 80 / 120 · `APRatio` 0.25 · `DamageAmp` 0.1 · `KennenRTickRate` 0.5 · `KennenRDefenses` 25 / 50 / 75 · `KennenRDuration` 3

## Builds observés (haut niveau)
Source : 111 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Top : 98 parties · 43% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 50 | 51% | 42% |
| 1er objet : [[Hextech Gunblade]] | 27 | 28% | 33% |
| 1er objet : [[Stormsurge]] | 12 | 12% | 58% |
| Core : [[Hextech Rocketbelt]] → [[Void Staff]] → [[Shadowflame]] | 8 | 8% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 5 | 5% | 40% |
| Core : [[Stormsurge]] → [[Zhonya's Hourglass]] → [[Shadowflame]] | 4 | 4% | 75% |
| Bottes : [[Sorcerer's Shoes]] | 67 | 68% | 42% |
| Bottes : [[Ionian Boots of Lucidity]] | 13 | 13% | 46% |
| Bottes : [[Boots of Swiftness]] | 7 | 7% | 29% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 22 | 22% | 41% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 22 | 22% | 46% |
| Sorts : Flash + Ignite | 55 | 56% | 38% |
| Sorts : Flash + Teleport | 41 | 42% | 49% |
| Compétences : Q>W>E (EWQQQRQWQWRWWE) | 83 | 85% | 42% |
| Compétences : W>Q>E (WEQQQRWWWWQREQEER) | 8 | 8% | 38% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Absolute Focus]] · [[Scorch]] · Attack Speed, Adaptive Force, Health Scaling | 9 | 9% | 44% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Nimbus Cloak]] · [[Scorch]] · Attack Speed, Adaptive Force, Health | 4 | 4% | 25% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 64% (41% V) · [[Shadowflame]] 49% (46% V) · [[Hextech Gunblade]] 29% (32% V) · [[Zhonya's Hourglass]] 19% (47% V) · [[Stormsurge]] 19% (42% V) · [[Void Staff]] 15% (53% V) · [[Rabadon's Deathcap]] 10% (60% V) · [[Banshee's Veil]] 4% (50% V) · [[Blade of The Ruined King]] 3% (67% V) · [[Immortal Shieldbow]] 2% (100% V) · [[Guinsoo's Rageblade]] 2% (50% V) · [[Bloodletter's Curse]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 62% V, ×6.1 plus souvent
- [[Zhonya's Hourglass]] si ≥ 3 AD ennemis : vs physical damage, 11 parties, 46% V, ×1.6 plus souvent
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 10 parties, 60% V, ×1.6 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 9 parties, 44% V

**Face à (même poste)** : [[Jax]] 38% (8) · [[Zaahen]] 20% (5) · [[Yorick]] 20% (5) · [[Heimerdinger]] 80% (5) · [[Teemo]] 0% (5) · [[Darius]] 67% (3) · [[Ambessa]] 33% (3) · [[Gnar]] 67% (3) · [[Olaf]] 67% (3) · [[Gangplank]] 67% (3)

### Mid : 13 parties · 54% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hextech Rocketbelt]] | 8 | 62% | 50% |
| 1er objet : [[Hextech Gunblade]] | 2 | 15% | 50% |
| 1er objet : [[Shadowflame]] | 2 | 15% | 50% |
| Core : [[Hextech Rocketbelt]] → [[Shadowflame]] → [[Stormsurge]] | 2 | 15% | 0% |
| Core : [[Shadowflame]] → [[Banshee's Veil]] → [[Void Staff]] | 1 | 8% | 100% |
| Core : [[Stormsurge]] → [[Void Staff]] → [[Shadowflame]] | 1 | 8% | 100% |
| Bottes : [[Sorcerer's Shoes]] | 10 | 77% | 60% |
| Bottes : [[Mercury's Treads]] | 1 | 8% | 0% |
| Bottes : [[Ionian Boots of Lucidity]] | 1 | 8% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 4 | 31% | 50% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 3 | 23% | 33% |
| Sorts : Flash + Ignite | 12 | 92% | 50% |
| Sorts : Flash + Teleport | 1 | 8% | 100% |
| Compétences : Q>W>E (EWQQQRQWQWRWWE) | 12 | 92% | 50% |
| Compétences : W>Q>E (QWEWWRQWWQRQQEER) | 1 | 8% | 100% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Absolute Focus]] · [[Scorch]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 15% | 50% |
| Runes : [[Electrocute]] · [[Taste of Blood]] · [[Grisly Mementos]] · [[Ultimate Hunter]] / [[Scorch]] · [[Nimbus Cloak]] · Attack Speed, Adaptive Force, Health | 2 | 15% | 50% |

**Objets les plus achetés** : [[Hextech Rocketbelt]] 62% (50% V) · [[Shadowflame]] 54% (57% V) · [[Stormsurge]] 38% (40% V) · [[Void Staff]] 23% (100% V) · [[Hextech Gunblade]] 15% (50% V) · [[Zhonya's Hourglass]] 15% (0% V) · [[Rabadon's Deathcap]] 15% (50% V) · [[Banshee's Veil]] 8% (100% V)

**Face à (même poste)** : [[Katarina]] 75% (4)

## Conseils
**Avec :**
- You can stun your opponents by inflicting 3 Marks of the Storm upon them.
- Lightning Rush can be used to initiate fights with its Energy return component, allowing him to use other abilities afterward.
- You can land an initial Mark of the Storm debuff on an opponent with Thundering Shuriken, and then add to it with Electrical Surge.

**Contre :**
- Consider playing a bit more cautiously around Kennen when you have a Mark of the Storm debuff. If he hits you with 3 Marks of the Storm, you will get stunned.
- Kennen is flimsy by nature - turn and attack him if he gets careless with Lightning Rush.
