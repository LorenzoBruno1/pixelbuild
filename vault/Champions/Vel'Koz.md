---
type: champion
id: Velkoz
key: 161
patch: "16.23.1"
classes: [Mage, Support]
profile: [AP]
resource: Mana
attack: 2
defense: 2
magic: 10
difficulty: 8
---
# Vel'Koz, the Eye of the Void

Classes : [[Classe Mage]] · [[Classe Support]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 446 apparitions : **97% de dégâts magiques**, soins 91/min, contrôle 1.0 s/min, encaisse 942/min.
Profils : [[Profil AP]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 102 |
| Régén PV | 5.5 | 0.55 |
| Mana | 469 | 21 |
| Régén ressource | 8 | 0.8 |
| Armure | 22 | 4.7 |
| RM | 30 | 1.3 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.643 | 1.59% |
| Portée | 525 | |
| Vitesse | 340 | |

## Passif · Organic Deconstruction
Vel'Koz's abilities apply Organic Deconstruction to enemies on hit. If 3 stacks are accumulated, the enemy will take a burst of true damage.

- `TotalDamage` = 65% AP + 35→205 (niv. 1→18)
- Valeurs : `Duration` 7 · `MaxStacks` 3

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Plasma Fission
Vel'Koz shoots a bolt of plasma that splits in two on reactivation or upon hitting an enemy. The bolt slows and damages on hit.

**Infobulle** : Vel'Koz shoots a plasma bolt that deals {{ totaldamage }} magic damage and Slows by {{ slowamount*100 }}% decaying over {{ slowduration }} second(s). At the end of its range, on hitting a target, or on Recasting, the bolt splits and fires two new bolts at a 90 degree angle.

Killing a unit with this restores {{ tooltipmanarefund }} Mana.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 7 s
- **Coût** : 40 / 45 / 50 / 55 / 60
- **Portée** : 1050
- `TotalDamage` = 80 / 120 / 160 / 200 / 240 + 90% AP
- Valeurs : `PassiveStacksToAdd` 1 · `BaseDamage` 80 / 120 / 160 / 200 / 240 · `SlowAmount` 0.7 · `SlowDuration` 1 / 1.4 / 1.8 / 2.2 / 2.6 · `SplitTelegraphTime` 0.25 · `ManaRefund` 0.5 · `TooltipManaRefund` 20 / 22.5 / 25 / 27.5 / 30

### W · Void Rift
Vel'Koz opens a rift to the void that deals an initial burst of damage, then explodes for a second burst of damage after a delay.

**Infobulle** : Vel'Koz opens a rift to the void, dealing {{ initialdamage }} magic damage. The rift then erupts, dealing {{ secondarydamage }} magic damage.

This Ability has 2 charges ({{ ammorechargetime }} second refresh).{{ spellmodifierdescriptionappend }}

- **Cooldown** : 1.5 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 1050
- `InitialDamage` = 30 / 50 / 70 / 90 / 110 + 20% AP
- `SecondaryDamage` = 45 / 75 / 105 / 135 / 165 + 25% AP
- Valeurs : `PassiveStacksToAdd` 1 · `BaseInitialDamage` 30 / 50 / 70 / 90 / 110 · `BaseSecondaryDamage` 45 / 75 / 105 / 135 / 165

### E · Tectonic Disruption
Vel'Koz causes an area to explode, knocking up enemies, and knocking close enemies slightly away.

**Infobulle** : Vel'Koz disrupts a nearby area, causing it to explode, Knocking Up for {{ stunduration }} seconds and dealing {{ totaldamage }} magic damage. Enemies close to Vel'Koz will be Knocked Back instead of Knocked Up.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 12 / 11.5 / 11 / 10.5 / 10 s
- **Coût** : 50 / 55 / 60 / 65 / 70
- **Portée** : 810
- `TotalDamage` = 70 / 100 / 130 / 160 / 190 + 30% AP
- Valeurs : `PassiveStacksToAdd` 1 · `BaseDamage` 70 / 100 / 130 / 160 / 190 · `StunDuration` 0.75 · `MoveDistance` 225 · `APRatio` 0.3 · `MaxDetonationTime` 0.55 · `MinDetonationTime` 0.25

### R · Life Form Disintegration Ray
Vel'Koz unleashes a channelled beam that follows the cursor for 2.5 seconds that deals magic damage. Organic Deconstruction Researches enemy champions causing them to take true damage instead.

**Infobulle** : Vel'Koz channels a ray of energy that follows the cursor, dealing a total of {{ totaldamage }} magic damage over 2.5 seconds and Slowing by {{ e3 }}%. Deals true damage instead to enemies recently damaged by Organic Deconstruction.

Enemies gain stacks of Deconstruction periodically while in the beam.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 1575
- `TotalDamage` = EffectValue + 125% AP
- Valeurs : `PassiveStacksToAddPerTick` 1

## Builds observés (haut niveau)
Source : 299 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Vel'Koz Support]] : 115 parties · 45% de victoires · 1er objet [[Luden's Echo]]
- [[Vel'Koz ADC]] : 112 parties · 55% de victoires · 1er objet [[Blackfire Torch]]
- [[Vel'Koz Mid]] : 59 parties · 52% de victoires · 1er objet [[Blackfire Torch]]
- [[Vel'Koz Top]] : 13 parties · 8% de victoires · 1er objet [[Blackfire Torch]] ⚠️ petit échantillon

## Conseils
**Avec :**
- When laning, use Void Rift to kill minions while building stacks of Organic Deconstruction on your opponent. You can then follow up with your other abilities.
- Shooting Plasma Fission diagonally and splitting at maximum range allows you to hit opponents that are out of the range of the initial missile, but is more challenging to pull off.
- Be very careful about when to use Life Form Disintegration Ray. Many champions have abilities that can interrupt the spell.

**Contre :**
- Vel'Koz is very dangerous if left alone in a fight. Try to focus him down early.
- Vel'Koz has fairly low mobility and is vulnerable to ganks.
- Life Form Disintegration Ray can be interrupted by stuns, silences and knockups.
