---
type: champion
id: Gnar
key: 150
patch: "16.23.1"
classes: [Fighter, Tank]
profile: [AD, Tank]
resource: Rage
attack: 6
defense: 5
magic: 5
difficulty: 8
---
# Gnar, the Missing Link

Classes : [[Classe Fighter]] · [[Classe Tank]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1920 apparitions : **17% de dégâts magiques**, soins 189/min, contrôle 1.2 s/min, encaisse 1993/min.
Profils : [[Profil AD]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 540 | 79 |
| Régén PV | 4.5 | 1.25 |
| Rage | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 32 | 3.7 |
| RM | 30 | 1.3 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.625 | 6% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · Rage Gene
While in combat Gnar generates Rage. At maximum Rage his next ability will transform him into Mega Gnar, granting increased survivability and access to new spells.

- **Portée** : 0
- `TotalAttackRange` = 0→100 (niv. 1→18)
- `TotalMS` = ByCharLevelBreakpoints
- `TotalAS` = 0.055→0.99 (niv. 1→18)
- `TotalMegaGnarHealth` = {ee18a47b}
- `TotalMegaGnarArmor` = 3.5→54.5 (niv. 1→18)
- `TotalMegaGnarMR` = 3.5→63 (niv. 1→18)
- `TotalMegaGnarAD` = 6→48.5 (niv. 1→18)
- Valeurs : `MegaHealthStartingValue` 100 · `MegaHealthEndingValue` 831 · `TiredDuration` 15

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Boomerang Throw / Boulder Toss
Gnar throws a boomerang that damages and slows enemies it hits before returning to him. If he catches the boomerang its cooldown is reduced.

Mega Gnar instead throws a boulder that stops on the first unit hit, damaging and slowing everything nearby. It can then be picked up to reduce the cooldown.

**Infobulle** : Mini Gnar: Gnar throws a boomerang that deals {{ spell.gnarq:minitotaldamage }} physical damage and Slows by {{ spell.gnarq:slowamount*100 }}% for {{ spell.gnarq:slowduration }} seconds. The boomerang returns after hitting an enemy, dealing reduced damage to subsequent targets. Each enemy can only be hit once. Catching the boomerang reduces its Cooldown by {{ spell.gnarq:minicdrefund*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 14.5 / 13 / 11.5 / 10 s
- **Portée** : 1100
- `MiniTotalDamage` = 5 / 45 / 85 / 125 / 165 + 135% AD
- `MegaTotalDamage` = 45 / 90 / 135 / 180 / 225 + 150% AD
- Valeurs : `MiniBaseDamage` 5 / 45 / 85 / 125 / 165 · `SlowAmount` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `MiniSubsequentMult` 0.5 · `MiniCDRefund` 0.4 · `SlowDuration` 2 · `MiniReturnRange` 3000 · `MegaBaseDamage` 45 / 90 / 135 / 180 / 225 · `MegaPickupAndLolipopRadius` 200 · `MegaBoulderLifetime` 6 · `MegaCDRefund` 0.7 · `MegaAoERadius` 280 · `MegaSlowAmount` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `MegaSlowDuration` 2

### W · Hyper / Wallop
Gnar's attacks and spells hype him up, dealing bonus damage and granting him Move Speed.

Mega Gnar is too enraged to be hyper and instead can rear up on his hind legs and smash down on the area in front of him, stunning enemies in an area.

**Infobulle** : Mini Gnar Passive: Every third Attack or Ability on the same enemy deals an additional {{ spell.gnarw:minitotaldamage }} plus {{ spell.gnarw:minipercenthpdamage*100 }}% max Health magic damage and grants {{ spell.gnarr:rhypermovementspeedpercent }}% Move Speed decaying over {{ spell.gnarw:minihasteduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Portée** : 0
- `MiniTotalDamage` = 0 / 10 / 20 / 30 / 40 + 100% AP
- `MegaTotalDamage` = 45 / 75 / 105 / 135 / 165 + 100% AD
- Valeurs : `MiniBaseDamage` 0 / 10 / 20 / 30 / 40 · `MiniPercentHPDamage` 0.06 / 0.08 / 0.1 / 0.12 / 0.14 · `MiniHasteDuration` 3 · `MiniMarkDuration` 3.5 · `MiniMonsterCap` 300 · `MegaBaseDamage` 45 / 75 / 105 / 135 / 165 · `MegaStunDuration` 1.25 · `MegaLength` 550 · `MegaWidth` 200 · `MiniMaxStacks` 2

### E · Hop / Crunch
Gnar leaps to a location and bounces off the head of any unit he lands on, traveling further.

Mega Gnar is too large to bounce and instead lands with earth-shattering force, dealing damage in an area around him.

**Infobulle** : Mini Gnar: Gnar leaps, gaining {{ spell.gnare:minibas*100 }}% Attack Speed for {{ spell.gnare:miniasduration }} seconds. If Gnar lands on a unit he will bounce off it, traveling further. Bouncing off an enemy deals {{ spell.gnare:minitotaldamage }} physical damage and briefly Slows by {{ spell.gnare:movespeedmod*-100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 22 / 19.5 / 17 / 14.5 / 12 s
- **Portée** : 475
- `MiniTotalDamage` = 50 / 85 / 120 / 155 / 190 + 6% Current HP
- `MegaTotalDamage` = 80 / 115 / 150 / 185 / 220 + 6% Current HP
- Valeurs : `MinibAS` 0.4 / 0.45 / 0.5 / 0.55 / 0.6 · `MiniASDuration` 6 · `MiniDamage` 50 / 85 / 120 / 155 / 190 · `MiniRange` 475 · `MiniBounceRange` 525 · `MoveSpeedMod` -0.8 · `SlowDuration` 0.5 · `MegaDamage` 80 / 115 / 150 / 185 / 220 · `MegaRange` 675 · `MegaSlowAoE` 200 · `MegaDamageAoE` 375 · `TravelTime` 0.6 · `MiniTotalDamageHPRatio` 0.06 · `MegaTotalDamageHPRatio` 0.06

### R · GNAR!
Mega Gnar throws everything around him in a chosen direction, dealing damage and slowing them.  Any enemy that hits a wall is stunned and takes bonus damage.

**Infobulle** : Mini Gnar Passive: Increase Hyper's Move Speed.

Mega Gnar: Gnar tosses nearby enemies, dealing {{ damage }} physical damage, Knocking Back, and Slowing them by {{ rslowpercent }}% for {{ rccduration }} seconds. Enemies that hit a wall instead take {{ walldamage }} physical damage and are Stunned.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 90 / 60 / 30 s
- **Portée** : 590
- `Damage` = 200 / 300 / 400 + 100% AP + 50% bonus AD
- Valeurs : `RBaseDamage` 200 / 300 / 400 · `RHyperMovementSpeedPercent` 40 / 60 / 80 · `RCCDuration` 1.25 / 1.5 / 1.75 · `RAoESize` 475 · `RKnockbackDistance` 500 · `RSlowPercent` 45 · `RWallHitDamageMultiplier` 150

## Builds observés (haut niveau)
Source : 1282 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Gnar Top]] : 1271 parties · 51% de victoires · 1er objet [[Trinity Force]]
- [[Gnar Mid]] : 11 parties · 55% de victoires · 1er objet [[Trinity Force]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Managing your Rage is very important. Try to time out your transformations so you can get maximum benefit from both forms.
- Position yourself next to walls to bait your enemies into getting stunned by your ultimate.
- Know your strengths! Mini Gnar is fast, squishy, and has high sustained damage. Mega Gnar is slow, tough, and has high burst.

**Contre :**
- Gnar can't gain Rage for 15 seconds after he turns from big to little. Use this chance to engage on his team.
- Gnar's animations and resource bar change as he gets closer to transforming.  
- Gnar's ultimate stuns if he hits you into a wall. Be careful when fighting him near one.
