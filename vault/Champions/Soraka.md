---
type: champion
id: Soraka
key: 16
patch: "16.23.1"
classes: [Support, Mage]
profile: [AP, Healer, HeavyCC]
resource: Mana
attack: 2
defense: 5
magic: 7
difficulty: 3
---
# Soraka, the Starchild

Classes : [[Support]] · [[Mage]]

## Profil mesuré en partie
Mesuré sur 209 apparitions : **84% de dégâts magiques**, soins 1557/min, contrôle 1.2 s/min, encaisse 854/min.
Tags : #AP · #Healer · #HeavyCC

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 605 | 88 |
| Régén PV | 2.5 | 0.5 |
| Mana | 425 | 40 |
| Régén ressource | 11.5 | 0.4 |
| Armure | 32 | 5 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.625 | 2.14% |
| Portée | 550 | |
| Vitesse | 325 | |

## Passif · Salvation
Soraka runs faster towards nearby low health allies.

- **Portée** : 2500
- Valeurs : `MovementSpeed` 0.9 · `HealthThreshold` 0.4

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Starcall
A star falls from the sky at the target location dealing magic damage and slowing enemies. If an enemy champion is hit by Starcall, Soraka recovers Health.

**Infobulle** : Soraka calls down a star, dealing {{ totaldamage }} magic damage and Slowing by {{ movespeedslow*100 }}% for {{ slowduration }} seconds. 

Hitting an enemy champion grants Soraka Rejuvenation, which restores {{ totalhot }} Health over {{ hotduration }} seconds and grants {{ movespeedhaste*100 }}% Move Speed decaying over the same duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7 / 6 / 5 / 4 s
- **Coût** : 45 / 50 / 55 / 60 / 65
- **Portée** : 810
- `TotalDamage` = 85 / 120 / 155 / 190 / 225 + 35% AP
- `TotalHot` = BaseHot + 30% AP
- Valeurs : `BaseDamage` 85 / 120 / 155 / 190 / 225 · `BaseHoT` 60 / 75 / 90 / 105 / 120 · `HotDuration` 2.5 · `MoveSpeedSlow` 0.3 · `SlowDuration` 1.5 · `MoveSpeedHaste` 0.2 / 0.225 / 0.25 / 0.275 / 0.3 · `MoveSpeedDuration` 2.5 · `HealAPRatio` 0.3

### W · Astral Infusion
Soraka sacrifices a portion of her own health to heal another friendly champion.

**Infobulle** : Soraka restores {{ totalheal }} Health to another allied champion.

If Soraka is affected by Rejuvenation, the Health cost will be reduced by {{ percenthealthcostrefund*100 }}%, and the target will gain Rejuvenation for {{ spell.sorakaq:hotduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5 / 4 / 3 / 2 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 550
- `TotalHeal` = 90 / 110 / 130 / 150 / 170 + 50% AP
- `MinimumHealth` = 5% Current HP
- Valeurs : `BaseHeal` 90 / 110 / 130 / 150 / 170 · `PercentHealthCost` 0.1 · `MinimumPercentHealth` 0.05 · `PercentHealthCostRefund` 0.8 / 0.85 / 0.9 / 0.95 / 1

### E · Equinox
Creates a zone at a location that silences all enemies inside. When the zone expires, all enemies still inside are rooted.

**Infobulle** : Soraka creates a starfield that deals {{ totaldamage }} magic damage to champions. The field lingers for {{ rootdelay }} seconds, Silencing enemies inside. When the zone disappears, champions inside the zone are Rooted for {{ rootduration }} second(s) and take {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 19 / 18 / 17 / 16 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 925
- `TotalDamage` = 70 / 95 / 120 / 145 / 170 + 40% AP
- Valeurs : `BaseDamage` 70 / 95 / 120 / 145 / 170 · `RootDuration` 1 / 1.25 / 1.5 / 1.75 / 2 · `RootDelay` 1.5

### R · Wish
Soraka fills her allies with hope, instantly restoring health to herself and all allied champions.

**Infobulle** : Soraka calls upon divine powers, restoring {{ healingcalc }} Health to all allied champions, regardless of distance. Healing is increased to {{ ampedhealing }} on targets below 40% Health.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 150 / 135 / 120 s
- **Coût** : 100
- `HealingCalc` = 150 / 250 / 350 + 50% AP
- Valeurs : `BaseHeal` 150 / 250 / 350 · `HealingAmpForLowHealthAllies` 0.5

## Builds observés (haut niveau)
Source : 125 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

### Support : 125 parties · 50% de victoires
| Choix | Parties | Part | Victoires |
|---|---|---|---|
| 1er objet : [[Moonstone Renewer]] | 105 | 84% | 51% |
| 1er objet : [[Redemption]] | 9 | 7% | 44% |
| 1er objet : [[Mikael's Blessing]] | 6 | 5% | 33% |
| Core : [[Moonstone Renewer]] → [[Redemption]] → [[Dawncore]] | 8 | 6% | 62% |
| Core : [[Moonstone Renewer]] → [[Redemption]] → [[Locket of the Iron Solari]] | 3 | 2% | 33% |
| Core : [[Moonstone Renewer]] → [[Redemption]] → [[Mikael's Blessing]] | 2 | 2% | 100% |
| Bottes : [[Ionian Boots of Lucidity]] | 75 | 60% | 51% |
| Bottes : [[Boots of Swiftness]] | 34 | 27% | 59% |
| Bottes : [[Plated Steelcaps]] | 6 | 5% | 50% |
| Départ : [[Health Potion]] + [[Health Potion]] + [[Stealth Ward]] | 62 | 50% | 47% |
| Départ : [[Health Potion]] + [[Health Potion]] | 34 | 27% | 62% |
| Sorts : Flash + Heal | 119 | 95% | 50% |
| Sorts : Exhaust + Flash | 6 | 5% | 67% |
| Compétences : W>Q>E (QWEQWRWWWQRQ) | 106 | 85% | 49% |
| Compétences : W>E>Q (QWEWWRWEWERE) | 8 | 6% | 62% |
| Runes : [[Summon Aery]] · [[Manaflow Band]] · [[Transcendence]] · [[Scorch]] / [[Bone Plating]] · [[Revitalize]] · Adaptive Force, Adaptive Force, Health Scaling | 12 | 10% | 50% |
| Runes : [[Summon Aery]] · [[Axiom Arcanist]] · [[Transcendence]] · [[Gathering Storm]] / [[Bone Plating]] · [[Revitalize]] · Ability Haste, Move Speed, Health Scaling | 9 | 7% | 44% |

**Objets les plus achetés** : [[Moonstone Renewer]] 92% (50% V) · [[Redemption]] 32% (57% V) · [[Dawncore]] 28% (49% V) · [[Mikael's Blessing]] 14% (50% V) · [[Locket of the Iron Solari]] 7% (44% V) · [[Staff of Flowing Water]] 5% (33% V) · [[Knight's Vow]] 5% (17% V) · [[Ardent Censer]] 4% (40% V) · [[Echoes of Helia]] 3% (50% V) · [[Shurelya's Battlesong]] 2% (50% V)

**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :
- [[Mikael's Blessing]] si ≥ 3 AD ennemis : vs physical damage, 13 parties, 46% V, ×2.0 plus souvent
- [[Redemption]] si ≥ 2 assassins ennemis : vs burst, 25 parties, 60% V, ×1.7 plus souvent

**Face à (même poste)** : [[Lulu]] 38% (13) · [[Nami]] 50% (8) · [[Karma]] 62% (8) · [[Alistar]] 86% (7) · [[Thresh]] 14% (7) · [[Sona]] 50% (6) · [[Seraphine]] 67% (6) · [[Janna]] 40% (5) · [[Yuumi]] 100% (5) · [[Blitzcrank]] 25% (4)

## Conseils
**Avec :**
- Soraka is a powerful ally in battle, using her strong healing to keep the party moving forward.
- You can use Wish on your allies from across the map to save them from otherwise fatal events.
- Equinox can be used as a powerful zoning tool to keep enemies at bay.

**Contre :**
- Focus on attacking Soraka when she ever ventures to the frontline to heal her allies.
- Take advantage of Soraka's long cooldown on Equinox if she uses it to harass.
- It's easier to focus Soraka than the ally she is healing.
