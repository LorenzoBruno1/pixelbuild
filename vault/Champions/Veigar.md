---
type: champion
id: Veigar
key: 45
patch: "16.23.1"
classes: [Mage]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 7
---
# Veigar, the Tiny Master of Evil

Classes : [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 3280 apparitions : **97% de dégâts magiques**, soins 110/min, contrôle 0.7 s/min, encaisse 1164/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 108 |
| Régén PV | 6.5 | 0.6 |
| Mana | 490 | 26 |
| Régén ressource | 8 | 0.8 |
| Armure | 18 | 5.2 |
| RM | 32 | 1.3 |
| AD | 52 | 0 |
| Vitesse d'attaque | 0.625 | 2.24% |
| Portée | 550 | |
| Vitesse | 340 | |

## Passif · Phenomenal Evil Power
Veigar is the greatest Evil to ever strike at the hearts of Runeterra - and he's only getting bigger! Striking an enemy Champion with a spell or scoring a takedown grants Veigar permanently increased Ability Power.

- **Portée** : 0
- `APPerStack` = 1
- Valeurs : `dQKillStacks` 1 · `dAbilityStacks` 1 · `dTakedownStacks` 5 · `dQKillStacksLarge` 3 · `PStacksPerDarkMatterCDR` 50 · `DarkMatterCDRIncrement` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Baleful Strike
Veigar unleashes a bolt of dark energy that deals magic damage to the first two enemies hit. Units killed by this bolt grant Veigar some ability power permanently.

**Infobulle** : Veigar unleashes a bolt of dark energy, dealing {{ totaldamage }} magic damage to the first two enemies hit.

If Veigar kills an enemy with this Ability, he gains {{ spell.veigarpassive:dqkillstacks }} stack of Phenomenal Evil. Large minions and large monsters grant {{ spell.veigarpassive:dqkillstackslarge }} stacks instead.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5.5 / 5 / 4.5 / 4 s
- **Coût** : 30 / 35 / 40 / 45 / 50
- **Portée** : 1000
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 50% / 55% / 60% / 65% / 70% AP
- Valeurs : `APRatio` 0.5 / 0.55 / 0.6 / 0.65 / 0.7 · `BaseDamage` 80 / 120 / 160 / 200 / 240

### W · Dark Matter
Veigar calls a great mass of dark matter to fall from the sky to the target location, dealing magic damage when it lands. Stacks of Phenomenal Evil reduce Dark Matter's cooldown.

**Infobulle** : Veigar summons dark matter from the sky, dealing {{ totaldamage }} magic damage.

Every {{ spell.veigarpassive:pstacksperdarkmattercdr }} stacks of Phenomenal Evil reduce this Ability's Cooldown by {{ spell.veigarpassive:darkmattercdrincrement*100 }}%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 950
- `TotalDamage` = 85 / 140 / 195 / 250 / 305 + 70% / 80% / 90% / 100% / 110% AP
- Valeurs : `APRatio` 0.7 / 0.8 / 0.9 / 1 / 1.1 · `BaseDamage` 85 / 140 / 195 / 250 / 305 · `ImpactDelay` 1.2 · `BaseCooldown` 8

### E · Event Horizon
Veigar twists the edges of space, creating a cage that Stuns enemies that pass through.

**Infobulle** : Veigar twists the edges of space, creating a cage that Stuns enemies that pass through for {{ stunduration }} seconds. The cage lasts for 3 seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18.5 / 17 / 15.5 / 14 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 725
- Valeurs : `StunDuration` 1.5 / 1.75 / 2 / 2.25 / 2.5 · `CageDelay` 0.5

### R · Primordial Burst
Blasts target enemy champion, dealing a large amount of magic damage, increasing based on the target's missing health.

**Infobulle** : Veigar blasts an enemy champion with primal magic to deal between {{ mindamage }} and {{ maxdamage }} magic damage, increasing with the target's missing Health. Damage is maximized against enemies below 33% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 90 / 60 s
- **Coût** : 100
- **Portée** : 650
- `MinDamage` = 175 / 250 / 325 + 65% / 70% / 75% AP
- Valeurs : `APRatio` 0.65 / 0.7 / 0.75 · `BaseDamage` 175 / 250 / 325 · `MaxExecuteMult` 2

## Builds observés (haut niveau)
Source : 1950 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Veigar Mid]] : 1345 parties · 51% de victoires · 1er objet [[Luden's Echo]]
- [[Veigar ADC]] : 311 parties · 54% de victoires · 1er objet [[Luden's Echo]]
- [[Veigar Support]] : 227 parties · 48% de victoires · 1er objet [[Luden's Echo]]
- [[Veigar Top]] : 67 parties · 49% de victoires · 1er objet [[Rod of Ages]]

## Conseils
**Avec :**
- Use Event Horizon to increase your chances of landing Dark Matter.
- Veigar is extremely Mana and Cooldown Reduction dependent. Try buying items with these stats in order to increase the effectiveness of your passive and Baleful Strike.
- Veigar is very fragile. It is valuable to select at least one summoner spell that can be used defensively.

**Contre :**
- Dark Matter deals very high damage, but it can be avoided. Pay attention to the sound and visual indicator to be aware of when and where the spell will land.
- Event Horizon only stuns units on the edge. If you're inside the spell, you can still move and attack.
- Veigar's ultimate deals increased damage based on your missing health.
