---
type: champion
id: Sivir
key: 15
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 9
defense: 3
magic: 1
difficulty: 4
---
# Sivir, the Battle Mistress

Classes : [[Marksman]]

## Profil mesuré en partie
Mesuré sur 245 apparitions : **1% de dégâts magiques**, soins 187/min, contrôle 0.1 s/min, encaisse 1083/min.
Tags : #AD

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 104 |
| Régén PV | 3.25 | 0.55 |
| Mana | 340 | 45 |
| Régén ressource | 6 | 0.8 |
| Armure | 30 | 4 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.625 | 1.6% |
| Portée | 500 | |
| Vitesse | 335 | |

## Passif · Fleet of Foot
Sivir gains a short burst of Move Speed when she attacks an enemy champion.

- **Portée** : 0
- `FlatMS` = ByCharLevelBreakpoints
- Valeurs : `HasteDuration` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Boomerang Blade
Sivir hurls her crossblade like a boomerang, dealing damage each way.

**Infobulle** : Sivir hurls her crossblade like a boomerang, dealing {{ totaldamage }} to all enemies it cuts through. Hitting non-champions reduces the damage to subsequent targets, down to a minimum of {{ falloffminimum*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 55 / 60 / 65 / 70 / 75
- **Portée** : 1200
- `TotalDamage` = 60 / 85 / 110 / 135 / 160 + 70% bonus AD + 60% AP
- `PreCritDamage` = 60 / 85 / 110 / 135 / 160 + 70% bonus AD + 60% AP
- `CritScaling` = 40% Crit Dmg
- Valeurs : `BaseDamage` 60 / 85 / 110 / 135 / 160 · `ADRatio` 0.7 · `FallOffRatio` 0.15 · `FallOffMinimum` 0.4 · `QAttackSpeedCastReductionPercent` 0.5 · `QBaseCastTime` 0.25 · `QAttackSpeedCastReductionMax` 0.6 · `CritRatio` 0.4 · `APRatio` 0.6

### W · Ricochet
Sivir's next few basic attacks gain additional attack speed and bounce to nearby targets, dealing reduced damage while bouncing.

**Infobulle** : For the next {{ buffduration }} seconds, Sivir gains {{ ricochetattackspeed*100 }}% Attack Speed and her auto attacks are empowered to bounce to additional surrounding enemies dealing {{ bouncedamage }} physical damage each bounce for up to {{ maxbounces }} bounces.

These bounces critically strike if the attack generating them does.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 60
- **Portée** : 20
- `BounceDamage` = 40% / 42.5% / 45% / 47.5% / 50% AD
- `FirstTargetDamage` = 100% AD
- `TotalMaxDamage` = SumOfSubParts
- Valeurs : `BounceADRatio` 0.4 / 0.425 / 0.45 / 0.475 / 0.5 · `BounceAttacks` 3 · `BuffDuration` 4 · `MaxBounces` 8 · `RicochetAttackSpeed` 0.2 / 0.25 / 0.3 / 0.35 / 0.4 · `MinionDamageMod` 0.65

### E · Spell Shield
Creates a magical barrier that blocks a single enemy ability cast on Sivir. She receives health and a burst of movement speed if a spell is blocked.

**Infobulle** : Sivir creates a magical barrier for {{ spellshieldduration }} seconds that blocks the next incoming enemy Ability. If an ability is blocked, Sivir restores {{ totalheal }} health and triggers Fleet of Foot.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 24 / 22.5 / 21 / 19.5 / 18 s
- **Portée** : 20
- `TotalHeal` = 60% / 65% / 70% / 75% / 80% AD + 50% AP
- Valeurs : `HealRatio` 0.6 / 0.65 / 0.7 / 0.75 / 0.8 · `SpellShieldDuration` 1.5 · `HealAPRatio` 0.5

### R · On The Hunt
Sivir leads her allies in battle, granting them a surge of Move Speed for a period of time. In addition, Sivir's attacks reduce her spell cooldowns.

**Infobulle** : Sivir rallies her nearby allies, granting them {{ maxms*100 }}% Move Speed for {{ ultduration }} seconds.

Sivir's attacks against champions while On The Hunt reduce the cooldown of her basic abilities by {{ attackcooldownrefund }} seconds.

Takedowns on recently damaged enemies refreshes the duration of the hunt.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- **Coût** : 100
- **Portée** : 1000
- Valeurs : `HuntAttackSpeed` 0.05 / 0.06 / 0.07 · `MaxMS` 0.2 / 0.25 / 0.3 · `MinMS` 0.3 / 0.35 / 0.4 · `MaxMSDuration` 2 / 3 / 4 · `UltDuration` 8 / 10 / 12 · `AuraRange` 1000 · `BuffExtension` 8 / 10 / 12 · `DamagedMarkerDuration` 3 · `AttackCooldownRefund` 0.5

## Builds observés (haut niveau)
Source : 154 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 154 parties · 49% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Yun Tal Wildarrows]] | 116 | 75% | 45% |
| 1er objet : [[Essence Reaver]] | 33 | 21% | 61% |
| 1er objet : [[Stormrazor]] | 2 | 1% | 50% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 41 | 27% | 58% |
| Core : [[Essence Reaver]] → [[Infinity Edge]] → [[Navori Flickerblade]] | 15 | 10% | 73% |
| Core : [[Yun Tal Wildarrows]] → [[Infinity Edge]] → [[Lord Dominik's Regards]] | 14 | 9% | 43% |
| Bottes : [[Berserker's Greaves]] | 93 | 60% | 52% |
| Bottes : [[Gluttonous Greaves]] | 41 | 27% | 51% |
| Bottes : [[Plated Steelcaps]] | 7 | 4% | 43% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 80 | 52% | 45% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] | 51 | 33% | 57% |
| Sorts : Flash + Barrier | 82 | 53% | 54% |
| Sorts : Exhaust + Flash | 42 | 27% | 43% |
| Compétences : Q>W>E (WQEQQRQWQWRWWEE) | 147 | 96% | 49% |
| Compétences : W>Q>E (WQEQQRWWWWQRQEEE) | 5 | 3% | 40% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cash Back]] · [[Triple Tonic]] · Attack Speed, Adaptive Force, Health | 52 | 34% | 42% |
| Runes : [[Lethal Tempo]] · [[Presence of Mind]] · [[Legend Bloodline]] · [[Cut Down]] / [[Cosmic Insight]] · [[Cash Back]] · Attack Speed, Adaptive Force, Health | 21 | 14% | 43% |

**Objets les plus achetés** : [[Yun Tal Wildarrows]] 75% (45% V) · [[Navori Flickerblade]] 70% (54% V) · [[Infinity Edge]] 66% (53% V) · [[Lord Dominik's Regards]] 25% (54% V) · [[Essence Reaver]] 22% (59% V) · [[Mortal Reminder]] 19% (59% V) · [[Guardian Angel]] 6% (60% V) · [[Bloodthirster]] 4% (50% V) · [[Maw of Malmortius]] 3% (75% V) · [[Hexoptics C44]] 3% (25% V) · [[Immortal Shieldbow]] 2% (33% V) · [[Stormrazor]] 2% (33% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mortal Reminder]] si ≥ 2 healers ennemis : Anti-heal, 14 parties, 57% V, ×1.9 plus souvent
- [[Essence Reaver]] si ≥ 3 AD ennemis : vs physical damage, 20 parties, 55% V, ×1.8 plus souvent, **acheté en 1er**
- [[Mortal Reminder]] si ≥ 3 AP ennemis : vs magic damage, 17 parties, 59% V, ×1.6 plus souvent
- [[Essence Reaver]] si ≥ 2 tanks ennemis : vs tanks, 19 parties, 74% V, ×1.6 plus souvent, **acheté en 1er**
- [[Essence Reaver]] si ≥ 2 healers ennemis : Anti-heal, 15 parties, 47% V, ×1.6 plus souvent, **acheté en 1er**

**Face à (même poste)** : [[Ezreal]] 60% (25) · [[Kai'Sa]] 58% (19) · [[Corki]] 56% (9) · [[Hwei]] 0% (7) · [[Karthus]] 43% (7) · [[Yunara]] 0% (7) · [[Jhin]] 43% (7) · [[Lucian]] 50% (6) · [[Miss Fortune]] 20% (5) · [[Zeri]] 20% (5)

## Conseils
**Avec :**
- Sivir's Boomerang Blade returns to her after reaching the max range, so you can shift position to hit enemies who would otherwise have evaded it.
- Ricochet resets Sivir's basic attack timer on activation, so activating this immediately after landing a normal basic attack will maximize damage output.
- Try saving Spell Shield for enemy abilities that can disable you such as stuns and roots.

**Contre :**
- Boomerang Blade costs a lot of mana to cast, so dodging it sets Sivir back. If it hits you on the way out, avoid its path on the way back.
- Sivir is a powerful pushing champion, so leaving her unattended in a lane for too long will often result in your turrets being destroyed.
- When laning against Sivir, it is possible to throw off the timing of her Spell Shield by faking an advance, then backing off.
