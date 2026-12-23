// Named effects applied by Factors and by the two native Companion projectiles.
// null icons indicate tracked effects without a separate buff icon.
window.WIKI_STATUSES = {
  poison:{en:'Poisoned',ja:'毒',icon:'vanilla_20.png',kind:'debuff',desc:'Deals damage over time.',descJa:'効果が続いている間、継続ダメージを受ける。'},
  fire:{en:'On Fire!',ja:'炎上',icon:'vanilla_24.png',kind:'debuff',desc:'Deals damage over time.',descJa:'効果が続いている間、継続ダメージを受ける。'},
  frostburn:{en:'Frostburn',ja:'凍傷',icon:'vanilla_44.png',kind:'debuff',desc:'Deals damage over time.',descJa:'効果が続いている間、継続ダメージを受ける。'},
  hellfire:{en:'Hellfire',ja:'地獄の炎',icon:'vanilla_323.png',kind:'debuff',desc:'A powerful burning effect; deals damage over time.',descJa:'激しい炎により、付与された対象は継続ダメージを受ける。'},
  shadowflame:{en:'Shadowflame',ja:'シャドウフレイム',icon:'vanilla_153.png',kind:'debuff',desc:'Deals damage over time.',descJa:'効果が続いている間、継続ダメージを受ける。'},
  bleeding:{en:'Bleeding',ja:'出血',icon:'vanilla_30.png',kind:'debuff',desc:'Prevents natural regeneration; Blood Tears also gives its enemy version periodic damage.',descJa:'自然回復が止まる。Blood Tearsで敵に付く出血は、さらに一定間隔でダメージを与える。'},
  wet:{en:'Wet',ja:'濡れ',icon:'vanilla_103.png',kind:'debuff',desc:'Marks the target as wet and interacts with effects such as Squid Ink and Frost Step.',descJa:'対象が濡れた状態になる。Squid InkやFrost Stepなどは濡れの有無によって効果が変わる。'},
  oiled:{en:'Oiled',ja:'油まみれ',icon:'vanilla_204.png',kind:'debuff',desc:'Makes a target more vulnerable to compatible fire effects.',descJa:'付与された対象には、一部の炎の効果がより強く作用する。'},
  slimed:{en:'Slimed',ja:'スライムまみれ',icon:'vanilla_137.png',kind:'debuff',desc:'A sticky debuff that slows movement; Squid Ink can add a further slow.',descJa:'粘液で対象の移動速度が落ちる。Squid Inkが加わると、さらに遅くなる場合がある。'},
  confused:{en:'Confused',ja:'混乱',icon:'vanilla_31.png',kind:'debuff',desc:'Disorients susceptible targets; immune enemies are unaffected.',descJa:'耐性のない対象を混乱させる。'},
  stinky:{en:'Stinky',ja:'悪臭',icon:'vanilla_120.png',kind:'debuff',desc:'A Terraria debuff that surrounds the target with a stink effect.',descJa:'Terrariaのデバフ。付与された対象の周りに悪臭の演出が出る。'},
  acid_venom:{en:'Acid Venom',ja:'猛毒',icon:'vanilla_70.png',kind:'debuff',desc:'Deals damage over time.',descJa:'効果が続いている間、継続ダメージを受ける。'},
  sand_slow:{en:'Sand Dust Slow',ja:'Sand Dust Slow',icon:null,kind:'debuff',desc:'Reduces movement speed; the amount and duration depend on Sand Dust.',descJa:'移動速度が落ちる。どれだけ遅くなるか、何秒続くかはSand Dustの効果で決まる。'},
  flash:{en:'Flash',ja:'Flash',icon:'flash_debuff_icon.png',kind:'debuff',desc:'May deflect newly fired hostile projectiles; contact damage is unchanged.',descJa:'敵が撃ったばかりの飛び道具は軌道がそれる場合がある。接触ダメージには影響しない。'},
  cry:{en:'Cry',ja:'Cry',icon:'cry_debuff_icon.png',kind:'debuff',desc:'Blocks natural regeneration and Blood Tears healing; supported damage-over-time pulses gain 1 damage.',descJa:'自然回復とBlood Tearsの回復が止まる。対応する継続ダメージには、発生1回につき1ダメージが加わる。'},
  blood_moisture:{en:'Blood Tears Moisture',ja:'Blood Tears Moisture',icon:'vanilla_103.png',kind:'buff',desc:'Restores 1 HP each second; Cry pauses this healing.',descJa:'毎秒1HPが戻る。Cryがかかっている間はこの回復が止まる。'},
  moisture:{en:'Moisture',ja:'Moisture',icon:'moisture_buff_icon.png',kind:'buff',desc:'Grants natural regeneration and interacts with Bubble Shield; it does not prevent burns.',descJa:'自然回復が加わり、Bubble Shieldの効果にも関わる。燃焼を防ぐ効果はない。'},
  natural_poison:{en:'Natural Poison',ja:'Natural Poison',icon:'natural_poison_debuff_icon.png',kind:'debuff',desc:'Deals periodic defense-ignoring damage based on the enemy’s contact ATK when applied.',descJa:'DEFを無視する継続ダメージを与える。ダメージ量の基準は付与時点の敵の接触ATK。'},
  natural_poison_resistance:{en:'Natural Poison resistance',ja:'Natural Poison resistance',icon:null,kind:'buff',desc:'After Natural Poison ends, the enemy temporarily resists that poison based on the HP it lost.',descJa:'Natural Poisonが切れると、敵に一時的な耐性が付く。耐性が続く長さは、Natural Poisonで失ったHPによって決まる。'},
  enhanced_poison:{en:'Enhanced Poison',ja:'Enhanced Poison',icon:'enhancedpoison_debuff_icon.png',kind:'debuff',desc:'A rank-dependent poison that replaces ordinary Poisoned on eligible hits.',descJa:'条件を満たした攻撃が当たると、通常の毒の代わりに付く。毒の効果はRankによって変わる。'},
  spore_poison:{en:'Spore Poison',ja:'Spore Poison',icon:'spore_poison_debuff_icon.png',kind:'debuff',desc:'Shared stacks deal half their amount as base damage every 0.25 seconds, then decay to one quarter.',descJa:'0.25秒ごとに、共有スタック数の半分を基礎ダメージとして処理する。ダメージの処理後、スタックは直前の4分の1に減る。'},
  pestilence:{en:'Pestilence',ja:'Pestilence',icon:'pestilence_debuff_icon.png',kind:'debuff',desc:'Infection stacks deal their current amount as base damage each second, then halve.',descJa:'毎秒、現在の感染スタック数に等しい基礎ダメージを与える。ダメージの処理後に感染スタック数が半減する。'},
  snake_venom:{en:'Snake Venom',ja:'Snake Venom',icon:'snake_venom_debuff_icon.png',kind:'debuff',desc:'Deals defense-ignoring damage every 0.25 seconds; higher aptitude adds debuffs.',descJa:'DEFを無視するダメージが0.25秒ごとに発生する。適性が高い場合は追加のデバフが付く。'},
  osteoporosis:{en:'Osteoporosis',ja:'Osteoporosis',icon:'osteoporosis_debuff_icon.png',kind:'debuff',desc:'Stacks reduce enemy DEF; strength and cap depend on the latest applier.',descJa:'スタックがたまると敵のDEFが低下する。低下量と上限は最後に付与した者によって決まる。'},
  necrosis:{en:'Necrosis',ja:'Necrosis',icon:'necrosis_debuff_icon.png',kind:'debuff',desc:'Limits DEF to at most 8; afterward Resistance blocks related effects temporarily.',descJa:'対象のDEFには上限8がかかる。効果が切れると、Resistanceが付き、関連効果を一時的に受けなくなる。'},
  squid_ink:{en:'Squid Ink',ja:'Squid Ink',icon:'squid_ink_debuff_icon.png',kind:'debuff',desc:'With Wet, DEF -3; with Slimed, movement speed -9%.',descJa:'濡れと重なるとDEF -3。スライムまみれと重なると移動速度 -9%。'},
  delicious:{en:'Delicious',ja:'Delicious',icon:'delicious_buff_icon.png',kind:'debuff',desc:'Surviving damage from a marked enemy heals the Predation wearer.',descJa:'印を付けられた敵の攻撃を受けて生き残ったPredationの装着者は、HPを回復する。'},
  viral_order:{en:'Viral Order',ja:'Viral Order',icon:'purple_venom_order_buff_icon.png',kind:'buff',desc:'Grants DEF +8 and lets eligible hits inflict Acid Venom.',descJa:'付与された対象のDEFが+8。対象の攻撃が条件を満たして当たると、猛毒を付与できる。'},
  red_heat:{en:'Red Heat',ja:'Red Heat',icon:'red_heat_buff_icon.png',kind:'buff',desc:'Reduces incoming hit damage until an eligible body hit bursts the shell.',descJa:'殻がある間は、受けた攻撃のダメージを軽減する。装着者が本体攻撃かヨーヨーを当ててダメージを与えると殻が割れる。'},
  calm:{en:'Calm',ja:'Calm',icon:'red_heat_calm_buff_icon.png',kind:'buff',desc:'ATK -2 and DEF +4; Ice Guardian instead maintains DEF +8. Prevents new Red Heat.',descJa:'ATK -2、DEF +4。Ice Guardianがある場合のDEF補正は+8。Calm中はRed Heatが新たに付かない。'},
  ice_guardian:{en:'Ice Guardian',ja:'Ice Guardian',icon:'vanilla_44.png',kind:'buff',desc:'Ice stacks protect the recipient and maintain Calm; a hit may spend a stack to retaliate.',descJa:'氷の蓄積で付与対象を守り、Calmを維持する。被弾したときに氷を1スタック使って反撃する場合がある。'},
  snow_guard:{en:'Snow Guard',ja:'Snow Guard',icon:'snow_guard_buff_icon.png',kind:'buff',desc:'Reduces enemy hit damage by 25% and retaliates as damage is taken.',descJa:'敵の攻撃で受けるダメージを25%減らし、被弾に応じて反撃する。'},
  revenge:{en:'Revenge',ja:'Revenge',icon:'revenge_buff_icon.png',kind:'buff',desc:'Each stack adds 2 non-DoT damage against Vision-marked enemies.',descJa:'Visionの印が付いた敵へのダメージに、1スタックあたり2を加える。継続ダメージは対象外。'},
  avenger:{en:'Avenger',ja:'Avenger',icon:'avenger_buff_icon.png',kind:'buff',desc:'ATK +4 and +8 non-DoT damage against Vision-marked enemies; prevents new Revenge stacks.',descJa:'ATK +4。Visionの印が付いた敵へのダメージは、継続ダメージを除いてさらに+8。効果中はRevengeが新たにたまらない。'},
  perceived:{en:'Perceived',ja:'Perceived',icon:'vanilla_17.png',kind:'debuff',desc:'Enemy outgoing hit damage -8 and DEF -6; prevents further Vision and Observation while active.',descJa:'敵に付与すると、その敵が攻撃で与えるダメージが8、DEFが6下がる。効果中はVisionもObservationも追加されない。'},
  vision:{en:'Vision',ja:'Vision',icon:null,kind:'debuff',desc:'Each stack lowers DEF by 1 and helps eligible allies prioritize the target.',descJa:'付与された敵は1スタックごとにDEF -1。条件を満たす味方は、その敵を優先して狙いやすくなる。'},
  observation:{en:'Observation',ja:'Observation',icon:null,kind:'debuff',desc:'Reduces the observed enemy’s outgoing damage; can combine with Vision into Perceived.',descJa:'印の付いた敵が与えるダメージを減らす。Visionと重なるとPerceivedへ変わる場合がある。'},
  temperature:{en:'Low temperature',ja:'温度低下',icon:null,kind:'debuff',desc:'Low temperature can slow enemies and, at sufficient aptitude and thresholds, add other effects.',descJa:'敵は温度が下がると減速する場合がある。適性と温度によっては追加効果も発生する。'},
  poison_fangs:{en:'Poison Fangs',ja:'Poison Fangs',icon:null,kind:'buff',desc:'Enables enhanced poison on eligible hits and interacts with Natural Poison and Snake Venom.',descJa:'条件を満たす攻撃が当たるとEnhanced Poisonを付与できる。Natural PoisonやSnake Venomにも関わる。'},
  nature_blessing:{en:'Nature blessing',ja:'Nature blessing',icon:null,kind:'buff',desc:'Grants DEF +2, natural regeneration +3 HP/s and reflection against enemy contact.',descJa:'DEF +2、自然回復量は毎秒+3HP。敵の接触攻撃に対する反射も得る。'},
  bubble:{en:'Bubble Shield',ja:'Bubble Shield',icon:null,kind:'buff',desc:'Protective bubbles reduce eligible incoming hit damage and are consumed by shielded hits.',descJa:'軽減の対象となる攻撃を受けると、泡がダメージを減らす。その攻撃で泡を消費する。'},
  resistance:{en:'Resistance',ja:'Resistance',icon:null,kind:'buff',desc:'After Necrosis ends, temporarily blocks Osteoporosis, Necrosis and new or refreshed Snake Venom.',descJa:'Necrosisが切れた後、一定時間はOsteoporosisとNecrosisを受けない。同じ間、Snake Venomの付与も更新も起こらない。'},
  binding:{en:'Binding',ja:'Binding',icon:null,kind:'debuff',desc:'A chain deals periodic defense-ignoring damage and slows its target without pulling it.',descJa:'鎖でつながれた対象には、間隔を置いてDEF無視ダメージが入る。移動速度は落ちるが、鎖による引き寄せは起こらない。'},
  gladiator:{en:'Gladiator',ja:'Gladiator',icon:null,kind:'buff',desc:'At Rank 2+, surviving an enemy hit temporarily grants DEF +8; Rank 3+ adds ATK +8.',descJa:'Rank 2からは、敵の攻撃に耐えると一定時間DEF +8。Rank 3からはATK +8も得る。'},
  phalanx:{en:'Phalanx',ja:'Phalanx',icon:null,kind:'buff',desc:'At MASTER, reduces the current Team’s incoming hit damage by 4% per living Contract Companion.',descJa:'MASTERで有効。現在のチームは、生存している契約コンパニオン1体あたり、攻撃を受けたときのダメージが4%減る。'},
  feeding:{en:'Predatory Feeding',ja:'Predatory Feeding',icon:null,kind:'buff',desc:'An allied Token’s defeat temporarily doubles supported attack damage and changes incoming hit damage to (100 + 5 × the wearer’s Grade)% of its previous value plus 2.',descJa:'味方のトークンのHPが0になって倒れると一時的に発動する。装着者が対応する攻撃で与えるダメージは2倍になる。攻撃を受けたときのダメージは、元の値に(100 + 5 × 装着者のGrade)%を掛けてから2を加える。'},
  black_feather:{en:'Black Feather',ja:'Black Feather',icon:null,kind:'debuff',desc:'Stacks are spent as the marked enemy takes damage; each consumed stack heals eligible allies.',descJa:'印が付いた敵がダメージを受けるたびにスタックが使われる。消費したスタックの数に応じて、条件に合う味方が回復する。'},
  rage:{en:'Rage',ja:'Rage',icon:'rage_buff_icon.png',kind:'buff',desc:'Improves attack speed and damage while increasing incoming hit damage.',descJa:'攻撃の速度と与ダメージが上がる。攻撃を受けたときのダメージも大きくなる。'},
  copper:{en:'Copper',ja:'Copper',icon:'copper_buff_icon.png',kind:'buff',desc:'Grants a Companion or Token ATK +4.',descJa:'付与先のコンパニオンまたはトークンにATK +4。'},
  silver:{en:'Silver',ja:'Silver',icon:'silver_buff_icon.png',kind:'buff',desc:'Grants a Companion or Token DEF +12.',descJa:'付与先のコンパニオンまたはトークンにDEF +12。'},
  gold:{en:'Gold',ja:'Gold',icon:'gold_buff_icon.png',kind:'buff',desc:'Grants a Companion or Token ATK and DEF +20%.',descJa:'付与先がコンパニオンでもトークンでも、ATKとDEFがそれぞれ20%上がる。'},
  detection:{en:'Detection',ja:'Detection',icon:'vanilla_104.png',kind:'buff',desc:'Grants the owner mining speed +15% and Luck +0.05 while support is active.',descJa:'支援中は、プレイヤーの採掘時間に使う倍率が0.15下がり、Luckが0.05上がる。'},
  fortune:{en:'Fortune',ja:'Fortune',icon:'luck_buff_icon.png',kind:'buff',desc:'Grants the critical chance and damage support of Luck Factor without changing Luck itself.',descJa:'Luck Factorの支援によりクリティカル率とクリティカルダメージが上がる。Luckの値には影響しない。'}
};

// Relations describe effects that a Factor can cause, including conditional combinations.
window.FACTOR_STATUSES = {
  MagmaSplatter:['fire'], Temperature:['hellfire'],
  Binding:['binding'], BloodTears:['blood_moisture','wet','bleeding','cry'], Brightness:['flash'],
  BubbleShield:['bubble','snow_guard'], Cold:['temperature','frostburn'], Corrosion:['poison'], Currency:['copper','silver','gold'],
  Detection:['detection'], EightfoldFrost:['temperature'], Flame:['fire'], FrostStep:['frostburn','wet','temperature'],
  FrozenDeath:['frostburn'], FungalInfection:['poison','stinky','spore_poison','acid_venom','wet','slimed'], Gladiator:['gladiator','phalanx'],
  GreaterDemon:['shadowflame','oiled'], Host:['poison','stinky','spore_poison','acid_venom'],
  IceGuardian:['ice_guardian','calm','snow_guard'], Icicle:['temperature'], IllOmen:['black_feather'],
  LesserDemon:['hellfire','oiled'], LuckFactor:['fortune'], Moisture:['moisture'], MushroomBomb:['spore_poison'],
  Mushroom:['spore_poison'], NaturalPoison:['natural_poison','natural_poison_resistance'], Nature:['nature_blessing'], Parasitism:['confused','spore_poison'],
  Pestilence:['pestilence'], PoisonCarrier:['poison','poison_fangs','enhanced_poison'], Predation:['delicious'], PredatoryFeeding:['feeding'],
  PurpleVenom:['viral_order','poison','acid_venom'], QuickToAnger:['rage'], RankAndFile:['observation','perceived'],
  RedHeat:['red_heat','calm'], Revenge:['vision','revenge','avenger','perceived'], SandDust:['sand_slow'],
  Scavenger:['pestilence'], Scout:['observation','perceived'], SleightOfHand:['poison'],
  SnakeBone:['osteoporosis','necrosis','resistance'], SnakeVenom:['poison','snake_venom'], Spark:['fire'], Spiderling:['poison'],
  Spore:['spore_poison'], SquidInk:['oiled','wet','slimed','squid_ink'], Stare:['vision','perceived'],
  TorrentialRain:['pestilence','poison']
};

window.FACTOR_STATUS_NOTES = {
  LesserDemon:{oiled:{en:'Requires Greater Demon on the same wearer and a successful Hellfire application.',ja:'同じ個体にGreater Demonを装着し、Hellfireの付与に成功した場合に発動する。'}}
};

window.COMPANION_NATIVE_STATUSES = {
  fire_imp:[{id:'fire',en:'Fireball hits apply it for 3 seconds.',ja:'火球の命中で、相手が3秒間炎上する。'}],
  salamander:[{id:'poison',en:'Poison Spit hits apply it for 5 seconds.',ja:'Poison Spitが当たった相手を5秒間毒状態にする。'}]
};
