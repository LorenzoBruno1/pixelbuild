---
type: champion
id: Nocturne
key: 56
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, HeavyCC, Assassin]
resource: Mana
attack: 9
defense: 5
magic: 2
difficulty: 4
---
# Nocturne, the Eternal Nightmare

Classes : [[Fighter]] · [[Assassin]]

## Profil mesuré en partie
Mesuré sur 194 apparitions : **6% de dégâts magiques**, soins 469/min, contrôle 5.7 s/min, encaisse 1902/min.
Tags : #AD · #Healer · #HeavyCC · #Assassin

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 109 |
| Régén PV | 7 | 0.75 |
| Mana | 275 | 35 |
| Régén ressource | 7 | 0.45 |
| Armure | 36 | 4.2 |
| RM | 32 | 1.55 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.721 | 2.7% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Umbra Blades
Every few seconds, Nocturne's next attack strikes surrounding enemies for bonus physical damage and heals himself. 

Nocturne's basic attacks reduce this cooldown.

- **Cooldown** : 12 s
- **Portée** : 0
- `TotalDamageNoCrit` = 120% AD
- `TotalHealing` = {ee18a47b} + 30% AP
- `TotalDamageCrit` = 110% AD
- Valeurs : `AACDR` 1 · `AAChampMonsterCDR` 3 · `Cooldown` 12 · `Radius` 360 · `DamageMinionMod` 0.5 · `HealMinionMod` 0.5 · `HealingAPRatio` 0.3 · `HealLevel1Value` 13 · `HealLevel18Value` 32 · `TotalDamageNoCritADRatio` 1.2 · `TotalDamageCritADRatio` 1.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Duskbringer
Nocturne throws a shadow blade that deals damage, leaves a Dusk Trail, and causes champions to leave a Dusk Trail. While on the trail, Nocturne can move through units and has increased Move Speed and Attack Damage.

**Infobulle** : Nocturne throws a shadow blade, dealing {{ totaldamage }} physical damage and leaving a dusk trail for {{ trailduration }} seconds. Enemy champions hit also leave a trail. 

While on the trail, Nocturne is Ghosted and gains {{ movespeed }}% Move Speed and {{ bonustrailad }} Attack Damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 1125
- `TotalDamage` = 65 / 105 / 145 / 185 / 225 + 85% bonus AD
- Valeurs : `BaseDamage` 65 / 105 / 145 / 185 / 225 · `MoveSpeed` 20 / 25 / 30 / 35 / 40 · `BonusTrailAD` 15 / 25 / 35 / 45 / 55 · `TrailDuration` 5

### W · Shroud of Darkness
Nocturne empowers his blades, passively gaining Attack Speed. Activating Shroud of Darkness allows Nocturne to fade into the shadows, creating a magical barrier which blocks a single enemy ability and doubles his passive Attack Speed if successful.

**Infobulle** : Passive: Nocturne gains {{ activeas }}% Attack Speed.

Active: Nocturne creates a shadow barrier for 1.5 seconds that blocks the next enemy Ability. If an Ability is blocked, this Ability's passive effect is increased to {{ activeas*2 }}% Attack Speed for {{ doubleasduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 50
- **Portée** : 20
- Valeurs : `ActiveAS` 30 / 35 / 40 / 45 / 50 · `PassiveAS` 0.3 / 0.05 / 0.05 / 0.05 / 0.05 · `ShieldDuration` 1.5 · `DoubleASDuration` 5

### E · Unspeakable Horror
Nocturne plants a nightmare into his target's mind, dealing damage each second and applying fear to the target if they do not get out of range by the end of the duration.

**Infobulle** : Passive: Nocturne gains {{ tooltipfearms*100 }}% Move Speed toward Feared enemies.

Active: Nocturne plants a nightmare tether into his target, dealing {{ totaldamage }} magic damage over {{ leashduration }} seconds. If the tether remains unbroken, the target is Feared for {{ ccduration }} second(s).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 14 / 13 / 12 / 11 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 425
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 100% AP
- Valeurs : `TooltipFearMS` 0.9 · `DamageToDeal` 80 / 125 / 170 / 215 / 260 · `CCDuration` 1.25 / 1.5 / 1.75 / 2 / 2.25 · `LeashDuration` 2 · `LeashBreakRange` 465

### R · Paranoia
Nocturne reduces the sight radius of all enemy champions and removes their ally vision in the process. He can then launch himself at a nearby enemy champion.

**Infobulle** : Nocturne darkens the map, reducing the sight radius of all enemy champions and removing their vision of allies for {{ paranoiaduration }} seconds. Nocturne can Recast this Ability during the duration to launch himself at an enemy champion dealing {{ damage }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 140 / 115 / 90 s
- **Coût** : 100
- **Portée** : 2500 / 3250 / 4000
- `Damage` = 150 / 275 / 400 + 120% bonus AD
- Valeurs : `ParanoiaDuration` 6 · `TrackDistance` 3500 / 4250 / 5000 · `BaseDamage` 150 / 275 / 400 · `DashSpeed` 1800

## Builds observés (haut niveau)
Source : 114 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Jungle : 114 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Experimental Hexplate]] | 74 | 65% | 45% |
| 1er objet : [[Axiom Arc]] | 21 | 18% | 62% |
| 1er objet : [[Profane Hydra]] | 14 | 12% | 43% |
| Core : [[Experimental Hexplate]] → [[Guardian Angel]] → [[Stridebreaker]] | 9 | 8% | 33% |
| Core : [[Experimental Hexplate]] → [[Black Cleaver]] → [[Stridebreaker]] | 9 | 8% | 56% |
| Core : [[Profane Hydra]] → [[Axiom Arc]] → [[Voltaic Cyclosword]] | 6 | 5% | 33% |
| Bottes : [[Plated Steelcaps]] | 30 | 26% | 57% |
| Bottes : [[Mercury's Treads]] | 24 | 21% | 46% |
| Bottes : [[Ionian Boots of Lucidity]] | 15 | 13% | 53% |
| Départ : [[Scorchclaw Pup]] + [[Health Potion]] + [[Stealth Ward]] | 35 | 31% | 46% |
| Départ : [[Scorchclaw Pup]] + [[Stealth Ward]] | 33 | 29% | 46% |
| Sorts : Flash + Smite | 114 | 100% | 49% |
| Compétences : Q>E>W (QWQEQRQEQEREE) | 87 | 76% | 49% |
| Compétences : Q>W>E (QWQEQRQWQWRWWEER) | 27 | 24% | 48% |
| Runes : [[Conqueror]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Grisly Mementos]] · [[Ultimate Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 18 | 16% | 39% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Alacrity]] · [[Last Stand]] / [[Grisly Mementos]] · [[Ultimate Hunter]] · Attack Speed, Adaptive Force, Health Scaling | 14 | 12% | 50% |

**Objets les plus achetés** : [[Experimental Hexplate]] 70% (45% V) · [[Stridebreaker]] 49% (46% V) · [[Axiom Arc]] 31% (54% V) · [[Profane Hydra]] 24% (56% V) · [[Black Cleaver]] 21% (50% V) · [[Guardian Angel]] 19% (50% V) · [[Voltaic Cyclosword]] 17% (63% V) · [[Death's Dance]] 16% (83% V) · [[Serpent's Fang]] 5% (50% V) · [[Lord Dominik's Regards]] 4% (40% V) · [[The Collector]] 3% (0% V) · [[Hubris]] 3% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Death's Dance]] si ≥ 2 assassins ennemis : vs burst, 13 parties, 77% V, ×2.2 plus souvent
- [[Black Cleaver]] si ≥ 2 tanks ennemis : vs tanks, 14 parties, 36% V, ×2.1 plus souvent
- [[Black Cleaver]] si ≥ 3 AP ennemis : vs magic damage, 14 parties, 57% V, ×2.0 plus souvent
- [[Profane Hydra]] si ≥ 2 assassins ennemis : vs burst, 19 parties, 53% V, ×2.0 plus souvent, **acheté en 1er**
- [[Guardian Angel]] si ≥ 2 healers ennemis : Anti-heal, 9 parties, 44% V, ×1.8 plus souvent
- [[Axiom Arc]] si ≥ 3 AD ennemis : vs physical damage, 22 parties, 55% V, ×1.6 plus souvent, **acheté en 1er**
- [[Stridebreaker]] si ≥ 2 tanks ennemis : vs tanks, 29 parties, 41% V, ×1.6 plus souvent
- [[Ionian Boots of Lucidity]] si ≥ 3 AD ennemis : vs physical damage, 12 parties, 50% V
- [[Mercury's Treads]] si ≥ 3 AP ennemis : vs magic damage, 16 parties, 56% V
- [[Ionian Boots of Lucidity]] si ≥ 2 tanks ennemis : vs tanks, 8 parties, 50% V
- [[Plated Steelcaps]] si ≥ 2 assassins ennemis : vs burst, 20 parties, 65% V

**Face à (même poste)** : [[Lee Sin]] 50% (12) · [[Jarvan IV]] 14% (7) · [[Zyra]] 43% (7) · [[Naafiri]] 83% (6) · [[Vi]] 50% (6) · [[Nidalee]] 60% (5) · [[Talon]] 60% (5) · [[Kha'Zix]] 25% (4) · [[Xin Zhao]] 50% (4) · [[Viego]] 33% (3)

## Conseils
**Avec :**
- Using Paranoia at a critical moment is well worth it even if you cannot use the dash.
- Duskbringer isn't only an offensive ability. It can be used to close distance out of combat or escape from certain death.
- Use Shroud of Darkness in tandem with Paranoia's dash. Your opponents may panic and waste a critical disable on your spell shield.

**Contre :**
- Stay close to your allies when Paranoia is cast - there is strength in numbers!
- Nocturne's Unspeakable Horror is broken with range, so try to save your movement abilities for when he casts it.
