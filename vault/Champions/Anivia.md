---
type: champion
id: Anivia
key: 34
patch: "16.23.1"
classes: [Mage]
profile: [AP, HeavyCC]
resource: Mana
attack: 1
defense: 4
magic: 10
difficulty: 10
---
# Anivia, the Cryophoenix

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 309 apparitions : **91% de dégâts magiques**, soins 176/min, contrôle 1.6 s/min, encaisse 1501/min.
Profils : [[Profil AP]] · [[Profil HeavyCC]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 550 | 92 |
| Régén PV | 5.5 | 0.55 |
| Mana | 495 | 45 |
| Régén ressource | 8 | 0.8 |
| Armure | 19 | 4.1 |
| RM | 30 | 1.3 |
| AD | 51 | 0 |
| Vitesse d'attaque | 0.658 | 1.68% |
| Portée | 600 | |
| Vitesse | 325 | |

## Passif · Rebirth
Upon taking fatal damage, Anivia reverts to an egg and is reborn with full health.

- **Cooldown** : 0 s
- **Portée** : 0
- `BonusResists` = ByCharLevelBreakpoints
- Valeurs : `Cooldown` 240

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Flash Frost
Anivia brings her wings together and summons a sphere of ice that flies towards her opponents, chilling and damaging anyone in its path. When the sphere explodes it does moderate damage in a radius, stunning anyone in the area.

**Infobulle** : Anivia fires a massive chunk of ice, dealing {{ totalpassthroughdamage }} magic damage and Chilling enemies for {{ slowduration }} seconds, Slowing them by {{ spell.glacialstorm:slowamount }}%. At the end of its range, the ice detonates, Stunning enemies for {{ stunduration }} seconds and dealing {{ totalexplosiondamage }} magic damage.

Anivia can Recast this ability while the ice flies to detonate it early.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 11 / 10 / 9 / 8 / 7 s
- **Coût** : 80 / 85 / 90 / 95 / 100
- **Portée** : 1075
- `TotalPassthroughDamage` = 50 / 70 / 90 / 110 / 130 + 25% AP
- `TotalExplosionDamage` = 60 / 95 / 130 / 165 / 200 + 45% AP
- Valeurs : `PassthroughBaseDamage` 50 / 70 / 90 / 110 / 130 · `ExplosionBaseDamage` 60 / 95 / 130 / 165 / 200 · `StunDuration` 1.1 / 1.2 / 1.3 / 1.4 / 1.5 · `SlowDuration` 3

### W · Crystallize
Anivia condenses the moisture in the air into an impassable wall of ice to block all movement. The wall only lasts a short duration before it melts.

**Infobulle** : Anivia summons a wall of ice {{ wallwidth }} units wide. The wall lasts for {{ wallduration }} seconds before it melts.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 17 s
- **Coût** : 70
- **Portée** : 1000
- Valeurs : `WallDuration` 5 · `WallWidth` 400 / 500 / 600 / 700 / 800 · `WallChunks` 4 / 5 / 6 / 7 / 8 · `ChampPushDistance` 120 · `NonChampPushDistance` 250

### E · Frostbite
With a flap of her wings, Anivia blasts a freezing gust of wind at her target, dealing damage. If the target was recently hit by Flash Frost or damaged by a fully formed Glacial Storm, the damage they take is doubled.

**Infobulle** : Anivia blasts an enemy with a freezing wind, dealing {{ totaldamage }} magic damage. Against Chilled enemies, Anivia deals {{ empowereddamage }} magic damage instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 50
- **Portée** : 650
- `TotalDamage` = 55 / 80 / 105 / 130 / 155 + 55% AP
- Valeurs : `BaseDamage` 55 / 80 / 105 / 130 / 155

### R · Glacial Storm
Anivia summons a driving rain of ice and hail to damage her enemies and slow their advance.

**Infobulle** : Toggle: Anivia calls forth a driving rain of ice and hail that Slows enemies by {{ slowamount }}% and deals {{ totaldamagepersecond }} magic damage per second. The storm increases in size over {{ growthtime }} seconds.

When the storm is fully formed, it Chills, Slows by {{ slowpercentempoweredtt }}%, and does {{ empowereddamagepersecondtooltiponly }} magic damage per second instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 / 3 / 2 s
- **Coût** : 60
- **Portée** : 750
- `TotalDamagePerSecond` = 30 / 45 / 60 + 12.5% AP
- `EnhancedSlow` = 20 / 30 / 40
- Valeurs : `DamagePerSecond` 30 / 45 / 60 · `BonusMultiplier` 300 · `ManaCostPerSecond` 35 / 45 / 55 · `TickRate` 0.5 · `SlowAmount` 20 / 30 / 40 · `ChillDuration` 1 · `GrowthTime` 1.5 · `AdditionalSlowPercentAtMax` 0.5 · `SlowDurationAtMaxMultiplier` 1.5 · `LeashWarning` 1000 · `LeashBreak` 1000 · `SlowPercentEmpoweredTT` 30 / 45 / 60 · `MinCooldown` 1

## Builds observés (haut niveau)
Source : 232 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Anivia Mid]] : 111 parties · 41% de victoires · 1er objet [[Rod of Ages]]
- [[Anivia Support]] : 61 parties · 57% de victoires · 1er objet [[Rod of Ages]]
- [[Anivia Top]] : 40 parties · 48% de victoires · 1er objet [[Rod of Ages]]
- [[Anivia ADC]] : 20 parties · 60% de victoires · 1er objet [[Rod of Ages]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Timing Flash Frost with Frostbite can lead to devastating combinations.
- Anivia is extremely reliant on Mana for Glacial Storm. Try getting items with Mana or going for a Crest of the Ancient Golem buff on Summoner's Rift.
- It can be very difficult for enemy champions to kill her egg early in game. Seize the advantage by playing aggressively.

**Contre :**
- Try to gank Anivia when she's laning. With multiple people, it is easier to ensure that her egg dies.
- If you're playing a ranged champion, stay far enough away from Anivia so you can dodge Flash Frost more easily.
- Try to fight Anivia in the lanes. In the jungle she can block pathways with lower ranks of Crystallize.
