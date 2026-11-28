---
type: champion
id: Leblanc
key: 7
patch: "16.23.1"
classes: [Assassin, Mage]
profile: [AP, Assassin]
resource: Mana
attack: 1
defense: 4
magic: 10
difficulty: 9
---
# LeBlanc, the Deceiver

Classes : [[Classe Assassin]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3163 apparitions : **94% de dégâts magiques**, soins 134/min, contrôle 0.6 s/min, encaisse 1162/min.
Profils : [[Profil AP]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 598 | 108 |
| Régén PV | 7.5 | 0.55 |
| Mana | 400 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 22 | 4.2 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.658 | 1.5% |
| Portée | 525 | |
| Vitesse | 340 | |

## Passif · Mirror Image
When LeBlanc drops below 40% Health, she becomes invisible for 1 second and creates a Mirror Image that deals no damage and lasts for up to 8 seconds.

- **Cooldown** : 60 s
- **Portée** : 0
- Valeurs : `TooltipCooldown` 60 · `Cooldown` 60

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Sigil of Malice
LeBlanc projects a sigil, dealing damage and marking the target for 3.5 seconds. Damaging the marked target with an ability detonates the sigil, dealing additional damage. If either part kills the target, Leblanc refunds the Mana cost and part of this spell's remaining Cooldown.

**Infobulle** : LeBlanc projects a sigil to an enemy, dealing {{ damage }} magic damage and marking them for {{ markduration }} seconds.

Damaging the marked enemy with an Ability detonates the sigil, dealing {{ markdamage }} magic damage.

If either part kills the target, Leblanc refunds {{ manarefund*100 }}% of the Mana cost and {{ cooldownrefund*100 }}% of this spell's remaining Cooldown.

The initial sigil deals an additional {{ bonusminiondamage }} damage to minions. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 50
- **Portée** : 700
- `Damage` = 65 / 90 / 115 / 140 / 165 + 35% AP
- `MarkDamage` = 65 / 90 / 115 / 140 / 165 + 35% AP
- `BonusMinionDamage` = ByCharLevelBreakpoints
- Valeurs : `BaseDamage` 65 / 90 / 115 / 140 / 165 · `BaseMarkDamage` 65 / 90 / 115 / 140 / 165 · `MarkDuration` 3.5 · `CooldownRefund` 0.3 · `ManaRefund` 1 · `APRatio` 0.35

### W · Distortion
LeBlanc dashes to a location, dealing damage to enemies near her destination. For the next 4 seconds, activate Distortion again to return LeBlanc to her starting location.

**Infobulle** : LeBlanc dashes then deals {{ totaldamage }} magic damage to nearby enemies. For {{ snapbacktimeallowed }} seconds after dashing, LeBlanc can Recast.

Recast: LeBlanc returns to her starting location.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 / 13.8 / 12.5 / 11.2 / 10 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 600
- `TotalDamage` = 75 / 115 / 155 / 195 / 235 + 90% AP
- Valeurs : `WAPRatio` 0.9 · `BaseDamage` 75 / 115 / 155 / 195 / 235 · `SnapbackTimeAllowed` 4 · `SnapbackDelay` 0.2 · `SnapbackQueueWindow` 0.2 · `SpellMaxRange` 600

### E · Ethereal Chains
LeBlanc launches a chain that shackles the first enemy hit. If the target remains shackled for 1.5 seconds, LeBlanc roots them and deals additional damage.

**Infobulle** : LeBlanc launches a chain that shackles the first enemy hit, dealing {{ initialdamage }} magic damage and granting True Sight.

If they remain shackled for {{ tetherduration }} seconds, LeBlanc Roots them for {{ rootduration }} seconds and deals an additional {{ delayeddamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 / 13.2 / 12.5 / 11.8 / 11 s
- **Coût** : 50
- **Portée** : 925
- `InitialDamage` = 50 / 70 / 90 / 110 / 130 + 40% AP
- `DelayedDamage` = 80 / 120 / 160 / 200 / 240 + 85% AP
- Valeurs : `BaseInitialDamage` 50 / 70 / 90 / 110 / 130 · `BaseDelayedDamage` 80 / 120 / 160 / 200 / 240 · `InitialAPRatio` 0.4 · `DelayedAPRatio` 0.85 · `TetherDuration` 1.5 · `RootDuration` 1.5 · `TetherDistance` 865

### R · Mimic
LeBlanc casts a mimicked version of one of her basic spells.

**Infobulle** : LeBlanc mimics her most recent Ability, using it again. The mimicked Ability deals increased damage.

Mimicked Sigil of Malice deals {{ rq1damage }} magic damage when applied, and {{ rq2damage }} magic damage when consumed.
Mimicked Distortion deals {{ rwdamage }} magic damage.
Mimicked Ethereal Chains deals {{ re1damage }} magic damage when shackled and {{ re2damage }} magic damage when Rooting.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 45 / 35 / 25 s
- `RQ1Damage` = 70 / 150 / 230 + 40% AP
- `RQ2Damage` = 140 / 300 / 460 + 80% AP
- `RWDamage` = 150 / 315 / 480 + 90% AP
- `RE1Damage` = 70 / 150 / 230 + 40% AP
- `RE2Damage` = 140 / 300 / 460 + 85% AP
- Valeurs : `RQ1Base` 70 / 150 / 230 · `RQ2Base` 140 / 300 / 460 · `RWBase` 150 / 315 / 480 · `RE1Base` 70 / 150 / 230 · `RE2Base` 140 / 300 / 460 · `RQMarkDuration` 3.5 · `RQ1RE1BaseAPRatio` 0.4

## Builds observés (haut niveau)
Source : 2119 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[LeBlanc Mid]] : 1813 parties · 51% de victoires · 1er objet [[Luden's Echo]]
- [[LeBlanc Support]] : 250 parties · 46% de victoires · 1er objet [[Luden's Echo]]
- [[LeBlanc Top]] : 43 parties · 60% de victoires · 1er objet [[Luden's Echo]]
- [[LeBlanc ADC]] : 13 parties · 46% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Distortion allows you to be aggressive with your other spells while being able to return to safety.
- Using Distortion can help your positioning to land Ethereal Chains.
- You can chain Sigil of Malice and Ethereal Chains to prevent characters with blink from escaping for up to 4 seconds.

**Contre :**
- LeBlanc's ultimate can create fake LeBlancs during her spellcast or, rarely, at a distant position. 
- The fake LeBlanc created at a distance will always run at the nearest Champion, cast a harmless spell, then immediately disappear.
- Attacking LeBlanc first avoids most of her tricks, especially if she's recently used her dash, Distortion.
- Stunning or silencing LeBlanc will prevent her from activating the return part of Distortion.
