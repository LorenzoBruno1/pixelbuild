---
type: champion
id: Varus
key: 110
patch: "16.23.1"
classes: [Marksman, Mage]
profile: []
resource: Mana
attack: 7
defense: 3
magic: 4
difficulty: 2
---
# Varus, the Arrow of Retribution

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2115 apparitions : **41% de dégâts magiques**, soins 144/min, contrôle 0.9 s/min, encaisse 1200/min.
Profils : -

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 600 | 105 |
| Régén PV | 3.5 | 0.55 |
| Mana | 320 | 40 |
| Régén ressource | 8 | 0.8 |
| Armure | 24 | 4 |
| RM | 33 | 1.1 |
| AD | 59 | 0 |
| Vitesse d'attaque | 0.658 | 3.5% |
| Portée | 575 | |
| Vitesse | 330 | |

## Passif · Living Vengeance
On kill or assist, Varus temporarily gains Attack Damage and Ability Power. This bonus is larger if the enemy is a champion.

- **Portée** : 650
- `MinionAS` = ByCharLevelBreakpoints
- `ChampionAS` = 0.3
- `ASDuration` = ByCharLevelBreakpoints
- `MinionAD` = 1400% bonus stat4
- `MinionAP` = 1400% bonus stat4
- `ChampionAD` = 4200% bonus stat4
- `ChampionAP` = 4200% bonus stat4
- Valeurs : `PassiveAS` 0.3 · `PassiveASMinion` 0.1 · `PassiveASRatio` 0.4 · `PassiveASRatioMinion` 0.2 · `AStoADMinion` 14 · `AStoAPMinion` 14 · `AStoADChampion` 42 · `AStoAPChampion` 42 · `NewASCap` 3.33

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Piercing Arrow
Varus readies and then fires a powerful shot that gains extra range and damage the longer he spends preparing to fire.

**Infobulle** : Begin Charging: Varus draws back his next shot, Slowing himself by {{ movespeedmod*-100 }}%. After {{ maxchannelduration }} seconds, if not fired, Varus will cancel the Ability and refund {{ manarefund*100 }}% of its Mana cost.

Release: Varus releases the arrow, dealing {{ totaldamagemin }} physical damage, reduced by {{ falloffpercent*100 }}% per enemy hit (minimum {{ mindamagepercent*100 }}%). Damage and Blight detonation effects are increased by up to {{ maxchannelamp*100 }}% based on charge time (up to to {{ totaldamagemax }} physical damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 16 / 15 / 14 / 13 / 12 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 925
- `{b3ef3984}` = 50 / 100 / 150 / 200 / 250 + 80% bonus AD
- Valeurs : `BaseDamageMin` 50 / 100 / 150 / 200 / 250 · `tADRatioMin` 0.8 · `MaxChannelAmp` 0.7 · `FalloffPercent` 0.15 · `ManaRefund` 0.5 · `MaxChannelDuration` 4 · `CDRefund` 3 · `MoveSpeedMod` -0.2 · `MinDamagePercent` 0.33

### W · Blighted Quiver
Passive: Varus' basic attacks deal bonus magic damage and apply Blight. Varus' other abilities detonate Blight, dealing magic damage based on the target's maximum Health. Active: Varus empowers his next Piercing Arrow.

**Infobulle** : Passive: Varus' Attacks deal an additional {{ onhitdamage }} magic damage and apply a Blight stack for {{ debuffduration }} seconds (max {{ maxstacks }} stacks).

Varus' other Abilities detonate Blight stacks dealing {{ percenthpperstack }} max Health magic damage per stack (max {{ maxpercenthpperstack }} max Health damage). Detonating Blight on champions and epic monsters also reduces his basic Abilities' Cooldowns by {{ cdrperblightstack*100 }}% of their Maximum per stack.

Active: Varus' next Piercing Arrow deals an additional {{ qempowerpercenthp }} missing Health magic damage, increased up to {{ maxqempowerpercenthp }} missing Health damage based on charge time.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 40 s
- **Portée** : 750
- `PercentHPPerStack` = 0.025 / 0.03 / 0.035 / 0.04 / 0.045 + StatBySubPart
- `QEmpowerPercentHP` = 0.06 / 0.07 / 0.08 / 0.09 / 0.1
- `OnHitDamage` = 4 / 10 / 16 / 22 / 28 + 30% AP + 20% bonus AD
- Valeurs : `VarusWDebuffDuration` 6 · `VarusWMaxStacks` 3 · `MaxMonsterDamage` 120 · `BasePercentHPPerStack` 0.025 / 0.03 / 0.035 / 0.04 / 0.045 · `QEmpowerMonsterCap` 360 · `VarusWOnHitDamage` 4 / 10 / 16 / 22 / 28 · `CDRPerBlightStack` 0.11 · `VarusWMaxChargeHPDamage` 1.7 · `OnHitRatio` 0.3 · `OnHitADRatio` 0.2 · `WQHealthDamage` 0.06 / 0.07 / 0.08 / 0.09 / 0.1 · `DebuffDuration` 6 · `MaxStacks` 3

### E · Hail of Arrows
Varus fires a hail of arrows that deal physical damage and desecrate the ground. Desecrated ground slows enemies' Move Speed and reduces their self healing and regeneration.

**Infobulle** : Varus fires a hail of arrows that deals {{ totaldamage }} physical damage and desecrates the ground for {{ groundduration }} seconds, Slowing enemies by {{ slowpercent*-100 }}% and applying {{ grievousamount*100 }}% Grievous Wounds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 18 / 16 / 14 / 12 / 10 s
- **Coût** : 90
- **Portée** : 925
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 90% bonus AD
- Valeurs : `GrievousAmount` 0.4 · `GrievousDuration` 0.5 · `BonusADRatio` 0.9 · `BaseDamage` 60 / 90 / 120 / 150 / 180 · `SlowPercent` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `AoERange` 300 · `DebuffDuration` 4 · `GroundDuration` 4

### R · Chain of Corruption
Varus flings out a damaging tendril of corruption that immobilizes the first enemy champion hit and then spreads towards nearby uninfected champions, immobilizing them too on contact.

**Infobulle** : Varus flings out a tendril of corruption, Rooting the first champion hit for {{ rootduration }} seconds and dealing {{ totaldamage }} magic damage. Rooted enemies gain {{ passivestacks }} Blight stacks over the duration.

The corruption spreads from its target to uninfected enemy champions. If it reaches them, they take the same damage and Root.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 80 / 60 s
- **Coût** : 100
- **Portée** : 1300
- `TotalDamage` = 150 / 250 / 350 + 100% AP
- Valeurs : `BaseDamage` 150 / 250 / 350 · `RootDuration` 2 · `VarusRTargetAcquisitionRange` 650 · `PassiveStacksAdded` 3 · `TimeBetweenStackAddition` 0.5 · `VarusRTargetLeashRange` 600 · `VarusRLeashTimer` 1.75 · `VarusWDebuffDuration` 6 · `VarusWMaxStacks` 3 · `PassiveStacks` 3

## Builds observés (haut niveau)
Source : 1430 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Varus ADC]] : 1142 parties · 51% de victoires · 1er objet [[Statikk Shiv]]
- [[Varus Top]] : 193 parties · 48% de victoires · 1er objet [[Dusk and Dawn]]
- [[Varus Mid]] : 73 parties · 42% de victoires · 1er objet [[Statikk Shiv]]
- [[Varus Support]] : 22 parties · 55% de victoires · 1er objet [[Malignance]] ⚠️ petit échantillon

## Conseils
**Avec :**
- An early point in Blighted Quiver helps harass enemy champions and get killing blows on minions.
- During short range fights it's sometimes best to fire Piercing Arrow quickly, rather than charging it to full power.
- Try to take advantage of Piercing Arrow's very long range to snipe at enemy champions before a fight or as they're trying to flee.

**Contre :**
- If you are affected by Blight, Varus' abilities will deal extra damage to you.
- When he gets a kill or assist, Varus temporarily gains Attack Speed and is much more dangerous.
- You'll get bound in place if a tendril from Varus' ultimate, Chain of Corruption, reaches you. You can cause the tendril to die however by running far enough away from it.
