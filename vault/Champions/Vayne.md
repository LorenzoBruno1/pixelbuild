---
type: champion
id: Vayne
key: 67
patch: "16.23.1"
classes: [Marksman, Assassin]
profile: [AD, Assassin]
resource: Mana
attack: 10
defense: 1
magic: 1
difficulty: 8
---
# Vayne, the Night Hunter

Classes : [[Classe Marksman]] · [[Classe Assassin]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 367 apparitions : **4% de dégâts magiques**, soins 200/min, contrôle 0.4 s/min, encaisse 1248/min.
Profils : [[Profil AD]] · [[Profil Assassin]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 580 | 98 |
| Régén PV | 5.5 | 0.4 |
| Mana | 232 | 35 |
| Régén ressource | 7 | 0.4 |
| Armure | 23 | 4.6 |
| RM | 33 | 1.1 |
| AD | 60 | 0 |
| Vitesse d'attaque | 0.658 | 2.8% |
| Portée | 550 | |
| Vitesse | 330 | |

## Passif · Night Hunter
Vayne ruthlessly hunts evil-doers, gaining Move Speed when moving toward nearby enemy champions.

- **Portée** : 2000
- Valeurs : `MovementSpeed` 30 · `Range` 2000

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Tumble
Vayne tumbles, maneuvering to carefully place her next shot. Her next attack deals bonus damage.

**Infobulle** : Vayne rolls a short distance, and deals an additional {{ adratiobonus }} physical damage on her next Attack.

This Ability triggers spell effects upon dealing damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 6 / 5 / 4 / 3 / 2 s
- **Coût** : 30
- **Portée** : 300
- `ADRatioBonus` = 75% / 85% / 95% / 105% / 115% AD + 50% AP
- Valeurs : `TotalADRatio` 0.75 / 0.85 / 0.95 / 1.05 / 1.15 · `Duration` 3 · `APRatio` 0.5

### W · Silver Bolts
Vayne tips her bolts with a rare metal, toxic to evil things. The third consecutive attack or ability against the same target deals a percentage of the target's max health as bonus true damage.

**Infobulle** : Passive: Every third consecutive Attack or Ability against an enemy deals an additional {{ totaldamage }} max Health true damage.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Portée** : 750
- `TotalDamage` = 0.04 / 0.055 / 0.07 / 0.085 / 0.1
- Valeurs : `MaxHealthRatio` 0.04 / 0.055 / 0.07 / 0.085 / 0.1 · `DamageFloor` 40 / 55 / 70 / 85 / 100 · `DamageVsMonsters` 140 / 155 / 170 / 185 / 200 · `DebuffDuration` 3.5

### E · Condemn
Vayne draws a heavy crossbow from her back, and fires a huge bolt at her target, knocking them back and dealing damage. If they collide with terrain, they are impaled, dealing bonus damage and stunning them.

**Infobulle** : Vayne fires a bolt that Knocks Back and deals {{ totaldamage }} physical damage. If the target collides with terrain, they take {{ empowereddamagett }} bonus physical damage and become Stunned for {{ stunduration }} seconds. {{ spellmodifierdescriptionappend }}

- **Cooldown** : 20 / 18 / 16 / 14 / 12 s
- **Coût** : 90
- **Portée** : 550
- `TotalDamage` = 50 / 85 / 120 / 155 / 190 + 50% bonus AD
- Valeurs : `Damage` 50 / 85 / 120 / 155 / 190 · `StunDamage` 1.5 · `StunDuration` 1.5 · `KnockbackDistance` 475

### R · Final Hour
Readying herself for an epic confrontation, Vayne gains increased Attack Damage, Invisibility during Tumble, reduced Tumble cooldown, and more bonus Move Speed from Night Hunter

**Infobulle** : Vayne gains {{ bonusattackdamage }} Attack Damage for {{ baseduration }} seconds, extended by {{ durationtoadd }} seconds whenever a champion damaged by Vayne dies within {{ damagedmarkerduration }} seconds. Additionally, during the duration:Night Hunter instead grants {{ movementspeed }} Move Speed.The Cooldown of Tumble is reduced by {{ tumblecdreduction }}%, and grants Invisibility for {{ tumblestealthduration }} second.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 85 / 70 s
- **Coût** : 80
- **Portée** : 1
- Valeurs : `BonusAttackDamage` 35 / 50 / 65 · `BaseDuration` 8 / 10 / 12 · `TumbleStealthDuration` 1 · `MovementSpeed` 90 · `DurationToAdd` 4 · `DamagedMarkerDuration` 3 · `TumbleCDReduction` 30 / 40 / 50

## Builds observés (haut niveau)
Source : 256 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Vayne Top]] : 110 parties · 58% de victoires · 1er objet [[Experimental Hexplate]]
- [[Vayne ADC]] : 103 parties · 50% de victoires · 1er objet [[Kraken Slayer]]
- [[Vayne Jungle]] : 27 parties · 63% de victoires · 1er objet [[Umbral Glaive]] ⚠️ petit échantillon
- [[Vayne Mid]] : 16 parties · 81% de victoires · 1er objet [[Essence Reaver]] ⚠️ petit échantillon

## Conseils
**Avec :**
- Tumble has many uses, but it cannot pass over walls.
- Condemn can be used to both pin targets to walls to ensure a kill, or to escape a pursuer.
- Don't go in first to a large teamfight. Wait for your teammates to initiate.

**Contre :**
- Vayne is fragile - turn the pressure up on her and she will be forced to play cautiously.
- Deny Vayne the opportunity to pin you against walls.
