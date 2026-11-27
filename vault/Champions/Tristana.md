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

Classes : [[Marksman]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 505 apparitions : **9% de dégâts magiques**, soins 200/min, contrôle 0.3 s/min, encaisse 1142/min.
Tags : #AD · #Assassin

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
Source : 342 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 269 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Yun Tal Wildarrows]] | 211 | 78% | 49% |
| 1er objet : [[The Collector]] | 32 | 12% | 53% |
| 1er objet : [[Hexoptics C44]] | 23 | 9% | 61% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 82 | 30% | 55% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 21 | 8% | 52% |
| Core : [[The Collector]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 15 | 6% | 67% |
| Bottes : [[Berserker's Greaves]] | 153 | 57% | 50% |
| Bottes : [[Gluttonous Greaves]] | 71 | 26% | 61% |
| Bottes : [[Plated Steelcaps]] | 26 | 10% | 31% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 122 | 45% | 48% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 112 | 42% | 54% |
| Sorts : Flash + Barrier | 128 | 48% | 52% |
| Sorts : Exhaust + Flash | 106 | 39% | 42% |
| Compétences : E>Q>W (QWEEEREQEQRQQW) | 262 | 97% | 51% |
| Compétences : Q>E>W (QEWQQREQQEEREWWWRW) | 3 | 1% | 0% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 41 | 15% | 56% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 40 | 15% | 57% |

**Objets les plus achetés** : [[Yun Tal Wildarrows]] 79% (49% V) · [[Infinity Edge]] 70% (56% V) · [[Navori Flickerblade]] 66% (56% V) · [[Lord Dominik's Regards]] 35% (53% V) · [[Hexoptics C44]] 16% (60% V) · [[The Collector]] 13% (53% V) · [[Guardian Angel]] 10% (48% V) · [[Mortal Reminder]] 8% (50% V) · [[Bloodthirster]] 6% (47% V) · [[Mercurial Scimitar]] 4% (92% V) · [[Immortal Shieldbow]] 2% (80% V) · [[Rapid Firecannon]] 1% (0% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Lord Dominik's Regards]] si ≥ 3 heavy CC ennemis : vs crowd control, 12 parties, 58% V, ×1.6 plus souvent

**Face à (même poste)** : [[Yunara]] 55% (29) · [[Kai'Sa]] 50% (24) · [[Corki]] 45% (20) · [[Jhin]] 70% (20) · [[Ezreal]] 67% (15) · [[Zeri]] 36% (14) · [[Lucian]] 25% (12) · [[Xayah]] 46% (11) · [[Ashe]] 60% (10) · [[Kalista]] 40% (10)

### Mid : 58 parties · 40% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Yun Tal Wildarrows]] | 42 | 72% | 38% |
| 1er objet : [[Kraken Slayer]] | 7 | 12% | 14% |
| 1er objet : [[The Collector]] | 5 | 9% | 60% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 10 | 17% | 40% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 10 | 17% | 50% |
| Core : [[Hexoptics C44]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 2 | 3% | 100% |
| Bottes : [[Berserker's Greaves]] | 37 | 64% | 38% |
| Bottes : [[Mercury's Treads]] | 8 | 14% | 50% |
| Bottes : [[Plated Steelcaps]] | 6 | 10% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 27 | 47% | 52% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 20 | 34% | 20% |
| Sorts : Flash + Teleport | 21 | 36% | 38% |
| Sorts : Exhaust + Flash | 18 | 31% | 28% |
| Compétences : E>Q>W (EWQEEREQEQQRQWWWRW) | 58 | 100% | 40% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 3 | 5% | 67% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Triple Tonic]] · [[Cash Back]] · Attack Speed, Adaptive Force, Health | 3 | 5% | 0% |

**Objets les plus achetés** : [[Yun Tal Wildarrows]] 72% (38% V) · [[Infinity Edge]] 59% (56% V) · [[Navori Flickerblade]] 45% (38% V) · [[Lord Dominik's Regards]] 33% (63% V) · [[Kraken Slayer]] 12% (14% V) · [[Hexoptics C44]] 10% (83% V) · [[Mortal Reminder]] 9% (0% V) · [[The Collector]] 9% (60% V) · [[Guardian Angel]] 5% (67% V) · [[Bloodthirster]] 3% (100% V) · [[Blade of The Ruined King]] 2% (0% V) · [[Immortal Shieldbow]] 2% (100% V)

**Face à (même poste)** : [[Syndra]] 71% (7) · [[Ahri]] 75% (4) · [[Kassadin]] 50% (4) · [[Sylas]] 25% (4) · [[Orianna]] 25% (4) · [[Locke]] 67% (3) · [[Galio]] 33% (3)

### Top : 15 parties · 47% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Kraken Slayer]] | 8 | 53% | 38% |
| 1er objet : [[Yun Tal Wildarrows]] | 7 | 47% | 57% |
| Core : [[Kraken Slayer]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 3 | 20% | 67% |
| Core : [[Kraken Slayer]] → [[Lord Dominik's Regards]] → [[Navori Flickerblade]] | 2 | 13% | 50% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Immortal Shieldbow]] | 1 | 7% | 0% |
| Bottes : [[Berserker's Greaves]] | 5 | 33% | 20% |
| Bottes : [[Plated Steelcaps]] | 3 | 20% | 67% |
| Bottes : [[Gluttonous Greaves]] | 3 | 20% | 67% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 6 | 40% | 33% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 6 | 40% | 33% |
| Sorts : Exhaust + Flash | 6 | 40% | 17% |
| Sorts : Cleanse + Flash | 2 | 13% | 50% |
| Compétences : E>Q>W (QEWEEREQEQRQQWWRWW) | 15 | 100% | 47% |
| Runes : [[Lethal Tempo]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 1 | 7% | 0% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Bone Plating]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health | 1 | 7% | 100% |

**Objets les plus achetés** : [[Infinity Edge]] 67% (50% V) · [[Navori Flickerblade]] 60% (56% V) · [[Kraken Slayer]] 53% (38% V) · [[Yun Tal Wildarrows]] 47% (57% V) · [[Lord Dominik's Regards]] 40% (67% V) · [[Maw of Malmortius]] 13% (50% V) · [[Immortal Shieldbow]] 7% (0% V) · [[Mortal Reminder]] 7% (0% V) · [[Bloodthirster]] 7% (100% V) · [[Mercurial Scimitar]] 7% (100% V)

## Conseils
**Avec :**
- Her massive gun allows Tristana to fire on targets at a great distance. Utilize this to prevent your enemies from ever laying a hand on you.
- Use Rocket Jump after you have stacked up your Explosive Charge on an enemy to finish them off with a burst of damage.
- Use Rapid Fire to help stack up your Explosive Charge on enemy champions.

**Contre :**
- If you see Tristana activate Rapid Fire in a fight, stun her and try to back off until the spell dissipates.
- Stand away from your creeps in a lane to take less collateral damage from Explosive Charge.
