---
type: champion
id: KogMaw
key: 96
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AP]
resource: Mana
attack: 8
defense: 2
magic: 5
difficulty: 6
---
# Kog'Maw, the Mouth of the Abyss

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1477 apparitions : **71% de dégâts magiques**, soins 169/min, contrôle 0.4 s/min, encaisse 1293/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 635 | 99 |
| Régén PV | 3.75 | 0.55 |
| Mana | 325 | 40 |
| Régén ressource | 8.75 | 0.7 |
| Armure | 24 | 4.45 |
| RM | 33 | 1.1 |
| AD | 61 | 0 |
| Vitesse d'attaque | 0.665 | 2.65% |
| Portée | 500 | |
| Vitesse | 330 | |

## Passif · Icathian Surprise
4 seconds after dying, Kogmaw explodes, dealing true damage to surrounding enemies.

- **Portée** : 0
- `PassiveDamage` = 140→650 (niv. 1→18)
- Valeurs : `TooltipPassiveMS` 0.5 · `TooltipPassiveDuration` 4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Caustic Spittle
Kog'Maw launches a corrosive projectile which deals magic damage and corrodes the target's armor and magic resist for a short time. Kog'Maw also gains additional attack speed.

**Infobulle** : Passive: Kog'Maw gains {{ attackspeed*100 }}% Attack Speed.

Active: Kog'Maw vomits a corrosive projectile that deals {{ totaldamage }} magic damage to the first enemy hit and shreds {{ shredamount }}% Armor and Magic Resist for {{ shredduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40
- **Portée** : 1175
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 90% AP
- Valeurs : `AttackSpeed` 0.05 / 0.1 / 0.15 / 0.2 / 0.25 · `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 0.9 · `ShredAmount` 16 / 20 / 24 / 28 / 32 · `ShredDuration` 4

### W · Bio-Arcane Barrage
Kog'Maw's attacks gain range and deal a percent of the target's maximum health as magic damage %i:OnHit% On-Hit.

**Infobulle** : Kog'Maw gains {{ range }} Attack Range and his Attacks deal an additional {{ totalhealthdamage }} max Health magic damage %i:OnHit% On-Hit for {{ duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 s
- **Coût** : 40
- **Portée** : 530
- `TotalHealthDamage` = 3 / 3.75 / 4.5 / 5.25 / 6 + 1.5% AP
- Valeurs : `MaxHealthDamage` 3 / 3.75 / 4.5 / 5.25 / 6 · `APRatio` 0.015 · `Range` 130 / 150 / 170 / 190 / 210 · `Duration` 8 · `MonsterDamageCap` 100

### E · Void Ooze
Kog'Maw launches a peculiar ooze which damages all enemies it passes through and leaves a trail which slows enemies who stand on it.

**Infobulle** : Kog'Maw spits bile, dealing {{ totaldamage }} magic damage and leaving a trail of ooze for {{ trailduration }} seconds. Enemies in the ooze are Slowed by {{ slowamount }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- **Coût** : 40 / 55 / 70 / 85 / 100
- **Portée** : 1200
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 65% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `APRatio` 0.65 · `SlowAmount` 40 / 45 / 50 / 55 / 60 · `TrailDuration` 3 · `SlowDuration` 0.25

### R · Living Artillery
Kog'Maw fires an artillery shell at a great distance dealing magic damage (increased significantly on low health enemies) and revealing non-stealthed targets. Additionally, multiple Living Artilleries in a short period of time cause them to cost additional Mana.

**Infobulle** : Kog'Maw shoots acid at an area, dealing {{ basedamagecalc }} plus {{ tooltipmissinghealthdamageamp }}% per 1% missing Health magic damage and revealing enemies hit for 2 seconds. Enemies below 40% Health instead take {{ maxdamagecalc }} magic damage.

Subsequent shots within {{ manacostduration }} seconds cost an additional {{ basecost }} Mana (max: {{ manacostcap }} Mana).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 2 / 1.5 / 1 s
- **Coût** : 40
- **Portée** : 1300 / 1550 / 1800
- `BaseDamageCalc` = 100 / 140 / 180 + 35% / 40% / 45% AP + 75% bonus AD
- Valeurs : `Damage` 100 / 140 / 180 · `ManaCostDuration` 8 · `Range` 130 / 155 / 180 · `BaseCost` 40 · `ManaCostCap` 400 · `VisionDebuffDuration` 2 · `FinalDamageMult` 2 · `MaxExtraCost` 360 · `VisionRadius` 400 · `MidDamageMult` 1.5 · `TooltipMissingHealthDamageAmp` 0.833 · `APRatio` 0.35 / 0.4 / 0.45

## Builds observés (haut niveau)
Source : 1143 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Kog'Maw ADC]] : 801 parties · 53% de victoires · 1er objet [[Guinsoo's Rageblade]]
- [[Kog'Maw Mid]] : 233 parties · 50% de victoires · 1er objet [[Dusk and Dawn]]
- [[Kog'Maw Top]] : 73 parties · 48% de victoires · 1er objet [[Dusk and Dawn]]
- [[Kog'Maw Support]] : 25 parties · 36% de victoires · 1er objet [[Luden's Echo]] ⚠️ petit échantillon
- [[Kog'Maw Jungle]] : 11 parties · 46% de victoires · 1er objet [[Dusk and Dawn]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Kog'Maw can outrange most champions with his Bio-Arcane Barrage ability.
- Use Void Ooze to set up a perfect Living Artillery.
- Make the most out of your Icathian Surprise.

**Contre :**
- Kog'Maw doesn't have a good escape ability, so he is especially prone to ganks.
- Run away from Kog'Maw after he dies!!!!
- The range on Living Artillery increases each rank.
- Bio-Arcane Barrage allows Kog'Maw to kill Baron Nashor extremely early. It can be valuable to ward Nashor when Kog'Maw completes his Blade of the Ruined King.
