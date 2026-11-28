---
type: champion
id: JarvanIV
key: 59
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Mana
attack: 6
defense: 8
magic: 3
difficulty: 5
---
# Jarvan IV, the Exemplar of Demacia

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4446 apparitions : **8% de dégâts magiques**, soins 285/min, contrôle 0.8 s/min, encaisse 2090/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 640 | 104 |
| Régén PV | 8 | 0.7 |
| Mana | 300 | 55 |
| Régén ressource | 6.5 | 0.45 |
| Armure | 36 | 4.6 |
| RM | 32 | 2.05 |
| AD | 64 | 0 |
| Vitesse d'attaque | 0.658 | 2.5% |
| Portée | 175 | |
| Vitesse | 340 | |

## Passif · Martial Cadence
Jarvan's first basic attack on an enemy deals bonus physical damage based on their current Health. This effect cannot occur again on the same enemy for a few seconds.

- **Portée** : 0
- `TooltipCooldown` = ByCharLevelBreakpoints
- Valeurs : `MaximumCadenceDamage` 400 · `MinimumCadenceDamage` 20 · `TooltipCurrentHealthDamage` 0.08

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Dragon Strike
Jarvan IV extends his lance, dealing physical damage and lowering the Armor of enemies in its path. Additionally, this will pull Jarvan to his Demacian Standard, knocking up enemies in his path.

**Infobulle** : Jarvan extends his lance, dealing {{ totaldamage }} physical damage and removing {{ basearshred*100 }}% Armor for {{ e3 }} seconds.

If the lance connects with Demacian Standard, Jarvan will pull himself to it, Knocking Up those in his path for 0.75 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9 / 8 / 7 / 6 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 770
- `TotalDamage` = 90 / 130 / 170 / 210 / 250 + 145% bonus AD
- Valeurs : `BaseDamage` 90 / 130 / 170 / 210 / 250 · `BaseARShred` 0.1 / 0.14 / 0.18 / 0.22 / 0.26

### W · Golden Aegis
Jarvan IV calls upon the ancient kings of Demacia to shield him from harm and slow surrounding enemies.

**Infobulle** : Jarvan summons an aegis, Slowing nearby enemies by {{ baseslowamount*100 }}% for {{ e5 }} seconds and granting him a {{ totalshield }} Shield, increased by {{ bonusshield }} for each enemy champion hit.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 30
- **Portée** : 625
- `TotalShield` = EffectValue + 70% bonus AD
- `BonusShield` = 1.3% Current HP
- Valeurs : `BaseSlowAmount` 0.15 / 0.2 / 0.25 / 0.3 / 0.35

### E · Demacian Standard
Jarvan IV carries the pride of Demacia, passively granting him bonus Attack Speed. Activating Demacian Standard allows Jarvan IV to place a Demacian flag that deals magic damage on impact and grants Attack Speed to nearby allied champions.

**Infobulle** : Passive: Jarvan gains {{ permanentattackspeed*100 }}% Attack Speed.

Active: Jarvan throws a standard into the ground, dealing {{ totaldamage }} magic damage and granting allies near the standard {{ baseauraas*100 }}% Attack Speed for {{ e4 }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 55
- **Portée** : 860
- `TotalDamage` = EffectValue + 80% AP
- Valeurs : `EDashSpeed` 1400 · `EBehindJarvanCheck` 400 · `EKnockUpAoE` 180 · `PermanentAttackSpeed` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `APRatio` 0.8 · `BaseAuraAS` 0.2 / 0.225 / 0.25 / 0.275 / 0.3

### R · Cataclysm
Jarvan IV heroically leaps into battle at a target with such force that he terraforms the surrounding area to create an arena around them. Nearby enemies are damaged at the moment of impact.

**Infobulle** : Jarvan heroically leaps to an enemy Champion, dealing {{ damagecalc }} physical damage to them and surrounding enemies and creating an arena of impassable terrain around them for {{ wallduration }} seconds.

Jarvan can Recast to collapse the terrain.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 105 / 90 s
- **Coût** : 100
- **Portée** : 650
- `DamageCalc` = 200 / 325 / 450 + 180% bonus AD
- Valeurs : `BaseDamage` 200 / 325 / 450 · `WallDuration` 3.5

## Builds observés (haut niveau)
Source : 2255 parties Maître+ (patchs 16.22, 16.23), patch de référence 16.23.

- [[Jarvan IV Jungle]] : 2049 parties · 50% de victoires · 1er objet [[Profane Hydra]]
- [[Jarvan IV Support]] : 154 parties · 47% de victoires · 1er objet [[Umbral Glaive]]
- [[Jarvan IV Mid]] : 28 parties · 50% de victoires · 1er objet [[Profane Hydra]] ⚠️ petit échantillon
- [[Jarvan IV Top]] : 24 parties · 54% de victoires · 1er objet [[Profane Hydra]] ⚠️ petit échantillon

## Conseils
**Avec :**
- You can use the Dragon Strike / Demacian Standard combo to get out of your own Cataclysm arenas.
- Split your basic attacks on different champions at the beginning of fights to maximize damage.
- Use Demacian Standard as a scouting tool when worried about incoming enemies.

**Contre :**
- Keep out of the path between Jarvan IV and his Demacian Standard to avoid being knocked up in the air.
- Cataclysm's terrain is a frightening force to fight against, but movement abilities can go through it.
