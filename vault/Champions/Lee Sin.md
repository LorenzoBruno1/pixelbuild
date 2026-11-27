---
type: champion
id: LeeSin
key: 64
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Energy
attack: 8
defense: 5
magic: 3
difficulty: 6
---
# Lee Sin, the Blind Monk

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 1102 apparitions : **14% de dégâts magiques**, soins 457/min, contrôle 0.8 s/min, encaisse 2126/min.
Tags : #AD · #Healer · #Tank · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 645 | 108 |
| Régén PV | 7.5 | 0.7 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 36 | 4.5 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.651 | 3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Flurry
After Lee Sin uses an ability, his next 2 basic attacks gain Attack Speed and return Energy.

- **Portée** : 0
- `EnergyReturn` = ByCharLevelBreakpoints
- Valeurs : `PassiveAS` 40 · `FirstHitEnergyMult` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Sonic Wave / Resonating Strike
Sonic Wave: Lee Sin projects a discordant wave of sound to locate his enemies, dealing physical damage to the first enemy it encounters. If Sonic Wave hits, Lee Sin can cast Resonating Strike for the next 3 seconds.
Resonating Strike: Lee Sin dashes to the enemy hit by Sonic Wave, dealing physical damage based on the target's missing Health.

**Infobulle** : Lee Sin projects a discordant wave of sound, dealing {{ initialdamage }} physical damage to the first enemy hit, granting True Sight of them, and allows Lee Sin to Recast for the next {{ reactivatetime }} seconds.

Recast: Lee Sin dashes to the enemy hit by the sound wave, dealing between {{ recastdamage }} to {{ empowereddamage }} physical damage scaling with the target's missing Health. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 50
- **Portée** : 1100
- `InitialDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- `RecastDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- Valeurs : `Q1BaseDamage` 60 / 90 / 120 / 150 / 180 · `Q2BaseDamage` 60 / 90 / 120 / 150 / 180 · `Q1ADRatio` 0.9 · `Q2ADRatio` 0.9 · `Q2MaxMissingHealthMod` 1 · `ReactivateTime` 3 · `CherryBonusHaste` 30 · `DashSpeed` 1350

### W · Safeguard / Iron Will
Safeguard: Lee Sin rushes to target ally, shielding himself from damage. If the ally is a champion, they are also shielded. After using Safeguard, Lee Sin can cast Iron Will.
Iron Will: Lee Sin's intense training allows him to thrive in battle. Lee Sin gains Omnivamp.

**Infobulle** : Lee Sin dashes to an ally or ward. If the target is a champion, Lee Sin grants them and himself {{ shieldamount }} Shield for {{ shieldduration }} seconds. Lee Sin may Recast for the next {{ w1reactivatetime }} seconds.

Recast: Lee Sin gains {{ lifestealandspellvamp }}% Omnivamp for {{ lifestealandspellvamptime }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 50
- **Portée** : 700
- `ShieldAmount` = 60 / 105 / 150 / 195 / 240 + 80% AP
- Valeurs : `LifestealAndSpellVamp` 10 / 14 / 18 / 22 / 26 · `ShieldValue` 60 / 105 / 150 / 195 / 240 · `ShieldDuration` 2 · `DashSpeed` 1350 · `W1ReactivateTime` 3 · `W1CooldownRecovered` 0.5 · `LifestealAndSpellVampTime` 4

### E · Tempest / Cripple
Tempest: Lee Sin smashes the ground, sending out a shockwave that deals magic damage and reveals enemy units hit. If Tempest hits an enemy, Lee Sin can cast cripple.
Cripple: Lee Sin cripples nearby enemies damaged by Tempest, reducing their Move Speed. Move Speed recovers gradually over the duration.

**Infobulle** : Lee Sin smashes the ground, sending out a shockwave that deals {{ initialdamage }} magic damage and reveals them for {{ slowduration }} seconds. If this hits an enemy, Lee Sin can Recast for the next {{ reactivatetime }} seconds.

Recast: Lee Sin Slows nearby enemies struck by the shockwave by {{ slowamount }}% decaying over {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 50
- **Portée** : 450
- `InitialDamage` = 35 / 60 / 85 / 110 / 135 + 90% AD
- Valeurs : `SlowAmount` 35 / 45 / 55 / 65 / 75 · `E1Damage` 35 / 60 / 85 / 110 / 135 · `ReactivateTime` 3 · `SlowDuration` 4

### R · Dragon's Rage
Lee Sin performs a powerful roundhouse kick launching his target back, dealing physical damage to the target and any enemies they collide with. Enemies the target collides with are knocked into the air for a short duration. This technique was taught to him by Jesse Perring, although Lee Sin does not kick players off the map.

**Infobulle** : Lee Sin performs a powerful roundhouse kick Knocking Back an enemy champion and dealing {{ damage }} physical damage.

Enemies the target collides with are briefly Knocked Up and take {{ damage }} plus {{ percenthpcarrythrough }}% of the kicked enemy's bonus Health as physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 110 / 85 / 60 s
- **Portée** : 375
- `Damage` = 150 / 350 / 550 + 200% bonus AD
- Valeurs : `BaseDamage` 150 / 350 / 550 · `PercentHPCarryThrough` 12 / 15 / 18 · `KickDistance` 800

## Builds observés (haut niveau)
Source : 726 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 702 parties · 52% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 436 | 62% | 52% |
| 1er objet : [[Profane Hydra]] | 138 | 20% | 49% |
| 1er objet : [[Black Cleaver]] | 74 | 10% | 60% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 137 | 20% | 57% |
| Core : [[Eclipse]] → [[Guardian Angel]] → [[Black Cleaver]] | 32 | 5% | 72% |
| Core : [[Profane Hydra]] → [[Edge of Night]] → [[Voltaic Cyclosword]] | 28 | 4% | 61% |
| Bottes : [[Mercury's Treads]] | 276 | 39% | 59% |
| Bottes : [[Plated Steelcaps]] | 201 | 29% | 54% |
| Bottes : [[Ionian Boots of Lucidity]] | 20 | 3% | 35% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 216 | 31% | 50% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 97 | 14% | 55% |
| Sorts : Flash + Smite | 702 | 100% | 52% |
| Compétences : Q>W>E (EQWQQRQWQWRWWEER) | 607 | 86% | 52% |
| Compétences : Q>E>W (EQWQQRQEQER) | 93 | 13% | 47% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 177 | 25% | 52% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Cut Down]] / [[Magical Footwear]] · [[Cosmic Insight]] · Attack Speed, Adaptive Force, Health | 57 | 8% | 58% |

**Objets les plus achetés** : [[Eclipse]] 64% (53% V) · [[Black Cleaver]] 58% (56% V) · [[Death's Dance]] 43% (55% V) · [[Voltaic Cyclosword]] 21% (51% V) · [[Profane Hydra]] 21% (49% V) · [[Guardian Angel]] 16% (68% V) · [[Maw of Malmortius]] 12% (54% V) · [[Edge of Night]] 7% (56% V) · [[Bastionbreaker]] 5% (45% V) · [[Serpent's Fang]] 5% (51% V) · [[Sundered Sky]] 3% (55% V) · [[Hubris]] 3% (40% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Maw of Malmortius]] si ≥ 3 AP ennemis : vs magic damage, 48 parties, 50% V, ×2.5 plus souvent
- [[Plated Steelcaps]] si ≥ 3 AD ennemis : vs physical damage, 159 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 154 parties, 57% V
- [[Mercury's Treads]] si ≥ 3 heavy CC ennemis : vs crowd control, 41 parties, 51% V

**Face à (même poste)** : [[Qiyana]] 56% (57) · [[Jarvan IV]] 51% (43) · [[Naafiri]] 51% (35) · [[Graves]] 52% (33) · [[Vi]] 42% (31) · [[Nidalee]] 55% (29) · [[Taliyah]] 48% (25) · [[Viego]] 56% (23) · [[Kha'Zix]] 46% (22) · [[Sylas]] 38% (21)

### Top : 14 parties · 36% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Eclipse]] | 6 | 43% | 17% |
| 1er objet : [[Ravenous Hydra]] | 2 | 14% | 50% |
| 1er objet : [[Voltaic Cyclosword]] | 1 | 7% | 0% |
| Core : [[Eclipse]] → [[Black Cleaver]] → [[Death's Dance]] | 1 | 7% | 0% |
| Core : [[Hubris]] → [[Chempunk Chainsword]] → [[Voltaic Cyclosword]] | 1 | 7% | 100% |
| Bottes : [[Plated Steelcaps]] | 5 | 36% | 60% |
| Bottes : [[Mercury's Treads]] | 4 | 29% | 25% |
| Bottes : [[Gluttonous Greaves]] | 1 | 7% | 0% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 36% | 40% |
| Départ : [[Doran's Blade]] + [[Health Potion]] | 4 | 29% | 25% |
| Sorts : Flash + Ignite | 10 | 71% | 40% |
| Sorts : Flash + Teleport | 4 | 29% | 25% |
| Compétences : Q>W>E (EWQWWRQQWQRQWEER) | 6 | 43% | 17% |
| Compétences : Q>E>W (EQWQQRQEQWREEEWR) | 4 | 29% | 75% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Shield Bash]] · [[Bone Plating]] · Adaptive Force, Adaptive Force, Health | 2 | 14% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Coup de Grace]] / [[Cosmic Insight]] · [[Magical Footwear]] · Attack Speed, Adaptive Force, Health Scaling | 2 | 14% | 0% |

**Objets les plus achetés** : [[Eclipse]] 43% (17% V) · [[Black Cleaver]] 36% (40% V) · [[Ravenous Hydra]] 21% (33% V) · [[Voltaic Cyclosword]] 21% (67% V) · [[Death's Dance]] 21% (67% V) · [[Profane Hydra]] 7% (100% V) · [[Sundered Sky]] 7% (100% V) · [[Hubris]] 7% (100% V) · [[Chempunk Chainsword]] 7% (100% V) · [[Trinity Force]] 7% (0% V)

### Mid : 10 parties · 50% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Hubris]] | 4 | 40% | 50% |
| 1er objet : [[Profane Hydra]] | 3 | 30% | 67% |
| 1er objet : [[Eclipse]] | 2 | 20% | 0% |
| Core : [[Ravenous Hydra]] → [[Death's Dance]] → [[Eclipse]] | 1 | 10% | 100% |
| Core : [[Hubris]] → [[Bastionbreaker]] → [[Profane Hydra]] | 1 | 10% | 0% |
| Core : [[Hubris]] → [[Profane Hydra]] → [[Voltaic Cyclosword]] | 1 | 10% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 5 | 50% | 60% |
| Bottes : [[Mercury's Treads]] | 2 | 20% | 50% |
| Bottes : [[Plated Steelcaps]] | 1 | 10% | 100% |
| Départ : [[Doran's Blade]] + [[Health Potion]] + [[Stealth Ward]] | 5 | 50% | 60% |
| Départ : [[Doran's Shield]] + [[Health Potion]] | 1 | 10% | 100% |
| Sorts : Flash + Ignite | 9 | 90% | 56% |
| Sorts : Flash + Teleport | 1 | 10% | 0% |
| Compétences : Q>W>E (EQWQQRQWQWRWWEE) | 9 | 90% | 56% |
| Compétences : Q>E>W (EQWQQRQEQEREEW) | 1 | 10% | 0% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Second Wind]] · [[Overgrowth]] · Adaptive Force, Adaptive Force, Health | 1 | 10% | 100% |
| Runes : [[Conqueror]] · [[Absorb Life]] · [[Legend Alacrity]] · [[Cut Down]] / [[Revitalize]] · [[Second Wind]] · Adaptive Force, Adaptive Force, Health | 1 | 10% | 0% |

**Objets les plus achetés** : [[Profane Hydra]] 60% (67% V) · [[Death's Dance]] 50% (60% V) · [[Hubris]] 40% (50% V) · [[Eclipse]] 30% (33% V) · [[Voltaic Cyclosword]] 30% (67% V) · [[Ravenous Hydra]] 10% (100% V) · [[Lord Dominik's Regards]] 10% (0% V) · [[Bastionbreaker]] 10% (0% V) · [[Serpent's Fang]] 10% (0% V) · [[Guardian Angel]] 10% (100% V) · [[Black Cleaver]] 10% (100% V) · [[Axiom Arc]] 10% (100% V)

## Conseils
**Avec :**
- Use Sonic Wave before Dragon's Rage so you can chase the target with Resonating Strike.
- Take advantage of Flurry by weaving in basic attacks between spell casts - this maximizes damage output and minimizes Energy loss.
- Self-casting Safeguard and using Iron Will are powerful tools for killing neutral monsters (in the jungle).

**Contre :**
- Stay spread out to minimize the impact of Lee Sin's ultimate, Dragon's Rage.
- Lee Sin has powerful tools to combat physical damage in Iron Will and Cripple but he is still vulnerable to magic damage.
- Lee Sin relies heavily on following up with his abilities. Use disables to prevent him from chaining together his abilities and attacks.
