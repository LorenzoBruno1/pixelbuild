---
type: champion
id: Yunara
key: 804
patch: "16.23.1"
classes: [Marksman]
profile: [AD]
resource: Mana
attack: 9
defense: 2
magic: 0
difficulty: 4
---
# Yunara, the Unbroken Faith

Classes : [[Classe Marksman]] · Patch : [[Patch 26.23]]

## Profil mesuré en partie
Mesuré sur 4839 apparitions : **33% de dégâts magiques**, soins 198/min, contrôle 0.3 s/min, encaisse 1221/min.
Profils : [[Profil AD]]

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | 590 | 110 |
| Régén PV | 4 | 0.55 |
| Mana | 275 | 45 |
| Régén ressource | 7.5 | 0.75 |
| Armure | 25 | 4.4 |
| RM | 33 | 1.1 |
| AD | 55 | 0 |
| Vitesse d'attaque | 0.65 | 2% |
| Portée | 575 | |
| Vitesse | 325 | |

## Passif · Vow of the First Lands
Yunara's Critical Strikes deal bonus magic damage.

- **Cooldown** : 0 s
- **Portée** : 0
- `Calc_Damage_Amp` = 0.1 + 0.1% AP

## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{ noms }}` de l'infobulle renvoient aux formules._

### Q · Cultivation of Spirit
Yunara gains Attack Speed, bonus damage On-Hit, and her Attacks spread to nearby enemies.

**Infobulle** : Passive: Yunara deal {{ calc_passive_damage }} magic damage %i:OnHit% On-Hit and attacking grants {{ resource_nonchampion }} Unleash ({{ resource_champion }} Unleash for champions).

Active: Yunara consumes {{ resource_max }} Unleash and for {{ buff_duration }} seconds gains {{ calc_attack_speed }} Attack Speed and deals an additional {{ calc_damage }} magic damage %i:OnHit% On-Hit. During this time, her Attacks spread to nearby enemies dealing them {{ calc_damage_spread }} physical damage.

Transcendent State: This Ability is instantly activated for {{ spell.yunarar:buff_duration }} seconds.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 0 s
- **Coût** : 30
- **Portée** : 0
- `Calc_Passive_Damage` = 3 / 8 / 13 / 18 / 23 + 20% AP
- `Calc_Attack_Speed` = 0.2 / 0.3 / 0.4 / 0.5 / 0.6
- `Calc_Damage` = 3 / 8 / 13 / 18 / 23 + 20% AP
- `Calc_Damage_Spread` = 30% AD
- `Calc_Minion_Execute_Threshold` = 0.3
- `Calc_Minion_Execute_Amp` = 2.5
- Valeurs : `Resource_Max` 8 · `Resource_Champion` 2 · `Resource_Nonchampion` 1 · `Resource_Loss` 1 · `Resource_Loss_Interval` 0.5 · `Resource_Duration` 6 · `Buff_Duration` 5 · `Spread_Radius` 300 · `Spread_AD_Ratio` 0.3 · `Spread_Lifesteal_Efficacy` 1 · `Spread_Onhit_Efficacy` 0.3 · `Attack_Speed` 0.2 / 0.3 / 0.4 / 0.5 / 0.6 · `Damage` 3 / 8 / 13 / 18 / 23 · `Damage_Passive` 3 / 8 / 13 / 18 / 23

### W · Arc of Judgment | Arc of Ruin
Yunara fires a spinning prayer bead that deals damage and slows enemies. While in her Transcendent State she instead fires off a laser that deals damage and slows enemies.

**Infobulle** : Yunara lets rip a prayer bead that deals {{ calc_damage_initial }} magic damage and Slows by {{ calc_slow }} decaying over {{ slow_duration }} seconds. It deals an additional {{ calc_damage_per_second }} magic damage per second.

Transcendent State - Arc of Ruin: Yunara fires a laser that deals {{ spell.yunarar:calc_rw_damage }} magic damage and Slows by {{ spell.yunarar:calc_rw_slow_amount }} decaying over {{ spell.yunarar:rw_slow_duration }} second.{{ spellmodifierdescriptionappend }}

- **Coût** : 60
- **Portée** : 1150
- `Calc_Damage_Initial` = 55 / 95 / 135 / 175 / 215 + 85% bonus AD + 50% AP
- `Calc_Slow` = 0.99
- `Calc_Minion_Damage_Mod` = ByCharLevelBreakpoints
- Valeurs : `Cast_Time_Base` 0.45 · `Cast_Time_Min` 0.225 · `Cast_Time_Attack_Speed_Cap` 100 · `Cast_Time_Base_Empowered` 0.6 · `Cast_Time_Min_Empowered` 0.45 · `Cast_Time_Attack_Speed_Cap_Empowered` 100 · `Linger_Duration` 1 · `Damage` 55 / 95 / 135 / 175 / 215 · `ADRatio` 0.85 · `APRatio` 0.5 · `DPS_Modifier` 0.6 · `Slow_Duration` 1.5 · `Slow_Amount` 0.99 · `Minion_Execute_Tick_Count` 6

### E · Kanmei's Steps | Untouchable Shadow
Yunara gains Move Speed and becomes Ghosted. While in her Transcendent State she instead dashes in a direction.

**Infobulle** : Yunara gains {{ calc_move_speed }} Move Speed, increased to {{ calc_move_speed_enhanced }} Move Speed when moving toward an enemy champion, for {{ buff_duration }} seconds.

Transcendent State - Untouchable Shadow: Yunara dashes in a direction.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 9 s
- **Coût** : 40
- **Portée** : 0
- `Calc_Move_Speed` = 0.3 / 0.35 / 0.4 / 0.45 / 0.5
- Valeurs : `Buff_Duration` 1.5 · `Move_Speed` 0.3 / 0.35 / 0.4 / 0.45 / 0.5 · `Move_Speed_Modifier` 1.5

### R · Transcend One's Self
Yunara enters a Transcendent State that upgrades her basic Abilities.

**Infobulle** : Yunara enters a Transcendent State for {{ buff_duration }} seconds upgrading her basic Abilities for the duration.{{ spellmodifierdescriptionappend }}

- **Cooldown** : 100 / 90 / 80 s
- **Coût** : 100
- **Portée** : 0
- `Calc_RW_Damage` = 160 / 320 / 480 + 120% bonus AD + 75% AP
- `Calc_RW_Slow_Amount` = 0.99
- `{42964db5}` = 1350 / 1500 / 1650
- `Calc_RW_Cooldown_Reduction` = 0.8
- Valeurs : `Buff_Duration` 15 · `RW_Damage_Base` 160 / 320 / 480 · `RW_ADRatio` 1.2 · `RW_APRatio` 0.75 · `RW_Slow_Duration` 1 · `RW_Slow_Amount` 0.99 · `RE_Dash_Speed` 1350 / 1500 / 1650 · `RW_CDR` 0.8

## Builds observés (haut niveau)
Source : 3301 parties Maître+ (patchs 16.17, 16.18, 16.19, 16.20, 16.21, 16.22, 16.23), patch de référence 16.23.

- [[Yunara ADC]] : 3301 parties · 50% de victoires · 1er objet [[Kraken Slayer]]

## Conseils
**Avec :**
-

**Contre :**
-
