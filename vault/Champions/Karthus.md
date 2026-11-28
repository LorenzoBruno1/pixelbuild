---
type: champion
id: Karthus
key: 30
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 7
---
# Karthus, the Deathsinger

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1417 apparitions : **99% de dégâts magiques**, soins 203/min, contrôle 0.6 s/min, encaisse 1355/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 620 | 110 |
| Régén PV | 6.5 | 0.55 |
| Mana | 467 | 31 |
| Régén ressource | 8 | 0.8 |
| Armure | 21 | 4.7 |
| RM | 30 | 1.3 |
| AD | 46 | 0 |
| Vitesse d'attaque | 0.625 | 2.11% |
| Portée | 450 | |
| Vitesse | 335 | |

## Passif · Death Defied
Upon dying, Karthus enters a spirit form that allows him to continue casting spells.

- **Portée** : 0
- Valeurs : `PassiveDuration` 7

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Lay Waste
Karthus unleashes a delayed blast at a location, dealing damage to nearby enemies. Deals increased damage to isolated enemies.

**Infobulle** : Karthus creates a blast of magic, dealing {{ qdamage }} magic damage. If the blast hits only one enemy, it instead deals {{ qsingletargetdamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 20 / 25 / 30 / 35 / 40
- **Portée** : 875
- `QDamage` = 40 / 59 / 78 / 97 / 116 + 35% AP
- Valeurs : `MonsterMod` 1 · `BaseDamage` 40 / 59 / 78 / 97 / 116 · `APRatio` 0.35

### W · Wall of Pain
Karthus creates a passable screen of leeching energy. Any enemy units that walk through the screen have their Move Speed and Magic Resist reduced for a period.

**Infobulle** : Karthus creates a wall that lasts for {{ wallduration }} seconds. Enemies that pass through lose {{ magicresistshred }}% Magic Resist for {{ debuffduration }} seconds and are Slowed by {{ slowpercent }}% decaying over the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 70
- **Portée** : 1000
- Valeurs : `MagicResistShred` 25 · `TT_WallWidth` 800 / 900 / 1000 / 1100 / 1200 · `SlowPercent` 40 / 50 / 60 / 70 / 80 · `WallDuration` 5 · `DebuffDuration` 5

### E · Defile
Karthus passively steals energy from his victims, gaining Mana on each kill. Alternatively, Karthus can surround himself in the souls of his prey, dealing damage to nearby enemies, but quickly draining his own Mana.

**Infobulle** : Passive: When Karthus kills a unit, he restores {{ manarestoreonkill }} Mana.

Toggle: Karthus creates a necrotic aura, dealing {{ totaldps }} magic damage per second to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0.5 s
- **Coût** : 30 / 42 / 54 / 66 / 78
- **Portée** : 550
- `TotalDPS` = 30 / 50 / 70 / 90 / 110 + 20% AP
- Valeurs : `DamagePerSecond` 30 / 50 / 70 / 90 / 110 · `APRatioPerSecond` 0.2 · `ManaRestoreOnKill` 10 / 20 / 30 / 40 / 50

### R · Requiem
After channeling for 3 seconds, Karthus deals damage to all enemy champions.

**Infobulle** : Karthus channels for 3 seconds, then deals {{ totaldamage }} magic damage to enemy champions, regardless of distance.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 200 / 180 / 160 s
- **Coût** : 100
- **Portée** : 10000
- `TotalDamage` = 200 / 350 / 500 + 70% AP
- Valeurs : `BaseDamage` 200 / 350 / 500 · `APRatio` 0.7

## Builds observés (haut niveau)
Source : 1074 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Karthus Jungle]] : 634 parties · 49% de victoires · 1er objet [[Blackfire Torch]]
- [[Karthus ADC]] : 267 parties · 57% de victoires · 1er objet [[Blackfire Torch]]
- [[Karthus Mid]] : 109 parties · 54% de victoires · 1er objet [[Blackfire Torch]]
- [[Karthus Top]] : 35 parties · 49% de victoires · 1er objet [[Blackfire Torch]]
- [[Karthus Support]] : 29 parties · 45% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Ask your allies to help point out when you should use Requiem to get kills in different lanes.
- Lay Waste is very strong at farming minions and harassing enemy champions.

**Contre :**
- Karthus can cast spells for a short duration after he is killed. Move away from his corpse to be safe.
- Make sure you always have enough health to survive Requiem, even if you have to go back to the base more frequently to heal.
