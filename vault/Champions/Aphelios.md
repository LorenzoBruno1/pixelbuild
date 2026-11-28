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

Classes : [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2455 apparitions : **4% de dégâts magiques**, soins 223/min, contrôle 0.5 s/min, encaisse 1202/min.
Profils : [[Profil AD]]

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
Source : 1694 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Aphelios ADC]] : 1683 parties · 47% de victoires · 1er objet [[The Collector]]
- [[Aphelios Mid]] : 11 parties · 36% de victoires · 1er objet [[The Collector]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Each of Aphelios' weapons have different strengths, so try to find the right situation for your current weapons. 

**Contre :**
- Each of Aphelios' weapons have different weaknesses, try to exploit the ones that work best for your champion. Watch out for the purple Gravity gun, it can root you.
