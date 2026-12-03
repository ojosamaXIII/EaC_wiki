// Named effects applied by Factors and by the two native Companion projectiles.
// null icons indicate tracked effects without a separate buff icon.
window.WIKI_STATUSES = {
  poison:{en:'Poisoned',ja:'毒',icon:'vanilla_20.png',kind:'debuff',desc:'Deals damage over time.',descJa:'時間経過でダメージを与える。'},
  fire:{en:'On Fire!',ja:'炎上',icon:'vanilla_24.png',kind:'debuff',desc:'Deals damage over time.',descJa:'時間経過でダメージを与える。'},
  frostburn:{en:'Frostburn',ja:'凍傷',icon:'vanilla_44.png',kind:'debuff',desc:'Deals damage over time.',descJa:'時間経過でダメージを与える。'},
  hellfire:{en:'Hellfire',ja:'地獄の炎',icon:'vanilla_323.png',kind:'debuff',desc:'A powerful burning effect; deals damage over time.',descJa:'強力な燃焼効果で、時間経過でダメージを与える。'},
  shadowflame:{en:'Shadowflame',ja:'シャドウフレイム',icon:'vanilla_153.png',kind:'debuff',desc:'Deals damage over time.',descJa:'時間経過でダメージを与える。'},
  bleeding:{en:'Bleeding',ja:'出血',icon:'vanilla_30.png',kind:'debuff',desc:'Prevents natural regeneration; Blood Tears also gives its enemy version periodic damage.',descJa:'自然回復を妨げる。Blood Tearsで敵に付与する出血には、定期的にダメージを与える効果もある。'},
  wet:{en:'Wet',ja:'濡れ',icon:'vanilla_103.png',kind:'debuff',desc:'Marks the target as wet and interacts with effects such as Squid Ink and Frost Step.',descJa:'対象を濡れ状態にし、Squid InkやFrost Stepなどの効果と相互作用する。'},
  oiled:{en:'Oiled',ja:'油まみれ',icon:'vanilla_204.png',kind:'debuff',desc:'Makes a target more vulnerable to compatible fire effects.',descJa:'対象が対応する炎の効果に対して弱くなる。'},
  slimed:{en:'Slimed',ja:'スライムまみれ',icon:'vanilla_137.png',kind:'debuff',desc:'A sticky debuff that slows movement; Squid Ink can add a further slow.',descJa:'対象の移動を遅くする粘着性のデバフ。Squid Inkでさらに減速する場合がある。'},
  confused:{en:'Confused',ja:'混乱',icon:'vanilla_31.png',kind:'debuff',desc:'Disorients susceptible targets; immune enemies are unaffected.',descJa:'効果が有効な対象を混乱させる。混乱が無効な敵には作用しない。'},
  stinky:{en:'Stinky',ja:'悪臭',icon:'vanilla_120.png',kind:'debuff',desc:'A Terraria debuff that surrounds the target with a stink effect.',descJa:'対象の周囲に悪臭のエフェクトを発生させるTerrariaのデバフ。'},
  acid_venom:{en:'Acid Venom',ja:'猛毒',icon:'vanilla_70.png',kind:'debuff',desc:'Deals damage over time.',descJa:'時間経過でダメージを与える。'},
  sand_slow:{en:'Sand Dust Slow',ja:'Sand Dust Slow',icon:null,kind:'debuff',desc:'Reduces movement speed; the amount and duration depend on Sand Dust.',descJa:'移動速度を下げる。減速量と持続時間はSand Dustによって決まる。'},
  flash:{en:'Flash',ja:'Flash',icon:'flash_debuff_icon.png',kind:'debuff',desc:'May deflect newly fired hostile projectiles; contact damage is unchanged.',descJa:'新たに発射された敵の飛翔体の軌道をそらす場合がある。接触ダメージは変化しない。'},
  cry:{en:'Cry',ja:'Cry',icon:'cry_debuff_icon.png',kind:'debuff',desc:'Blocks natural regeneration and Blood Tears healing; supported damage-over-time pulses gain 1 damage.',descJa:'自然回復とBlood Tearsによる回復を妨げる。対応する継続ダメージは発生するたびに1増加する。'},
  blood_moisture:{en:'Blood Tears Moisture',ja:'Blood Tears Moisture',icon:'vanilla_103.png',kind:'buff',desc:'Restores 1 HP each second; Cry pauses this healing.',descJa:'1秒ごとにHPを1回復する。Cryの間、この回復は一時停止する。'},
  moisture:{en:'Moisture',ja:'Moisture',icon:'moisture_buff_icon.png',kind:'buff',desc:'Grants natural regeneration and interacts with Bubble Shield; it does not prevent burns.',descJa:'自然回復を付与し、Bubble Shieldと相互作用する。燃焼は防がない。'},
  natural_poison:{en:'Natural Poison',ja:'Natural Poison',icon:'natural_poison_debuff_icon.png',kind:'debuff',desc:'Deals periodic defense-ignoring damage based on the enemy’s contact ATK when applied.',descJa:'付与時点の敵の接触ATKに基づいて、DEFを無視するダメージを定期的に与える。'},
  natural_poison_resistance:{en:'Natural Poison resistance',ja:'Natural Poison resistance',icon:null,kind:'buff',desc:'After Natural Poison ends, the enemy temporarily resists that poison based on the HP it lost.',descJa:'Natural Poisonの終了後、敵は失ったHPに応じた時間、この毒に耐性を持つ。'},
  enhanced_poison:{en:'Enhanced Poison',ja:'Enhanced Poison',icon:'enhancedpoison_debuff_icon.png',kind:'debuff',desc:'A rank-dependent poison that replaces ordinary Poisoned on eligible hits.',descJa:'Rankに応じた毒。条件を満たす命中時に、通常の毒に代わって付与される。'},
  spore_poison:{en:'Spore Poison',ja:'Spore Poison',icon:'spore_poison_debuff_icon.png',kind:'debuff',desc:'Shared stacks deal half their amount as base damage every 0.25 seconds, then decay to one quarter.',descJa:'0.25秒ごとに共有スタック数の半分を基礎ダメージとして与えた後、スタック数が4分の1になる。'},
  pestilence:{en:'Pestilence',ja:'Pestilence',icon:'pestilence_debuff_icon.png',kind:'debuff',desc:'Infection stacks deal their current amount as base damage each second, then halve.',descJa:'1秒ごとに、その時点の感染スタック数と同じ量を基礎ダメージとして与えた後、スタック数が半分になる。'},
  snake_venom:{en:'Snake Venom',ja:'Snake Venom',icon:'snake_venom_debuff_icon.png',kind:'debuff',desc:'Deals defense-ignoring damage every 0.25 seconds; higher aptitude adds debuffs.',descJa:'0.25秒ごとにDEFを無視するダメージを与える。適性が高いとデバフが追加される。'},
  osteoporosis:{en:'Osteoporosis',ja:'Osteoporosis',icon:'osteoporosis_debuff_icon.png',kind:'debuff',desc:'Stacks reduce enemy DEF; strength and cap depend on the latest applier.',descJa:'スタックによって敵のDEFが下がる。効果の強さと上限は直近の付与者によって決まる。'},
  necrosis:{en:'Necrosis',ja:'Necrosis',icon:'necrosis_debuff_icon.png',kind:'debuff',desc:'Limits DEF to at most 8; afterward Resistance blocks related effects temporarily.',descJa:'DEFを8以下に制限する。終了後はResistanceが関連する効果を一時的に防ぐ。'},
  squid_ink:{en:'Squid Ink',ja:'Squid Ink',icon:'squid_ink_debuff_icon.png',kind:'debuff',desc:'With Wet, DEF -3; with Slimed, movement speed -9%.',descJa:'濡れ状態の間はDEFが3低下し、スライムまみれの間は移動速度が9%低下する。'},
  delicious:{en:'Delicious',ja:'Delicious',icon:'delicious_buff_icon.png',kind:'debuff',desc:'Surviving damage from a marked enemy heals the Predation wearer.',descJa:'Predationの装着者が印の付いた敵からダメージを受けて生き残ると、装着者のHPが回復する。'},
  viral_order:{en:'Viral Order',ja:'Viral Order',icon:'purple_venom_order_buff_icon.png',kind:'buff',desc:'Grants DEF +8 and lets eligible hits inflict Acid Venom.',descJa:'DEFが8増加し、条件を満たす命中時に猛毒を付与できるようになる。'},
  red_heat:{en:'Red Heat',ja:'Red Heat',icon:'red_heat_buff_icon.png',kind:'buff',desc:'Reduces incoming hit damage until an eligible body hit bursts the shell.',descJa:'条件を満たす本体攻撃が命中して殻が破裂するまで、攻撃を受けたときのダメージを軽減する。'},
  calm:{en:'Calm',ja:'Calm',icon:'red_heat_calm_buff_icon.png',kind:'buff',desc:'ATK -2 and DEF +4; Ice Guardian instead maintains DEF +8. Prevents new Red Heat.',descJa:'ATKが2低下し、DEFが4増加する。Ice Guardianの効果中はDEFの増加量が8に維持される。Red Heatの新規付与を防ぐ。'},
  ice_guardian:{en:'Ice Guardian',ja:'Ice Guardian',icon:'vanilla_44.png',kind:'buff',desc:'Ice stacks protect the recipient and maintain Calm; a hit may spend a stack to retaliate.',descJa:'氷のスタックが付与対象を守り、Calmを維持する。攻撃を受けると、スタックを1つ消費して反撃する場合がある。'},
  snow_guard:{en:'Snow Guard',ja:'Snow Guard',icon:'snow_guard_buff_icon.png',kind:'buff',desc:'Reduces enemy hit damage by 25% and retaliates as damage is taken.',descJa:'敵の攻撃を受けたときのダメージを25%軽減し、被ダメージに応じて反撃する。'},
  revenge:{en:'Revenge',ja:'Revenge',icon:'revenge_buff_icon.png',kind:'buff',desc:'Each stack adds 2 non-DoT damage against Vision-marked enemies.',descJa:'1スタックにつき、Visionの印が付いた敵に与える継続ダメージ以外のダメージが2増加する。'},
  avenger:{en:'Avenger',ja:'Avenger',icon:'avenger_buff_icon.png',kind:'buff',desc:'ATK +4 and +8 non-DoT damage against Vision-marked enemies; prevents new Revenge stacks.',descJa:'ATKが4増加し、Visionの印が付いた敵に与える継続ダメージ以外のダメージが8増加する。Revengeのスタックが新たに付与されなくなる。'},
  perceived:{en:'Perceived',ja:'Perceived',icon:'vanilla_17.png',kind:'debuff',desc:'Enemy outgoing hit damage -8 and DEF -6; prevents further Vision and Observation while active.',descJa:'敵の攻撃が命中したときに与えるダメージが8、DEFが6低下する。持続中はVisionとObservationの追加付与を防ぐ。'},
  vision:{en:'Vision',ja:'Vision',icon:null,kind:'debuff',desc:'Each stack lowers DEF by 1 and helps eligible allies prioritize the target.',descJa:'1スタックにつきDEFが1低下し、条件を満たす味方が対象を優先しやすくなる。'},
  observation:{en:'Observation',ja:'Observation',icon:null,kind:'debuff',desc:'Reduces the observed enemy’s outgoing damage; can combine with Vision into Perceived.',descJa:'観察対象の敵が与えるダメージを軽減する。Visionと組み合わさってPerceivedになる場合がある。'},
  temperature:{en:'Low temperature',ja:'温度低下',icon:null,kind:'debuff',desc:'Low temperature can slow enemies and, at sufficient aptitude and thresholds, add other effects.',descJa:'温度が低いと敵の移動速度が下がる場合がある。適性と温度が所定の条件を満たすと、ほかの効果が加わる場合がある。'},
  poison_fangs:{en:'Poison Fangs',ja:'Poison Fangs',icon:null,kind:'buff',desc:'Enables enhanced poison on eligible hits and interacts with Natural Poison and Snake Venom.',descJa:'条件を満たす命中時にEnhanced Poisonを付与できるようになり、Natural PoisonとSnake Venomの効果にも関与する。'},
  nature_blessing:{en:'Nature blessing',ja:'Nature blessing',icon:null,kind:'buff',desc:'Grants DEF +2, natural regeneration +3 HP/s and reflection against enemy contact.',descJa:'DEFが2増加し、自然回復量が毎秒3HP増加する。敵との接触に対する反射効果も得る。'},
  bubble:{en:'Bubble Shield',ja:'Bubble Shield',icon:null,kind:'buff',desc:'Protective bubbles reduce eligible incoming hit damage and are consumed by shielded hits.',descJa:'泡が条件を満たす攻撃のダメージを軽減する。軽減が適用されたヒットで泡が消費される。'},
  resistance:{en:'Resistance',ja:'Resistance',icon:null,kind:'buff',desc:'After Necrosis ends, temporarily blocks Osteoporosis, Necrosis and new or refreshed Snake Venom.',descJa:'Necrosisの終了後、一定時間OsteoporosisとNecrosisの付与に加え、Snake Venomの新規付与と更新を防ぐ。'},
  binding:{en:'Binding',ja:'Binding',icon:null,kind:'debuff',desc:'A chain deals periodic defense-ignoring damage and slows its target without pulling it.',descJa:'鎖が対象にDEFを無視するダメージを定期的に与え、対象を引き寄せることなく移動速度を下げる。'},
  gladiator:{en:'Gladiator',ja:'Gladiator',icon:null,kind:'buff',desc:'At Rank 2+, surviving an enemy hit temporarily grants DEF +8; Rank 3+ adds ATK +8.',descJa:'Rank 2以上では、敵の攻撃を受けて生き残ると一定時間DEFが8増加する。Rank 3以上ではATKも8増加する。'},
  phalanx:{en:'Phalanx',ja:'Phalanx',icon:null,kind:'buff',desc:'At MASTER, reduces the current Team’s incoming hit damage by 4% per living Contract Companion.',descJa:'MASTERでは、生存中の契約コンパニオン1体につき、現在のチームが攻撃を受けたときのダメージを4%軽減する。'},
  feeding:{en:'Predatory Feeding',ja:'Predatory Feeding',icon:null,kind:'buff',desc:'An allied Token’s defeat temporarily doubles supported attack damage and changes incoming hit damage to (100 + 5 × the wearer’s Grade)% of its previous value plus 2.',descJa:'味方のTokenが倒れると、一定時間、対象となる攻撃のダメージが2倍になり、被弾ダメージに (100 + 5 × 装着者のGrade)% を掛けたあと、2を加える。'},
  black_feather:{en:'Black Feather',ja:'Black Feather',icon:null,kind:'debuff',desc:'Stacks are spent as the marked enemy takes damage; each consumed stack heals eligible allies.',descJa:'印の付いた敵がダメージを受けるとスタックが消費され、消費したスタック1つごとに条件を満たす味方のHPを回復する。'},
  rage:{en:'Rage',ja:'Rage',icon:'rage_buff_icon.png',kind:'buff',desc:'Improves attack speed and damage while increasing incoming hit damage.',descJa:'攻撃速度とダメージが上昇し、攻撃を受けたときのダメージも増加する。'},
  copper:{en:'Copper',ja:'Copper',icon:'copper_buff_icon.png',kind:'buff',desc:'Grants a Companion or Token ATK +4.',descJa:'コンパニオンまたはTokenのATKが4増加する。'},
  silver:{en:'Silver',ja:'Silver',icon:'silver_buff_icon.png',kind:'buff',desc:'Grants a Companion or Token DEF +12.',descJa:'コンパニオンまたはTokenのDEFが12増加する。'},
  gold:{en:'Gold',ja:'Gold',icon:'gold_buff_icon.png',kind:'buff',desc:'Grants a Companion or Token ATK and DEF +20%.',descJa:'コンパニオンまたはTokenのATKとDEFが20%増加する。'},
  detection:{en:'Detection',ja:'Detection',icon:'vanilla_104.png',kind:'buff',desc:'Grants the owner mining speed +15% and Luck +0.05 while support is active.',descJa:'支援が有効な間、所有者の採掘速度が15%、Luckが0.05上昇する。'},
  fortune:{en:'Fortune',ja:'Fortune',icon:'luck_buff_icon.png',kind:'buff',desc:'Grants the critical chance and damage support of Luck Factor without changing Luck itself.',descJa:'Luck Factorによるクリティカル率とクリティカルダメージの支援を受ける。Luck自体は変化しない。'}
};

// Relations describe effects that a Factor can cause, including conditional combinations.
window.FACTOR_STATUSES = {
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
  LesserDemon:{oiled:{en:'Requires Greater Demon on the same wearer and a successful Hellfire application.',ja:'同じ装着者がGreater Demonを装着し、Hellfireの付与に成功する必要がある。'}}
};

window.COMPANION_NATIVE_STATUSES = {
  fire_imp:[{id:'fire',en:'Fireball hits apply it for 3 seconds.',ja:'火球が命中すると3秒間付与する。'}],
  salamander:[{id:'poison',en:'Poison Spit hits apply it for 5 seconds.',ja:'Poison Spitが命中すると5秒間付与する。'}]
};
