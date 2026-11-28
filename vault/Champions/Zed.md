---
type: champion
id: Zed
key: 238
patch: "16.23.1"
classes: [Assassin]
profile: [AD, Assassin]
resource: Energy
attack: 9
defense: 2
magic: 1
difficulty: 7
---
# Zed, the Master of Shadows

Classes : [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 6128 apparitions : **4% de dégâts magiques**, soins 182/min, contrôle 0.3 s/min, encaisse 1371/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 654 | 99 |
| Régén PV | 7 | 0.65 |
| Energy | 200 | 0 |
| Régén ressource | 50 | 0 |
| Armure | 32 | 4.7 |
| RM | 29 | 2.05 |
| AD | 63 | 0 |
| Vitesse d'attaque | 0.651 | 3.3% |
| Portée | 125 | |
| Vitesse | 345 | |

## Passif · Contempt for the Weak
Zed's basic attacks against low health targets deals bonus Magic Damage. This effect can only occur once every few seconds against the same enemy champion.

- **Portée** : 0
- `{6a1a62e9}` = ByCharLevelBreakpoints
- `{ad3d785f}` = {f3cbe7b2} + 0.02
- `TotalDamage` = StatBySubPart
- Valeurs : `CurrentHealthThreshold` 0.5 · `PerUnitCD` 10 · `MonsterDamageCap` 175 · `MonsterDamageMod` 0.75 · `ShenZedQuestKillCount` 2 · `ShenZedQuestBonus` 0.02

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Razor Shuriken
Zed and his shadows throw their shurikens.

Each shuriken deals damage to every enemy hit.

**Infobulle** : Zed and his Shadows throw their shurikens, each dealing {{ totaldamage }} physical damage to the first enemy they pass through, and {{ passthroughdamage }} physical damage to each additional enemy.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 s
- **Coût** : 75 / 70 / 65 / 60 / 55
- **Portée** : 900
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 100% bonus AD
- Valeurs : `BaseDamage` 80 / 120 / 160 / 200 / 240 · `BonusADRatio` 1

### W · Living Shadow
Passive: Zed gains energy whenever he and his shadows strike an enemy with the same ability. Energy can only be gained once per cast ability.

Active: Zed's shadow dashes forward, remaining in place for a few seconds. Reactivating Living Shadow will cause Zed to switch positions with this shadow.

**Infobulle** : Passive: Zed gains {{ energyrestoredoublehit }} Energy whenever he and his Shadows strike an enemy with the same Ability.

Active: Zed's Shadow dashes forward, remaining in place for {{ shadowdurationtooltip }} seconds. Recasting this Ability will cause Zed to switch positions with this Shadow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 40 / 35 / 30 / 25 / 20
- **Portée** : 650
- Valeurs : `RecastRange` 2000 · `MimickRange` 25000 · `SwapTimeLimit` 5.25 · `EnergyRestoreDoubleHit` 30 / 35 / 40 / 45 / 50 · `ShadowDuration` 5.25 · `ShadowDurationTooltip` 5

### E · Shadow Slash
Zed and his Shadows slash, dealing damage to nearby enemies. Enemies hit by a Shadow's slash are slowed.

**Infobulle** : Zed and his Shadows slash, dealing {{ totaldamage }} physical damage to nearby enemies.

Each enemy champion hit by Zed's slash reduces Living Shadow's Cooldown by {{ shadowhitcdr }} seconds.

Enemies hit by a Shadow's slash are Slowed by {{ movespeedmod*-100 }}% for {{ slowduration }} seconds. Enemies hit by multiple slashes take no additional damage but are Slowed by {{ movespeedmodbonus*-100 }}% instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 5 / 4.5 / 4 / 3.5 / 3 s
- **Coût** : 40
- **Portée** : 290
- `TotalDamage` = 70 / 92.5 / 115 / 138 / 160 + 70% bonus AD
- Valeurs : `BaseDamage` 70 / 92.5 / 115 / 138 / 160 · `ADRatio` 0.7 · `MoveSpeedMod` -0.2 / -0.25 / -0.3 / -0.35 / -0.4 · `MoveSpeedModBonus` -0.3 / -0.375 / -0.45 / -0.525 / -0.6 · `SlowDuration` 1.5 · `ShadowHitCDR` 3 · `ZedRadius` 315 · `ShadowRadius` 290

### R · Death Mark
Zed becomes untargetable and dashes to an enemy champion, marking them. After 3 seconds the mark triggers, repeating a portion of all the damage Zed dealt to the target while they were marked.

**Infobulle** : Zed becomes Untargetable and dashes to an enemy champion, marking them. After {{ rdeathmarkduration }} seconds, the mark triggers, dealing {{ rcalculateddamage }} physical damage and repeating {{ rdamageamp*100 }}% of all damage dealt to the target by Zed while the mark was active.

The dash leaves a Shadow behind for {{ rshadowdurationdisplayed }} seconds. Zed can Recast this Ability to switch positions with this Shadow.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 110 / 100 s
- **Portée** : 625
- `{43a019eb}` = 7.5 + 0.5
- `RCalculatedDamage` = 100% AD
- Valeurs : `RDamageAmp` 0.25 / 0.4 / 0.55 · `RReactivateCD` 0.5 · `RShadowDurationDisplayed` 7.5 · `RDeathMarkDuration` 3 · `RCanSwapBuffDuration` 7.5 · `RGhostedDuration` 4 · `RVisionDuration` 0.5

## Builds observés (haut niveau)
Source : 4053 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Zed Mid]] : 2846 parties · 49% de victoires · 1er objet [[Voltaic Cyclosword]]
- [[Zed Jungle]] : 847 parties · 44% de victoires · 1er objet [[Voltaic Cyclosword]]
- [[Zed Top]] : 252 parties · 52% de victoires · 1er objet [[Voltaic Cyclosword]]
- [[Zed Support]] : 54 parties · 39% de victoires · 1er objet [[Voltaic Cyclosword]]
- [[Zed ADC]] : 54 parties · 61% de victoires · 1er objet [[Voltaic Cyclosword]]

## Conseils
**Avec :**
- Saving energy and spell cooldowns until you use your ultimate will maximize Death Mark's damage.
- Quickly double tapping Living Shadow will teleport Zed to his shadow immediately for rapid escapes.
- Placing a Living Shadow before using Death Mark can give Zed a safe escape from combat.

**Contre :**
- Zed receives bonus effect from Attack Damage items he purchases, so Armor is super effective against him.
- After Zed uses his Living Shadow, he is at his most vulnerable as his damage, slow, and mobility are both dependent upon it.
- Zed's Shadow Slash can only slow you if his shadow hits you with it. 
