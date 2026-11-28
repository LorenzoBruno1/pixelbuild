---
type: champion
id: Kayle
key: 10
patch: "16.23.1"
classes: [Marksman, Mage]
profile: [AP, Healer]
resource: Mana
attack: 6
defense: 6
magic: 7
difficulty: 7
---
# Kayle, the Righteous

Classes : [[Classe Marksman]] · [[Classe Mage]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1607 apparitions : **73% de dégâts magiques**, soins 399/min, contrôle 0.3 s/min, encaisse 1295/min.
Profils : [[Profil AP]] · [[Profil Healer]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 670 | 92 |
| Régén PV | 5 | 0.5 |
| Mana | 330 | 50 |
| Régén ressource | 8 | 0.8 |
| Armure | 26 | 4.2 |
| RM | 22 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.625 | 1.5% |
| Portée | 175 | |
| Vitesse | 335 | |

## Passif · Divine Ascent
Kayle's attacks are empowered by the heavens as she levels up and spends skill points. Her wings are lit aflame as she progressively gains Attack Speed, Move Speed, Attack Range, and waves of fire on her attacks.

- **Cooldown** : 0 s
- **Portée** : 0
- `EnrageTotalASPerStack` = 6
- `PassiveWaveDamage` = ByCharLevelBreakpoints + 25% AP + 10% bonus AD
- Valeurs : `LevelForPassiveRank0` 1 · `LevelForPassiveRank1` 6 · `LevelForPassiveRank2` 11 · `LevelForPassiveRank3` 16 · `UpgradedAttackRange` 525 · `FinalAttackRange` 625 · `MSTowardsEnemy` 0.1 · `MSTowardsEnemyRadius` 2000 · `EnrageMaxStacks` 5 · `EnrageDuration` 5 · `EnrageASPerStack` 6 · `PassiveWaveAPRatio` 0.25 · `PassiveWaveBonusADRatio` 0.1

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Radiant Blast
Kayle conjures a portal, summoning a celestial sword that pierces through enemies, slowing, damaging, and reducing the resistances of all hit.

**Infobulle** : Kayle fires a celestial sword that stops on the first enemy hit, dealing {{ totaldamage }} magic damage, Slowing by {{ slowpercent }}% for {{ slowduration }} seconds, and removing {{ shredpercent }}% Armor and Magic Resist for {{ shredduration }} seconds from the target and enemies behind them.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Coût** : 60 / 70 / 80 / 90 / 100
- **Portée** : 900
- `TotalDamage` = 60 / 90 / 120 / 150 / 180 + 50% AP + 60% bonus AD
- Valeurs : `ManaRefundPercent` 0.5 · `CastDelay` 0.25 · `Damage` 60 / 90 / 120 / 150 / 180 · `SlowPercent` 25 / 30 / 35 / 40 / 45 · `SlowDuration` 2 · `ShredPercent` 15 · `ShredDuration` 4 · `ExplosionLeftRightDist` 150 · `ExplosionLeftRightWidth` 125 · `ExplosionForwardDist` 400 · `ExplosionBackwardDist` 100 · `ExplosionForwardBackWidth` 90 · `ExplosionCenterAoERadius` 100 · `ExplosionForwardOffset` 100

### W · Celestial Blessing
Blessed by the divine, Kayle heals and grants Move Speed to herself and the nearest ally.

**Infobulle** : Kayle infuses herself and an allied champion with light, restoring {{ totalheal }} Health and granting {{ totalhaste }} Move Speed for {{ hasteduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 15 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 900
- `TotalHeal` = 55 / 80 / 105 / 130 / 155 + 25% AP
- `TotalHaste` = 0.24 / 0.28 / 0.32 / 0.36 / 0.4 + 0.08% AP
- Valeurs : `Heal` 55 / 80 / 105 / 130 / 155 · `Haste` 0.24 / 0.28 / 0.32 / 0.36 / 0.4 · `HasteDuration` 2

### E · Starfire Spellblade
Passive: Kayle's celestial sword, Virtue, deals bonus magic damage to enemies she attacks.

Active: Kayle's next attack smites her target with celestial fire, dealing bonus damage proportionate to their missing health.

**Infobulle** : Passive: Attacks deal an additional {{ epassivetotaldamage }} magic damage.

Active: Kayle's next attack becomes ranged and deals an additional {{ activetotalexecutedamage }} missing Health magic damage. This attack upgrades when Kayle reaches Level {{ spell.kaylepassive:levelforpassiverank2 }}, causing it to explode when it hits the target, dealing damage to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 8 / 7.5 / 7 / 6.5 / 6 s
- **Portée** : 550
- `{266027bf}` = 100% AD
- `EPassiveTotalDamage` = 15 / 20 / 25 / 30 / 35 + 20% AP + 10% bonus AD
- `ActiveTotalExecuteDamage` = 8 / 8.5 / 9 / 9.5 / 10 + 1.5% AP
- Valeurs : `PassiveDamage` 15 / 20 / 25 / 30 / 35 · `ActiveExecutePercent` 8 / 8.5 / 9 / 9.5 / 10 · `MaxExecuteVsMonsters` 400 · `ExplosionRadius` 350 · `BuffDuration` 5 · `PassiveAPRatio` 0.2 · `PassiveBonusADRatio` 0.1

### R · Divine Judgment
Kayle makes an ally invulnerable and calls upon former Aspects of Justice to purify the area around her target with a holy rain of swords.

**Infobulle** : Kayle makes an allied champion Invulnerable for {{ invulnduration }} seconds and then purifies the area around them, dealing {{ totaldamage }} magic damage to nearby enemies.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 160 / 120 / 80 s
- **Coût** : 100 / 50 / 0
- **Portée** : 900
- `TotalDamage` = 200 / 300 / 400 + 70% AP + 100% bonus AD
- Valeurs : `Damage` 200 / 300 / 400 · `InvulnDuration` 2.5 · `AoERadius` 675 / 675 / 775

## Builds observés (haut niveau)
Source : 1182 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Kayle Top]] : 792 parties · 54% de victoires · 1er objet [[Nashor's Tooth]]
- [[Kayle Mid]] : 257 parties · 56% de victoires · 1er objet [[Nashor's Tooth]]
- [[Kayle Support]] : 109 parties · 52% de victoires · 1er objet [[Ardent Censer]]
- [[Kayle Jungle]] : 14 parties · 64% de victoires · 1er objet [[Nashor's Tooth]] ⚠️ petit échantillon
- [[Kayle ADC]] : 10 parties · 80% de victoires · 1er objet [[Nashor's Tooth]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Using Divine Judgment on a high-DPS ally can turn the tides of battle by giving your ally free reign to attack. 
- Kayle's attacks become incredibly powerful once she gains attack range from Divine Ascent. Play safe until then. 
- Kayle benefits greatly from Attack Damage and Ability Power, making hybrid items like Nashor's Tooth and Hextech Gunblade very effective on her.

**Contre :**
- Divine Judgment only grants Kayle or her allies immunity to damage. Slows and stuns can still be applied, so trap them if they're being overzealous.
- Kayle is usually a fragile target. If you see her ultimate cast on an ally, switch to attacking her.
- Kayle starts the game as a weaker melee champion. Try to put her behind before she ascends to her ranged form.
