---
type: champion
id: Tryndamere
key: 23
patch: "16.23.1"
classes: [Fighter, Assassin]
profile: [AD, Healer, Tank, Assassin]
resource: Fury
attack: 10
defense: 5
magic: 2
difficulty: 5
---
# Tryndamere, the Barbarian King

Classes : [[Classe Fighter]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 2420 apparitions : **1% de dégâts magiques**, soins 555/min, contrôle 0.5 s/min, encaisse 2448/min.
Profils : [[Profil AD]] · [[Profil Healer]] · [[Profil Tank]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 696 | 108 |
| Régén PV | 8.5 | 0.9 |
| Fury | 100 | 0 |
| Régén ressource | 0 | 0 |
| Armure | 33 | 4.8 |
| RM | 32 | 2.05 |
| AD | 66 | 0 |
| Vitesse d'attaque | 0.67 | 3.4% |
| Portée | 175 | |
| Vitesse | 345 | |

## Passif · Battle Fury
Tryndamere gains Fury for each attack, critical strike, and killing blow he makes. Fury passively increases his Critical Strike Chance and can be consumed with his Bloodlust spell.

- `PassiveCritConversionTooltip` = 0.5
- `{dc63b617}` = ByCharLevelBreakpoints
- Valeurs : `CherryFuryModifier` 1.5

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Bloodlust
Tryndamere thrives on the thrills of combat, increasing his Attack Damage as he is more and more wounded. He can cast Bloodlust to consume his Fury and heal himself.

**Infobulle** : Passive: Tryndamere thirsts for blood, gaining up to {{ maximumbonusad }} Attack Damage based on his missing Health.

Active: Tryndamere consumes his Fury, restoring {{ baseheal }} plus {{ healperfury }} Health per Fury (max: {{ maximumheal }}). {{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 s
- `BaseHeal` = 30 / 40 / 50 / 60 / 70 + 30% AP
- `HealPerFury` = 0.5 / 0.95 / 1.4 / 1.85 / 2.3 + 1.2% AP
- `MaximumHeal` = 30 / 40 / 50 / 60 / 70 + 30% AP + ProductOfSubParts
- Valeurs : `BaseHealing` 30 / 40 / 50 / 60 / 70 · `BonusHealPerFury` 0.5 / 0.95 / 1.4 / 1.85 / 2.3 · `APRatio` 0.3 · `APRatioPerFury` 0.012 · `MaximumBonusAD` 20 / 35 / 50 / 65 / 80 · `RemainingHealthThreshold` 0.1

### W · Mocking Shout
Tryndamere lets out an insulting cry, decreasing surrounding champions' Attack Damage. Enemies with their backs turned to Tryndamere also have their Move Speed reduced.

**Infobulle** : Tryndamere hurls insults, reducing champions' Attack Damage by {{ adreduction*-1 }} for {{ reductionduration }} seconds and Slowing by {{ slowpotency*-100 }}% while cowering from him for {{ slowduration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 14 s
- **Portée** : 850
- Valeurs : `ADReduction` -20 / -35 / -50 / -65 / -80 · `SlowPotency` -0.3 / -0.35 / -0.4 / -0.45 / -0.5 · `ReductionDuration` 4 · `SlowDuration` 3.25

### E · Spinning Slash
Tryndamere slices toward a target unit, dealing damage to enemies in his path.

**Infobulle** : Tryndamere spins through his enemies, dealing {{ totaldamage }} physical damage and generating {{ nonchampfurygain }} Fury per enemy hit, increased to {{ champfurygain }} Fury against enemy champions.

This Ability's Cooldown is reduced by {{ nonchampcdrefund }} seconds when Tryndamere critically strikes, and reduced by {{ champcdrefund }} seconds when critically striking a champion.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11 / 10 / 9 / 8 s
- **Portée** : 650
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 100% bonus AD + 80% AP
- Valeurs : `Damage` 80 / 120 / 160 / 200 / 240 · `ADRatio` 1 · `APRatio` 0.8 · `NonChampCDRefund` 0.75 · `ChampCDRefund` 1.5 · `NonChampFuryGain` 2 · `ChampFuryGain` 5 · `DamageAoE` 225

### R · Undying Rage
Tryndamere's lust for battle becomes so strong that he is unable to die, no matter how wounded he becomes.

**Infobulle** : Tryndamere becomes completely immune to death for {{ tryndrduration }} seconds, refusing to be reduced below {{ tryndrminhealth }} Health, and instantly gains {{ tryndrfurygain }} Fury.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 120 / 100 / 80 s
- Valeurs : `TryndRFuryGain` 50 / 75 / 100 · `TryndRMinHealth` 30 / 50 / 70 · `TryndRDuration` 5

## Builds observés (haut niveau)
Source : 1433 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Tryndamere Top]] : 1078 parties · 49% de victoires · 1er objet [[Ravenous Hydra]]
- [[Tryndamere Jungle]] : 225 parties · 48% de victoires · 1er objet [[Kraken Slayer]]
- [[Tryndamere Mid]] : 130 parties · 50% de victoires · 1er objet [[Ravenous Hydra]]

## Conseils
**Avec :**
- Delaying the activation of Undying Rage is a very effective way to make an enemy champion over-commit to trying to kill you.
- Bloodlust is an excellent way to heal Tryndamere. Try not to let it fade off before you activate it.
- If the enemy is stacking Armor, try building items like Last Whisper or Youmuu's Ghostblade.

**Contre :**
- Try harassing Tryndamere early so he can't kill minions and heal with Bloodlust.
- Remember, Tryndamere can only slow you if you are facing away from him.
- Most of Tryndamere's damage is physical. If he's getting too strong, consider buying a Thornmail.
