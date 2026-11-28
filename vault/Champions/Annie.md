---
type: champion
id: Annie
key: 1
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 2
defense: 3
magic: 10
difficulty: 6
---
# Annie, the Dark Child

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 1449 apparitions : **96% de dégâts magiques**, soins 79/min, contrôle 1.1 s/min, encaisse 1133/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 560 | 96 |
| Régén PV | 5.5 | 0.55 |
| Mana | 418 | 25 |
| Régén ressource | 8 | 0.8 |
| Armure | 23 | 4 |
| RM | 30 | 1.3 |
| AD | 50 | 0 |
| Vitesse d'attaque | 0.61 | 1.36% |
| Portée | 625 | |
| Vitesse | 335 | |

## Passif · Pyromania
After casting 4 spells, Annie's next offensive spell will stun the target.

Annie begins the game and respawns with Pyromania available.

- `StunDuration` = ByCharLevelBreakpoints
- Valeurs : `MaxStacks` 4 · `StunBaseDuration` 1.25 · `StunDurationPerTier` 0.25

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Disintegrate
Annie hurls a Mana infused fireball, dealing damage and refunding the Mana cost if it destroys the target.

**Infobulle** : Annie hurls a fireball, dealing {{ totaldamage }} magic damage. If the target dies, Annie refunds the Mana cost and reduces the Cooldown by 50%.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 4 s
- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 625
- `TotalDamage` = 80 / 125 / 170 / 215 / 260 + 80% AP
- Valeurs : `BaseDamage` 80 / 125 / 170 / 215 / 260 · `APRatio` 0.8

### W · Incinerate
Annie casts a blazing cone of fire, dealing damage to all enemies in the area.

**Infobulle** : Annie projects a wave of fire, dealing {{ totaldamage }} magic damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 70 / 75 / 80 / 85 / 90
- **Portée** : 600
- `TotalDamage` = 70 / 110 / 150 / 190 / 230 + 80% AP
- Valeurs : `BaseDamage` 70 / 110 / 150 / 190 / 230 · `APRatio` 0.8

### E · Molten Shield
Grants Annie or an ally a shield, a burst of Move Speed, and damages enemies who strike her with attacks or spells.

**Infobulle** : Annie grants an ally champion {{ shieldblocktotal }} Shield for {{ shieldduration }} seconds and {{ movespeedcalc }} Decaying Move Speed for {{ movementspeedduration }} seconds. While the shield holds, enemies who hit the shielded ally with an Attack or Ability receive {{ damagereturn }} magic damage once per shield.

Tibbers always gains the effects of Molten Shield when summoned.{{ spellmodifierdescriptionappend }}

- **Coût** : 60 / 65 / 70 / 75 / 80
- **Portée** : 800
- `DamageReturn` = 25 / 35 / 45 / 55 / 65 + 40% AP
- `MoveSpeedCalc` = 0.2→0.5 (niv. 1→18)
- `ShieldBlockTotal` = 60 / 95 / 130 / 165 / 200 + 40% AP
- Valeurs : `ShieldDuration` 3 · `DamageReduction` 13 / 17 / 21 / 25 / 29 · `DamageReflection` 25 / 35 / 45 / 55 / 65 · `MovementSpeed` 0.15 / 0.2 / 0.25 / 0.3 / 0.35 · `MovementSpeedDuration` 1.5 · `ShieldAmount` 60 / 95 / 130 / 165 / 200 · `CastRangeGenerosity` 225

### R · Summon: Tibbers
Annie wills her bear Tibbers to life, dealing damage to units in the area. Tibbers can attack and also burns enemies that stand near him.

**Infobulle** : Passive: Annie gains {{ rpercentpenbuff*100 }}% Magic Penetration.

Annie summons her bear Tibbers, dealing {{ initialburstdamage }} magic damage. For the next {{ tibberslifetime }} seconds, Tibbers burns nearby enemies for {{ tibbersauradamage }} magic damage per second.

Tibbers becomes enraged when summoned, if Annie stuns an enemy champion, and if Annie dies. When enraged, Tibbers gains 275% Attack Speed and 100% Move Speed decaying over 3 seconds.

Recast: Manually issue orders to Tibbers.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 130 / 115 / 100 s
- **Coût** : 100
- **Portée** : 600
- `InitialBurstDamage` = 150 / 275 / 400 + 75% AP
- `TibbersAuraDamage` = 10 / 15 / 20 + 4% AP
- `TibbersAADamage` = 30 / 50 / 70 + 10% AP
- `TibbersTotalHP` = ProductOfSubParts + 50% AP + 150% bonus Current HP
- `TibbersTotalResists` = ByCharLevelBreakpoints
- Valeurs : `InitialDamage` 150 / 275 / 400 · `AuraDamage` 10 / 15 / 20 · `TibbersAttackDamage` 30 / 50 / 70 · `TibbersAttackSpeedDecay` -0.1 · `TibbersAttackAPRatio` 0.1 · `MovespeedBurst` 1 · `EnrageDuration` 3 · `AvengerEnrageDuration` 10 · `TibbersLifetime` 45 · `TibbersBonusMS` 0 / 25 / 50 · `TibbersModeSpecificHPMod` 1 · `RPercentPenBuff` 0.1 / 0.15 / 0.2

## Builds observés (haut niveau)
Source : 1096 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Annie Mid]] : 845 parties · 54% de victoires · 1er objet [[Malignance]]
- [[Annie Support]] : 166 parties · 51% de victoires · 1er objet [[Malignance]]
- [[Annie Top]] : 67 parties · 51% de victoires · 1er objet [[Malignance]]
- [[Annie ADC]] : 18 parties · 78% de victoires · 1er objet [[Malignance]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Storing a stun for use with her ultimate can turn the tide of a team fight.
- Striking killing blows on minions with Disintegrate enables Annie to farm extremely well early in the game.
- Molten Shield is a good spell to cast to work up to Annie's stun, so sometimes it's beneficial to grab at least 1 rank in it early.

**Contre :**
- Annie's summoned bear, Tibbers, burns opposing units around himself. Try to keep your distance from him after he's been summoned.
- Summoner Smite can be used to help take down Tibbers.
- Keep an eye out for a white, swirling power around Annie. It means she's ready to unleash her stun.
