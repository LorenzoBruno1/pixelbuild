---
type: champion
id: Aphelios
key: 523
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 6
defense: 2
magic: 1
difficulty: 10
---
# Aphelios, the Weapon of the Faithful

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 401 apparitions : **4% de dégâts magiques**, soins 231/min, contrôle 0.5 s/min, encaisse 1172/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 102 |
| Régén PV | 3.25 | 0.55 |
| Mana | 348 | 42 |
| Régén ressource | 6.5 | 0.4 |
| Armure | 26 | 4.2 |
| RM | 33 | 1.1 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.665 | 2.1% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · The Hitman and the Seer
Aphelios wields 5 Lunari Weapons made by his sister Alune. He has access to two at a time: one main-hand and one off-hand. Each weapon has a unique Basic Attack and Ability. Attacks and abilities consume a weapon's ammo. When out of ammo, Aphelios discards the weapon and Alune summons the next of the 5.

- **Cooldown** : 2 s
- **Coût** : 20
- **Portée** : 0
- `AttackSpeed` = BuffCounterByNamedDataValue
- `AttackSpeedMax` = ProductOfSubParts
- `AttackDamage` = BuffCounterByNamedDataValue
- `AttackDamageMax` = ProductOfSubParts
- `ArPenBonus` = BuffCounterByNamedDataValue
- `ArPenBonusMax` = ProductOfSubParts
- Valeurs : `MaxRanksPerStat` 6 · `ADPerRank` 4 · `ASPerRank` 0.09 · `APPerRank` 4.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Weapon Abilites
Aphelios has 5 different activated abilities, based on his main-hand weapon:

Calibrum (Rifle): Long range shot that marks its target for a long-range follow-up attack.
Severum (Scythe Pistol): Run fast while attacking nearby enemies with both weapons.
Gravitum (Cannon): Root all enemies slowed by this weapon.
Infernum (Flamethrower): Blast enemies in a cone and attack them with your off-hand weapon.
Crescendum (Chakram): Deploy a sentry that shoots your off-hand weapon.

**Infobulle** : {{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 60
- **Portée** : 1450

### W · Phase
Aphelios swaps his main-hand gun with his off-hand gun, replacing his basic attack and activated ability.

**Infobulle** : Swap main-hand and off-hand weapons, equipping Gravitum.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.8 s
- **Portée** : 250

### E · Weapon Queue System
Aphelios has no third ability. This slot shows the next weapon Alune will give him. Weapon order begins fixed but may change over game time -- when a weapon is out of ammo it goes to the end of the order.

**Infobulle** : {{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 1000

### R · Moonlight Vigil
Fire a concentrated blast of moonlight that explodes on enemy champions. Applies the unique effect of Aphelios' main-hand gun.

**Infobulle** : Aphelios fires a concentrated blast of moonlight that explodes when it hits a champion, dealing {{ maxdamage }} physical damage to surrounding enemies.

Then, Aphelios attacks all champions hit with his main-hand weapon. {{ Spell_ApheliosR_WeaponMod_{{ f1 }} }}{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 1300
- `MaxDamage` = 125 / 175 / 225 + 20% bonus AD + 100% AP
- `InfernumRBonusDamage` = 50 / 100 / 150 + 25% bonus AD
- `GravitumRBonusSlow` = 0.99
- `CritDamageModCalc` = 1 + ProductOfSubParts
- `InfernumRPenalty` = 0.9
- `{36ebd3cf}` = 100% stat9
- Valeurs : `RBaseDamage` 125 / 175 / 225 · `SeverumRHealBonus` 250 / 350 / 450 · `CalibrumRMarkBonusDamage` 50 / 80 / 110 · `CrescendumRBonusMinis` 5 · `InfernumRBonusDamageBase` 50 / 100 / 150 · `GravitumRBonusSlowBase` 0.99 · `CritDamageMod` 0.3 · `GravitumRRootDuration` 1.35

## Builds observés (haut niveau)
Source : 234 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 234 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[The Collector]] | 112 | 48% | 43% |
| 1er objet : [[Stormrazor]] | 59 | 25% | 61% |
| 1er objet : [[Hexoptics C44]] | 56 | 24% | 59% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 38 | 16% | 40% |
| Core : [[Stormrazor]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 23 | 10% | 74% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 14 | 6% | 79% |
| Bottes : [[Berserker's Greaves]] | 95 | 41% | 47% |
| Bottes : [[Gluttonous Greaves]] | 63 | 27% | 64% |
| Bottes : [[Boots of Swiftness]] | 22 | 9% | 55% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 94 | 40% | 55% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 94 | 40% | 53% |
| Sorts : Flash + Barrier | 91 | 39% | 55% |
| Sorts : Flash + Ghost | 86 | 37% | 46% |
| Compétences : Q>E>W (QQQEQREQEQEEREWWWW) | 175 | 75% | 55% |
| Compétences : Q>W>E (QQQWQRWQWQWRWWEEER) | 26 | 11% | 31% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 37 | 16% | 65% |
| Runes : [[Press the Attack]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 19 | 8% | 53% |

**Objets les plus achetés** : [[Infinity Edge]] 74% (58% V) · [[The Collector]] 53% (45% V) · [[Lord Dominik's Regards]] 46% (58% V) · [[Stormrazor]] 33% (58% V) · [[Hexoptics C44]] 32% (60% V) · [[Phantom Dancer]] 17% (64% V) · [[Runaan's Hurricane]] 12% (62% V) · [[Mortal Reminder]] 11% (62% V) · [[Guardian Angel]] 7% (71% V) · [[Immortal Shieldbow]] 6% (54% V) · [[Bloodthirster]] 5% (83% V) · [[Mercurial Scimitar]] 4% (70% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 13 parties, 62% V, ×1.9 plus souvent

**Face à (même poste)** : [[Yunara]] 57% (35) · [[Jhin]] 55% (22) · [[Ezreal]] 45% (20) · [[Corki]] 79% (14) · [[Kalista]] 25% (12) · [[Zeri]] 25% (12) · [[Jinx]] 60% (10) · [[Tristana]] 56% (9) · [[Xayah]] 56% (9) · [[Caitlyn]] 62% (8)

## Conseils
**Avec :**
- Each of Aphelios' weapons have different strengths, so try to find the right situation for your current weapons. 

**Contre :**
- Each of Aphelios' weapons have different weaknesses, try to exploit the ones that work best for your champion. Watch out for the purple Gravity gun, it can root you.
