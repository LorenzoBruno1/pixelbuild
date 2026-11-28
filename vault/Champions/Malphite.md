---
type: champion
id: Malphite
key: 54
patch: "16.23.1"
classes: [Tank, Mage]
profile: [AP, Tank]
resource: Mana
attack: 5
defense: 9
magic: 7
difficulty: 2
---
# Malphite, Shard of the Monolith

Classes : [[Classe Tank]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 5729 apparitions : **74% de dégâts magiques**, soins 129/min, contrôle 1.1 s/min, encaisse 2387/min.
Profils : [[Profil AP]] · [[Profil Tank]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 665 | 104 |
| Régén PV | 7 | 0.55 |
| Mana | 280 | 60 |
| Régén ressource | 7.3 | 0.55 |
| Armure | 40 | 4.95 |
| RM | 28 | 2.05 |
| AD | 62 | 0 |
| Vitesse d'attaque | 0.736 | 3.4% |
| Portée | 125 | |
| Vitesse | 335 | |

## Passif · Granite Shield
Malphite is shielded by a layer of rock which absorbs damage up to 10% of his maximum Health. If Malphite has not been hit for a few seconds, this effect recharges.

- **Portée** : 0
- `PassiveCooldown` = ByCharLevelBreakpoints
- `TotalShield` = 10% Current HP

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Seismic Shard
Malphite sends a shard of the earth through the ground at his foe, dealing damage upon impact and stealing Move Speed for 3 seconds.

**Infobulle** : Malphite launches a shard of earth at an enemy, dealing {{ qdamagecalc }} magic damage and Slowing them by {{ speedsteal }}% for {{ slowduration }} seconds. Malphite also steals the amount Slowed, gaining it as Move Speed for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 625
- `QDamageCalc` = 70 / 120 / 170 / 220 / 270 + 60% AP
- Valeurs : `SpeedSteal` 20 / 25 / 30 / 35 / 40 · `SlowDuration` 3 · `BaseDamage` 70 / 120 / 170 / 220 / 270

### W · Thunderclap
Malphite attacks with such force that it creates a sonic boom. For the next few seconds, his attacks create aftershocks in front of him.

**Infobulle** : Passive: Malphite gains {{ bonusarmorpassive*100 }}% Armor (%i:scaleArmor%{{ f1 }}). This effect is increased to {{ bonusarmorpassive*300 }}% (%i:scaleArmor%{{ f2 }}) while Granite Shield is active.

Active: Malphite's next Attack deals an additional {{ totalbonusdamage }} physical damage and creates an aftershock which deals {{ thunderclapsplash }} physical damage %i:OnHit% On-Hit in their direction. His Attacks continue to create aftershocks %i:OnHit% On-Hit for the next {{ thunderclapbuffduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 10 / 9.5 / 9 / 8.5 / 8 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- `TotalBonusDamage` = 30 / 40 / 50 / 60 / 70 + 20% AP + 15% Armor
- `ThunderclapSplash` = 15 / 25 / 35 / 45 / 55 + 30% AP + 15% Armor
- `{71941255}` = ProductOfSubParts
- Valeurs : `ThunderclapBuffDuration` 5 · `ThunderclapBaseDamage` 30 / 40 / 50 / 60 / 70 · `ThunderclapSlowDamage` 2 · `ThunderclapSplashAP` 0.3 · `ThunderclapSplashArmor` 0.15 · `ThunderclapBaseDamageAPRatio` 0.2 · `ThunderclapBaseDamageArmorRatio` 0.15 · `ThunderclapSplashDamage` 15 / 25 / 35 / 45 / 55 · `BonusArmorPassive` 0.1 / 0.15 / 0.2 / 0.25 / 0.3 · `BonusArmorPassiveMultiplier` 3 · `ThunderClapSplashRange` 400 · `MonsterDamageMod` 1.8

### E · Ground Slam
Malphite slams the ground, sending out a shockwave that deals magic damage based on his Armor and reduces the Attack Speed of enemies for a short duration.

**Infobulle** : Malphite slams the ground, dealing {{ edamagecalc }} magic damage and reducing Attack Speed by {{ asreduction }}% for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- `EDamageCalc` = 60 / 95 / 130 / 165 / 200 + 40% Armor + 60% AP
- Valeurs : `BaseDamage` 60 / 95 / 130 / 165 / 200 · `ASReduction` 30 / 35 / 40 / 45 / 50 · `Duration` 3

### R · Unstoppable Force
Malphite launches himself to a location at high speed, damaging enemies and knocking them into the air.

**Infobulle** : Malphite charges with the force of a landslide, dashing Unstoppably. At the end of the dash, Malphite Knocks Up for {{ knockupduration }} seconds and deals {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 1000
- `TotalDamage` = 200 / 300 / 400 + 90% AP
- Valeurs : `BaseDamage` 200 / 300 / 400 · `KnockupDuration` 1.5

## Builds observés (haut niveau)
Source : 3415 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Malphite Top]] : 2166 parties · 53% de victoires · 1er objet [[Malignance]]
- [[Malphite Jungle]] : 525 parties · 46% de victoires · 1er objet [[Malignance]]
- [[Malphite Support]] : 415 parties · 44% de victoires · 1er objet [[Malignance]]
- [[Malphite Mid]] : 309 parties · 52% de victoires · 1er objet [[Malignance]]

## Conseils
**Avec :**
- Armor naturally reduces the rate that attacks go through Granite Shield, so Brutal Strikes will strengthen the shield against physical damage.
- Despite his abilities scaling on Armor, some games require Malphite to get Magic Resist. When those games occur, try getting Aegis of the Legion, Mercury's Treads, and Guardian Angel.

**Contre :**
- If you're a physical damage character stay behind your allies when fighting Malphite. Ground Slam can significantly reduce your damage output.
- Malphite is one of a couple tanks who are capable of jungling. Watch out if he gets Smite.
