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

Classes : [[Marksman]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 227 apparitions : **79% de dégâts magiques**, soins 152/min, contrôle 0.4 s/min, encaisse 1188/min.
Tags : #AP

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
Source : 157 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### ADC : 109 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Guinsoo's Rageblade]] | 45 | 41% | 49% |
| 1er objet : [[Dusk and Dawn]] | 44 | 40% | 48% |
| 1er objet : [[Luden's Echo]] | 12 | 11% | 58% |
| Core : [[Guinsoo's Rageblade]] → [[Terminus]] → [[Navori Flickerblade]] | 19 | 17% | 47% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 15 | 14% | 40% |
| Core : [[Dusk and Dawn]] → [[Shadowflame]] → [[Stormsurge]] | 5 | 5% | 80% |
| Bottes : [[Sorcerer's Shoes]] | 46 | 42% | 50% |
| Bottes : [[Berserker's Greaves]] | 28 | 26% | 46% |
| Bottes : [[Gluttonous Greaves]] | 22 | 20% | 64% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 35 | 32% | 51% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 26 | 24% | 54% |
| Sorts : Flash + Ghost | 45 | 41% | 53% |
| Sorts : Flash + Barrier | 28 | 26% | 46% |
| Compétences : W>Q>E (WQEWWRWQWQRQQ) | 80 | 73% | 49% |
| Compétences : W>E>Q (EQWEERWWWWRQ) | 13 | 12% | 54% |
| Runes : [[Lethal Tempo]] · [[Triumph]] · [[Legend Bloodline]] · [[Last Stand]] / [[Conditioning]] · [[Overgrowth]] · Attack Speed, Adaptive Force, Health Scaling | 20 | 18% | 50% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Move Speed, Health | 8 | 7% | 62% |

**Objets les plus achetés** : [[Dusk and Dawn]] 49% (49% V) · [[Guinsoo's Rageblade]] 47% (49% V) · [[Shadowflame]] 42% (50% V) · [[Terminus]] 30% (48% V) · [[Navori Flickerblade]] 26% (57% V) · [[Rabadon's Deathcap]] 26% (54% V) · [[Wit's End]] 12% (77% V) · [[Luden's Echo]] 12% (54% V) · [[Stormsurge]] 11% (75% V) · [[Void Staff]] 11% (50% V) · [[Zhonya's Hourglass]] 9% (60% V) · [[Jak'Sho, The Protean]] 8% (56% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Zhonya's Hourglass]] si ≥ 2 assassins ennemis : vs burst, 8 parties, 50% V, ×4.4 plus souvent
- [[Wit's End]] si ≥ 3 AP ennemis : vs magic damage, 8 parties, 75% V, ×2.3 plus souvent

**Face à (même poste)** : [[Yunara]] 56% (9) · [[Jhin]] 62% (8) · [[Kai'Sa]] 29% (7) · [[Jinx]] 71% (7) · [[Kalista]] 17% (6) · [[Lucian]] 50% (6) · [[Corki]] 40% (5) · [[Zeri]] 40% (5) · [[Ezreal]] 75% (4) · [[Twitch]] 50% (4)

### Mid : 31 parties · 42% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 23 | 74% | 35% |
| 1er objet : [[Stormsurge]] | 3 | 10% | 0% |
| 1er objet : [[Blackfire Torch]] | 2 | 6% | 100% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 12 | 39% | 50% |
| Core : [[Dusk and Dawn]] → [[Cryptbloom]] → [[Shadowflame]] | 1 | 3% | 100% |
| Core : [[Stormsurge]] → [[Dusk and Dawn]] → [[Rabadon's Deathcap]] | 1 | 3% | 0% |
| Bottes : [[Sorcerer's Shoes]] | 29 | 94% | 41% |
| Bottes : [[Spellslinger's Shoes]] | 2 | 6% | 50% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 20 | 64% | 45% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] | 10 | 32% | 30% |
| Sorts : Flash + Ghost | 18 | 58% | 39% |
| Sorts : Flash + Teleport | 6 | 19% | 50% |
| Compétences : W>Q>E (EWQEWRWWWQRQQQEREE) | 17 | 55% | 35% |
| Compétences : Q>W>E (EQWQQRQWQWRWWEER) | 5 | 16% | 20% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 10% | 33% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Cash Back]] · [[Cosmic Insight]] · Adaptive Force, Adaptive Force, Health | 2 | 6% | 0% |

**Objets les plus achetés** : [[Dusk and Dawn]] 87% (33% V) · [[Shadowflame]] 81% (40% V) · [[Rabadon's Deathcap]] 52% (50% V) · [[Void Staff]] 16% (60% V) · [[Zhonya's Hourglass]] 16% (80% V) · [[Stormsurge]] 10% (0% V) · [[Blackfire Torch]] 6% (100% V) · [[Cryptbloom]] 6% (100% V) · [[Banshee's Veil]] 6% (50% V) · [[Guinsoo's Rageblade]] 3% (100% V) · [[Manamune]] 3% (100% V) · [[Archangel's Staff]] 3% (100% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Rabadon's Deathcap]] si ≥ 2 assassins ennemis : vs burst, 12 parties, 58% V, ×1.9 plus souvent

**Face à (même poste)** : [[Galio]] 50% (4) · [[Malzahar]] 100% (3)

### Top : 17 parties · 53% de victoires ⚠️ petit échantillon
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Dusk and Dawn]] | 14 | 82% | 43% |
| 1er objet : [[Guinsoo's Rageblade]] | 2 | 12% | 100% |
| 1er objet : [[Blade of The Ruined King]] | 1 | 6% | 100% |
| Core : [[Dusk and Dawn]] → [[Rabadon's Deathcap]] → [[Shadowflame]] | 3 | 18% | 33% |
| Core : [[Dusk and Dawn]] → [[Banshee's Veil]] → [[Shadowflame]] | 2 | 12% | 0% |
| Core : [[Dusk and Dawn]] → [[Shadowflame]] → [[Stormsurge]] | 2 | 12% | 50% |
| Bottes : [[Sorcerer's Shoes]] | 13 | 76% | 46% |
| Bottes : [[Gluttonous Greaves]] | 1 | 6% | 100% |
| Bottes : [[Berserker's Greaves]] | 1 | 6% | 100% |
| Départ : [[Doran's Ring]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 10 | 59% | 50% |
| Départ : [[Doran's Bow]] + [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 3 | 18% | 67% |
| Sorts : Flash + Ghost | 10 | 59% | 40% |
| Sorts : Exhaust + Flash | 4 | 24% | 75% |
| Compétences : W>Q>E (WQEWWRWQWQRQQEERE) | 14 | 82% | 50% |
| Compétences : W>E>Q (EWQEERWWWWREEQQRQ) | 2 | 12% | 50% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Absolute Focus]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Cut Down]] · Adaptive Force, Adaptive Force, Health Scaling | 3 | 18% | 67% |
| Runes : [[Stormraider's Surge]] · [[Manaflow Band]] · [[Celerity]] · [[Gathering Storm]] / [[Presence of Mind]] · [[Last Stand]] · Adaptive Force, Move Speed, Health | 3 | 18% | 67% |

**Objets les plus achetés** : [[Dusk and Dawn]] 82% (43% V) · [[Shadowflame]] 65% (36% V) · [[Rabadon's Deathcap]] 24% (50% V) · [[Guinsoo's Rageblade]] 18% (100% V) · [[Banshee's Veil]] 12% (0% V) · [[Terminus]] 12% (100% V) · [[Stormsurge]] 12% (50% V) · [[Nashor's Tooth]] 12% (0% V) · [[Wit's End]] 6% (100% V) · [[Blade of The Ruined King]] 6% (100% V) · [[Void Staff]] 6% (100% V) · [[Cryptbloom]] 6% (0% V)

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
