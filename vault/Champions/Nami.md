---
type: champion
id: Nami
key: 267
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer]
resource: Mana
attack: 4
defense: 3
magic: 7
difficulty: 5
---
# Nami, the Tidecaller

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 565 apparitions : **87% de dégâts magiques**, soins 1022/min, contrôle 1.1 s/min, encaisse 887/min.
Tags : #AP · #Healer

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 560 | 88 |
| Régén PV | 5.5 | 0.55 |
| Mana | 365 | 43 |
| Régén ressource | 11.5 | 0.4 |
| Armure | 29 | 5.2 |
| RM | 30 | 1.3 |
| AD | 54 | 0 |
| Vitesse d'attaque | 0.644 | 2.61% |
| Portée | 550 | |
| Vitesse | 335 | |

## Passif · Surging Tides
When Nami's Abilities hit allied champions they gain Move Speed for a short duration.

- **Portée** : 0
- `TotalMSBonus` = 100 + 25% AP
- Valeurs : `FlatMS` 100 · `BuffDuration` 1.5 · `UltMult` 2

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Aqua Prison
Sends a bubble to a target area, dealing damage and stunning all enemies on impact.

**Infobulle** : Nami hurls a bubble, Stunning for {{ stunduration }} seconds and dealing {{ totaldamagett }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60
- **Portée** : 875
- `TotalDamageTT` = 90 / 145 / 200 / 255 / 310 + 50% AP
- Valeurs : `BaseDamage` 90 / 145 / 200 / 255 / 310 · `APRatio` 0.5 · `StunDuration` 1.5

### W · Ebb and Flow
Unleashes a stream of water that bounces back and forth between allied and enemy champions, healing allies and damaging enemies.

**Infobulle** : Nami unleashes a stream of water that bounces between allied and enemy champions. Each champion can only be hit once, and it hits up to {{ maxtargets }} targets.Restores {{ totalheal }} Health to allies and will bounce to a nearby enemy champion. Deals {{ totaldamage }} magic damage to enemies and will bounce to a nearby allied champion.
The damage and healing value is modified by {{ bouncescaling }} each bounce. {{ spellmodifierdescriptionappend }}

- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 725
- `TotalDamage` = 60 / 95 / 130 / 165 / 200 + 50% AP
- `TotalHeal` = 55 / 80 / 105 / 130 / 155 + 40% AP
- `BounceScaling` = -20 + 15% AP
- Valeurs : `BaseDamage` 60 / 95 / 130 / 165 / 200 · `BaseHeal` 55 / 80 / 105 / 130 / 155 · `DamageAPRatio` 0.5 · `HealAPRatio` 0.4 · `BounceRatio` -20 · `BounceRatioScaling` 0.15 · `MaxTargets` 3

### E · Tidecaller's Blessing
Empowers an allied champion for a short duration. The ally's basic attacks and spells deal bonus magic damage and slow the target.

**Infobulle** : Nami empowers an allied champion's next {{ hitcount }} Attacks and Abilities for {{ buffduration }} seconds, causing them to Slow their targets by {{ totalslow }} for {{ slowduration }}s and deal an additional {{ totaldamage }} magic damage. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 800
- `AoeMod` = 0.33→0.66 (niv. 1→18)
- `TotalDamage` = 20 / 35 / 50 / 65 / 80 + 20% AP
- `TotalSlow` = 15 / 20 / 25 / 30 / 35 + 5% AP
- Valeurs : `BaseDamage` 20 / 35 / 50 / 65 / 80 · `DamageRatio` 0.2 · `BaseSlow` 15 / 20 / 25 / 30 / 35 · `SlowRatio` 0.05 · `SlowDuration` 1 · `HitCount` 3 · `BuffDuration` 6

### R · Tidal Wave
Summons a massive Tidal Wave that knocks up, slows, and damages enemies. Allies hit gain double the effect of Surging Tides.

**Infobulle** : Nami summons a tidal wave, Knocking Up for 0.5 seconds, Slowing by {{ slowamount }}%, and dealing {{ totaldamage }} magic damage. The duration of the Slow increases based on distance the wave traveled, up to {{ maxslowduration }} seconds.

Allies hit by the wave gain double the effect of Surging Tides.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Coût** : 100
- **Portée** : 2550
- `TotalDamage` = 150 / 250 / 350 + 60% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `PassiveUpdateAreaLength` 200 · `KnockupDuration` 0.5 · `MinSlowDuration` 2 · `MaxSlowDuration` 4 · `DistToSlowRatio` 0.002 · `SlowAmount` 70

## Builds observés (haut niveau)
Source : 353 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 353 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Echoes of Helia]] | 174 | 49% | 52% |
| 1er objet : [[Staff of Flowing Water]] | 53 | 15% | 51% |
| 1er objet : [[Moonstone Renewer]] | 33 | 9% | 52% |
| Core : [[Echoes of Helia]] → [[Staff of Flowing Water]] → [[Moonstone Renewer]] | 7 | 2% | 86% |
| Core : [[Echoes of Helia]] → [[Ardent Censer]] → [[Moonstone Renewer]] | 6 | 2% | 67% |
| Core : [[Echoes of Helia]] → [[Mikael's Blessing]] → [[Staff of Flowing Water]] | 4 | 1% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 285 | 81% | 52% |
| Bottes : [[Boots of Swiftness]] | 20 | 6% | 50% |
| Bottes : [[Mercury's Treads]] | 7 | 2% | 57% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 223 | 63% | 51% |
| Départ : [[Health Potion]] + [[Health Potion]] | 74 | 21% | 51% |
| Sorts : Flash + Heal | 327 | 93% | 51% |
| Sorts : Exhaust + Flash | 20 | 6% | 40% |
| Compétences : W>E>Q (WEQWWRWEWEREE) | 295 | 84% | 53% |
| Compétences : E>W>Q (WEQWWREEEERW) | 32 | 9% | 44% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Revitalize]] · Adaptive Force, Adaptive Force, Health Scaling | 76 | 22% | 55% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Magical Footwear]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health | 19 | 5% | 47% |

**Objets les plus achetés** : [[Echoes of Helia]] 61% (53% V) · [[Staff of Flowing Water]] 30% (56% V) · [[Moonstone Renewer]] 29% (56% V) · [[Mikael's Blessing]] 25% (53% V) · [[Ardent Censer]] 17% (61% V) · [[Shurelya's Battlesong]] 12% (61% V) · [[Redemption]] 11% (60% V) · [[Knight's Vow]] 9% (64% V) · [[Dawncore]] 8% (63% V) · [[Imperial Mandate]] 5% (47% V) · [[Locket of the Iron Solari]] 3% (64% V) · [[Luden's Echo]] 2% (43% V)

**Face à (même poste)** : [[Lulu]] 48% (31) · [[Nautilus]] 36% (22) · [[Rell]] 41% (22) · [[Karma]] 52% (21) · [[Blitzcrank]] 39% (18) · [[Alistar]] 56% (16) · [[Thresh]] 50% (14) · [[Bard]] 46% (13) · [[Leona]] 54% (13) · [[Seraphine]] 69% (13)

## Conseils
**Avec :**
- Aqua Prison has a long cooldown, make sure to use it at the right moment.
- Using Ebb and Flow during an engagement with enemy champions will help sway the battle in your favor.
- Nami's ultimate can come in very handy for initiating on enemies who are far away.

**Contre :**
- Aqua Prison is a very powerful ability with a long cooldown, take advantage of the situation if Nami misses this ability.
- Tidal Wave has a very long range but travels slowly, be aware of when it is coming your way as you can move out of its path.
- Try to avoid fighting an opponent affected by Tidecaller's Blessing, it lasts a short duration so waiting it out can help you greatly.
