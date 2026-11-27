---
type: champion
id: Tristana
key: 18
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 9
defense: 3
magic: 5
difficulty: 4
---
# Tristana, the Yordle Gunner

Classes : [[Classe Marksman]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 727 apparitions : **9% de dégâts magiques**, soins 197/min, contrôle 0.3 s/min, encaisse 1143/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 102 |
| Régén PV | 4 | 0.5 |
| Mana | 300 | 32 |
| Régén ressource | 7.2 | 0.45 |
| Armure | 30 | 4 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.656 | 1.5% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Draw a Bead
Increases Tristana's Attack Range as she levels.

- **Cooldown** : 0 s
- **Portée** : 0
- `BonusPassiveRange` = 0→150 (niv. 1→18)

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Rapid Fire
Tristana fires her weapon rapidly, increasing her Attack Speed for a short time.

**Infobulle** : Tristana goes full-auto, gaining {{ attackspeedmod*100 }}% Attack Speed for {{ buffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 20
- Valeurs : `AttackSpeedMod` 0.4 / 0.6 / 0.8 / 1 / 1.2 · `BuffDuration` 7

### W · Rocket Jump
Tristana fires at the ground to propel her to a distant location, dealing damage and slowing surrounding units for a brief period where she lands.

**Infobulle** : Tristana launches herself, dealing {{ landingdamage }} magic damage and Slowing by {{ slowmod*-100 }}% for {{ slowduration }} seconds upon landing.

Champion takedowns and max stack Explosive Charge detonations on champions refresh this Ability's Cooldown.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 20 / 18 / 16 / 14 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 900
- `LandingDamage` = 70 / 105 / 140 / 175 / 210 + 100% bonus AD + 50% AP
- Valeurs : `BaseDamage` 70 / 105 / 140 / 175 / 210 · `SlowDuration` 2 · `SlowMod` -0.4 · `DamageRadius` 350 · `ADRatio` 1 · `APRatio` 0.5

### E · Explosive Charge
When Tristana kills a unit, her cannonballs burst into shrapnel, dealing damage to surrounding enemies. Can be activated to place a bomb on a target enemy that explodes after a short duration dealing damage to surrounding units.

**Infobulle** : Passive: Tristana's Attacks that kill enemies deal {{ passivedamage }} magic damage to surrounding enemies.

Active: Tristana attaches a bomb to an enemy or turret that deals {{ activedamage }} physical damage to surrounding enemies after {{ activeduration }} seconds. The damage is increased by {{ activeperstackamp*100 }}% each time Tristana hits an Attack or Ability (max 4 stacks).

At {{ activemaxstacks }} stacks, the bomb explodes immediately (max {{ activemaxdamage }} physical damage).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15.5 / 15 / 14.5 / 14 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 550
- `PassiveDamage` = 45 / 60 / 75 / 90 / 105 + 25% AP
- `ActiveDamage` = 60 / 85 / 110 / 135 / 160 + StatBySubPart + 50% AP
- Valeurs : `PassiveBaseDamage` 45 / 60 / 75 / 90 / 105 · `PassiveRadius` 300 · `ActiveBaseDamage` 60 / 85 / 110 / 135 / 160 · `ActiveBADRatio` 0.8 · `ActiveRadius` 300 · `ActiveTowerRadius` 600 · `ActiveMaxStacks` 4 · `ActiveDuration` 4 · `ActivePerStackAmp` 0.25 · `CritChanceModifier` 0.4 · `APRatio` 0.5

### R · Buster Shot
Tristana loads a massive cannonball into her weapon and fires it at an enemy unit. This deals Magic Damage and knocks the target back. If the target is carrying the Explosive Charge bomb, the bomb detonation radius is doubled.

**Infobulle** : Tristana fires a massive cannonball, dealing {{ damagecalc }} magic damage to the target, Knocking Back and Stunning them and surrounding enemies for {{ stunduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 s
- **Coût** : 100
- **Portée** : 550
- `DamageCalc` = 225 / 275 / 325 + 70% bonus AD + 100% AP
- Valeurs : `BaseDamage` 225 / 275 / 325 · `KnockbackDistance` 600 / 800 / 1000 · `KnockbackArea` 200 · `StunDuration` 0.4 / 0.55 / 0.7 · `APRatio` 1

## Builds observés (haut niveau)
Source : 564 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Tristana ADC]] : 455 parties · 51% de victoires · 1er objet [[Yun Tal Wildarrows]]
- [[Tristana Mid]] : 82 parties · 44% de victoires · 1er objet [[Yun Tal Wildarrows]]
- [[Tristana Top]] : 27 parties · 48% de victoires · 1er objet [[Yun Tal Wildarrows]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Her massive gun allows Tristana to fire on targets at a great distance. Utilize this to prevent your enemies from ever laying a hand on you.
- Use Rocket Jump after you have stacked up your Explosive Charge on an enemy to finish them off with a burst of damage.
- Use Rapid Fire to help stack up your Explosive Charge on enemy champions.

**Contre :**
- If you see Tristana activate Rapid Fire in a fight, stun her and try to back off until the spell dissipates.
- Stand away from your creeps in a lane to take less collateral damage from Explosive Charge.
