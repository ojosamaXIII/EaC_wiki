// Short paraphrases of Terraria Wiki trivia and Bestiary notes, not Mod mechanics.
window.COMPANION_FLAVOR = (() => {
  const entries = {};
  const add = (ids, en, ja, article) => ids.forEach(id => {
    entries[id] = {en, ja, source: `https://terraria.wiki.gg/wiki/${article}`};
  });
  add(['angry_tumbler'], 'The Angry Tumbler resembles a tumbleweed with eyes.', 'Angry Tumbler は目の付いたタンブルウィードに似ている。', 'Angry_Tumbler');
  add(['snow_flinx'], 'The Snow Flinx is covered in white fur.', 'Snow Flinx は白い毛に覆われている。', 'Snow_Flinx');
  add(['lava_slime'], 'In vanilla Terraria, Lava Slimes spawn in the Underworld and glow orange.', "バニラの Lava Slime は地獄に出現し、橙色に光る。", 'Lava_Slime');
  add(['maggot_zombie'],
    'Terraria’s Bestiary describes the Maggot Zombie as unaware of the maggots infesting it.',
    'Terrariaの図鑑では、Maggot Zombieは自分にウジが寄生していることを知らないとされる。', 'Maggot_Zombie');
  add(['blue_slime','green_slime','purple_slime','red_slime','yellow_slime','black_slime'],
    'A Terraria painting depicts an early encounter with a slime.',
    '冒険を始めたばかりの頃の、スライムとの出会いを描いた絵画がTerrariaにある。', 'Slimes');
  add(['cave_bat','jungle_bat','hellbat','spore_bat'],
    'Several Terraria bats have an unused animation frame that shows them hanging upside down.',
    'Terrariaの一部のコウモリには、逆さにぶら下がる未使用のアニメーションフレームが用意されている。', 'Cave_Bat');
  add(['pinky'], 'Tiny and unusually resilient, Pinky is said to have an appetite for coins.', 'Pinkyは小柄なわりにしぶとく、コインを好むとされる。', 'Pinky');
  add(['mother_slime'], 'The Bestiary describes these large slimes carrying their young in the depths.', '図鑑によれば、この大型スライムは地下深くで子どもを連れ歩く。', 'Mother_Slime');
  add(['ice_slime'], 'Long exposure to the cold has left ice forming across this slime’s surface.', '冷気に長く当たり続けたことで、体表に氷ができている。', 'Ice_Slime');
  add(['dungeon_slime'], 'Dungeon Slimes are drawn to keys and the cursed energy of the Dungeon.', 'Dungeonの呪いの力と鍵に惹かれて集まるスライム。', 'Dungeon_Slime');
  add(['umbrella_slime'], 'An umbrella may shelter its owner from rain, but its former owner discovered that it offers little protection from slime.', '持ち主を雨から守ってくれる傘。以前の持ち主は、スライムに対しては傘がほとんど盾にならないと思い知らされた。', 'Umbrella_Slime');
  add(['demon_eye'], 'The Demon Eye inspired the appearance of several other eyes, including the Eye of Cthulhu.', 'Eye of Cthulhuなど、いくつかの目玉の敵の外見にはDemon Eyeが元になっている。', 'Demon_Eye');
  add(['drippler'], 'Terraria’s Bestiary connects Dripplers to Demon Eyes gathered together beneath a Blood Moon.', 'Terrariaの図鑑は、Blood Moonの夜に寄り集まるDemon EyeとDripplerを結びつけている。', 'Drippler');
  add(['doctor_bones'], 'The appearance of Doctor Bones references the fictional archaeologist Indiana Jones.', '外見の元ネタは、架空の考古学者インディ・ジョーンズ。', 'Doctor_Bones');
  add(['tim'], 'Tim shares his name with an enchanter from Monty Python and the Holy Grail.', '映画『モンティ・パイソン・アンド・ホーリー・グレイル』にもTimという魔法使いが登場する。', 'Tim');
  add(['harpy'], 'The Harpy draws on Greek and Roman mythology, where harpies combine human and bird features.', '元になったハーピーは、人と鳥の特徴をあわせ持つギリシャ・ローマ神話の生き物。', 'Harpy');
  add(['bone_serpent'], 'Terraria’s Bestiary tells of ancient serpentine rulers that shed their dark scales long ago.', 'Terrariaの図鑑には、蛇の姿をした古代の支配者たちが遠い昔に黒い鱗を脱ぎ落としたとある。', 'Bone_Serpent');
  add(['flying_fish'], 'Unlike real flying fish, which glide above water, the Flying Fish in Terraria travels through the air.', '現実のトビウオが滑空するのは水面近く。TerrariaのFlying Fishは空を泳いで移動する。', 'Flying_Fish');
  add(['crimera'], 'Its name blends “crimson” with “chimera,” a creature assembled from different animals.', 'Crimeraの名はcrimsonとchimeraに由来する。Chimeraは複数の動物の特徴を持つ生き物を指す。', 'Crimera');
  add(['hornet'], 'Real hornets are wasps; unlike Terraria’s hornets, they do not shoot their stingers.', '現実のスズメバチもハチの一種だが、針をTerrariaのHornetのように飛ばすことはない。', 'Hornet');
  add(['angry_dandelion'], 'The Angry Dandelion can drop Daybloom in Terraria.', 'TerrariaのAngry DandelionからはDaybloomを入手できることがある。', 'Angry_Dandelion');
  add(['giant_shelly'], 'Although Giant Shellies come in two colors, the Terraria banner and Bestiary depict the purple variety.', '体色は2種類あり、Terrariaの図鑑とバナーには紫色のGiant Shellyが描かれている。', 'Giant_Shelly');
  add(['spore_zombie'], 'The glowing fungi have taken hold of these zombies, with an appetite of their own.', '発光する菌類に寄生されたゾンビ。寄生した菌類は独自の食欲を持つ。', 'Spore_Zombie');
  add(['spore_skeleton'], 'Damp caverns provide a home for fungi growing on old bones.', '湿気の多い洞窟では、古びた骨が菌類の生育場所になる。', 'Spore_Skeleton');
  add(['undead_viking'], 'The Bestiary recalls seafaring warriors whose remains now roam icy caverns.', '図鑑によれば、かつて海を渡った戦士が亡骸となり、今では氷の洞窟をさまよっている。', 'Undead_Viking');
  add(['zombie_eskimo'], 'The Frozen Zombie was previously named Zombie Eskimo in older Terraria versions.', '古いバージョンのTerrariaでは、Frozen ZombieはZombie Eskimoと呼ばれていた。', 'Frozen_Zombie');
  add(['raincoat_zombie'], 'Raincoat Zombies appear at night during rain.', '夜間に雨が降ると出現するゾンビ。', 'Raincoat_Zombie');
  add(['blood_crawler'], 'Unlike most spiders, Terraria’s Blood Crawlers are described as acting together under the Crimson’s influence.', '多くのクモと違い、TerrariaのBlood CrawlerはCrimsonの力により群れで動くとされる。', 'Blood_Crawler');
  add(['man_eater'], 'Terraria’s Bestiary links these carnivorous plants to the later transformation into Angry Trappers.', 'Terrariaの図鑑では、Man Eaterは後にAngry Trapperに姿を変える食虫植物とされる。', 'Man_Eater');
  add(['fungi_bulb'], 'The Bestiary associates these bulbs with the spread of glowing fungal spores.', '図鑑では、Fungi Bulbが光るキノコの胞子の広がりに関わるとされる。', 'Fungi_Bulb');
  add(['mushi_ladybug'], 'These ladybugs live alongside the glowing fungi of their habitat.', '光る菌類が生える環境に住みつくテントウムシ。', 'Mushi_Ladybug');
  add(['anomura_fungus'], 'A crab-like creature at home among glowing mushrooms, covered in fungal growth.', '光るキノコの群生地で暮らすカニに似た生き物で、体は菌類に覆われている。', 'Anomura_Fungus');
  add(['goblin_sorcerer'], 'Some goblins have a talent for working magic with shadowy energy.', '影の力を使った魔術を得意とするゴブリンもいる。', 'Goblin_Sorcerer');
  add(['antlion_charger'], 'These swift antlions serve as the soldiers of their kind.', '素早く駆け回るアリジゴクで、同種の兵士にあたる。', 'Antlion_Charger');
  add(['crab'], 'Crabs inhabit beaches and have a hard shell and two claws.', '硬い殻と2つのはさみを備えた、砂浜にすむ生き物。', 'Crab');
  add(['cyan_beetle'], 'This cold-weather beetle carries a blue liquid prized for dyeing cloth.', '寒冷地の甲虫。体内の青い液は布を染める材料として重宝される。', 'Cyan_Beetle');
  add(['devourer'], 'These burrowing creatures are among the horrors associated with the Corruption.', 'Corruptionにまつわる恐ろしい生き物の一種。地中を掘り進んで移動する。', 'Devourer');
  add(['giant_worm'], 'Giant Worms are burrowing enemies encountered underground.', '地下に現れ、土の中を掘って進む敵。', 'Giant_Worm');
  add(['goblin_thief'], 'A nimble member of the Goblin Army, the thief favors swift, close encounters.', 'Goblin Armyに所属する身軽な兵士。素早く間合いに入って戦う。', 'Goblin_Thief');
  add(['goblin_warrior'], 'Armored warriors form the sturdy infantry of the Goblin Army.', 'Goblin Armyの頑強な歩兵隊を支える、鎧姿の戦士。', 'Goblin_Warrior');
  add(['jungle_slime'], 'This jungle-dwelling slime swallows its meals whole and takes its time digesting them.', 'ジャングルで暮らすスライム。獲物を丸ごと飲み込み、ゆっくり消化する。', 'Jungle_Slime');
  add(['raven'], 'Terraria’s Bestiary entry repeats a familiar word from a famous raven poem.', 'Terrariaの図鑑では、ワタリガラスの有名な詩に由来する言葉を繰り返す。', 'Raven');
  add(['shimmer_slime'], 'A dip in Shimmer has given this slime its iridescent appearance and unusual properties.', '虹色の体と独特の性質は、Shimmerを浴びたときに身についたもの。', 'Shimmer_Slime');
  add(['undead_miner'], 'The caverns bear traces of earlier explorers, including some who never made it home.', '洞窟に残るのは先人の探検の跡。中には生還できなかった探検家もいる。', 'Undead_Miner');
  add(['angry_bones'], 'The Dungeon’s former inhabitants still wander its halls, driven by an enduring curse.', '強い呪いにとらわれて、かつてのDungeonの住人が今も広間を歩き回っている。', 'Angry_Bones');
  add(['antlion'], 'A nesting antlion hides beneath the sand and defends its eggs from intruders.', '巣にいるアリジゴクは砂に隠れ、近づく者から卵を守る。', 'Antlion');
  add(['antlion_swarmer'], 'The flying guardians of an antlion nest keep a watchful eye over its eggs.', '空を飛んでアリジゴクの巣を警戒し、卵を見張る番兵。', 'Antlion_Swarmer');
  add(['blood_zombie'], 'Long exposure to the Blood Moon has transformed these zombies into a blood-soaked variation.', 'Blood Moonにさらされ続けた結果、血まみれの姿に変わったゾンビ。', 'Blood_Zombie');
  add(['cochineal_beetle'], 'This cavern beetle carries a deep red substance beneath its hard exterior.', '洞窟に生息する甲虫で、硬い殻の下には濃い赤色の物質がある。', 'Cochineal_Beetle');
  add(['crawdad'], 'These cave-dwelling crustaceans search the cavern floor for prey to catch with their claws.', '洞窟の底で獲物を探し、はさみで捕らえる甲殻類。', 'Crawdad');
  add(['cursed_skull'], 'Dark rituals have set these skulls adrift, forever pursuing the living.', '闇の儀式で宙を漂うようになり、いつまでも生きた者を追いかける頭蓋骨。', 'Cursed_Skull');
  add(['dark_caster'], 'The Dungeon’s watchful mages use teleportation and water magic against intruders.', 'Dungeonを監視する魔術師。瞬間移動と水の魔法で侵入者を迎え撃つ。', 'Dark_Caster');
  add(['demon'], 'The Underworld’s demons wield shadow magic, unlike their lesser fire-wielding kin.', '同族の下位の悪魔は炎を使うが、UnderworldのDemonは影の魔法を操る。', 'Demon');
  add(['eater_of_souls'], 'Terraria’s Bestiary describes these flying Corruption creatures as embodiments of malice.', 'Terrariaの図鑑では、Corruptionに現れるこの飛行生物を悪意の化身と呼んでいる。', 'Eater_of_Souls');
  add(['face_monster'], 'A hungry creature of the Crimson, distinguished by a mouth large enough to swallow its prey.', '獲物をひと飲みにできる大きな口を持つ、Crimsonの飢えた生き物。', 'Face_Monster');
  add(['fire_imp'], 'These lesser demons use Underworld magic to teleport and cast fire.', 'Underworldの魔法を使う下位の悪魔。瞬間移動し、炎を操る。', 'Fire_Imp');
  add(['ghost'], 'The Bestiary describes these wandering apparitions as envious of the living.', '図鑑では、生きている者をうらやみながらさまよう霊とされる。', 'Ghost');
  add(['gnome'], 'In Terraria, a gnome caught in sunlight can become a garden ornament.', 'TerrariaのGnomeは日光に当たると庭飾りになる場合がある。', 'Gnome');
  add(['goblin_archer'], 'Goblin archers support their army from a distance while their allies engage up close.', 'ゴブリンの弓兵は後方を受け持ち、近接戦を担当する味方を遠くから援護する。', 'Goblin_Archer');
  add(['goblin_peon'], 'Peons serve as ordinary foot soldiers in the Goblin Army.', 'Goblin Armyで歩兵の任に就く一般兵。', 'Goblin_Peon');
  add(['goblin_scout'], 'The Goblin Army sends scouts ahead to find places for a future invasion.', '次の侵攻先を探す役目を担う、Goblin Armyの先遣兵。', 'Goblin_Scout');
  add(['hoplite'], 'These ancient spear-bearers still walk the marble ruins of a buried civilization.', '古代の槍兵たちは、地中に埋もれた文明の大理石遺跡を今なお歩き回っている。', 'Hoplite');
  add(['ice_bat'], 'The chill of an Ice Bat can leave its prey frozen in place.', 'Ice Batは冷気を使い、獲物を凍らせて足止めすることがある。', 'Ice_Bat');
  add(['lac_beetle'], 'A beetle of the underground jungle whose secretions produce a violet dye.', '地下ジャングルに生息し、紫の染料の原料となる物質を分泌する甲虫。', 'Lac_Beetle');
  add(['meteor_head'], 'Meteor Heads are flying enemies associated with fallen Meteorite.', '隕石の落下と関わりのある、空を飛ぶ敵。', 'Meteor_Head');
  add(['piranha'], 'Piranhas are aquatic enemies that can appear in groups.', '水中の敵。複数匹で現れる場合がある。', 'Piranha');
  add(['salamander'], 'This cave-dwelling amphibian defends itself with a corrosive spray.', '洞窟に生息する両生類で、腐食性の液を吹き出して身を守る。', 'Salamander');
  add(['sand_slime'], 'Life in the dry desert has given this slime the appearance of living sand.', '乾燥した砂漠になじんだ結果、砂そのものが動き出したような姿をしている。', 'Sand_Slime');
  add(['shark'], 'The Bestiary depicts the shark as a relentless ocean hunter.', '図鑑によると、海の獲物をしつこく追い回す捕食者。', 'Shark');
  add(['skeleton'], 'The Bestiary tells of an old expedition whose remains still patrol the caves.', '昔の探検隊の亡骸が、今も洞窟を見回っていると図鑑に記されている。', 'Skeleton');
  add(['snatcher'], 'A sharp-toothed jungle plant that can hide in mud and reach out over a distance.', '鋭い歯を備えたジャングルの植物。泥に潜み、離れたものにも体を伸ばして届く。', 'Snatcher');
  add(['spiked_ice_slime'], 'Prolonged cold has left this slime carrying shards of ice in its body.', '冷気に長く当たった結果、体内に氷のかけらを持つようになった。', 'Spiked_Ice_Slime');
  add(['spiked_jungle_slime'], 'A diet of jungle thorns and toxins has left this slime covered in poisonous spikes.', 'ジャングルにあるトゲや毒を食べてきたことで、体の表面に毒のトゲが生えている。', 'Spiked_Jungle_Slime');
  add(['squid'], 'The squid releases dark ink when threatened; its ink can also be collected.', '身に危険が迫ると黒い墨を吐き出すイカ。イカの墨は採取もできる。', 'Squid');
  add(['the_groom'], 'The Bestiary tells of a groom whose wedding ended rather badly.', 'この花婿について、図鑑は結婚式がひどい結末を迎えたと伝えている。', 'The_Groom');
  add(['tomb_crawler'], 'Among Terraria’s many desert worms, the Tomb Crawler has a taste for careless explorers.', 'Terrariaの砂漠にいるワームの一種。気を抜いた探検家は格好の獲物となる。', 'Tomb_Crawler');
  add(['voodoo_demon'], 'The Bestiary connects this demon’s doll to a soul bound to the world’s guardian.', '図鑑によれば、この悪魔の人形には世界の守護者に結びつけられた魂が関わる。', 'Voodoo_Demon');
  add(['vulture'], 'Built for desert heat, vultures are scavengers that guard their meals.', '砂漠の暑さに強く、死肉を探して食べる。見つけた獲物は手放さない。', 'Vulture');
  add(['wall_creeper'], 'The Bestiary depicts these eight-legged hunters as patient web-spinning predators.', '図鑑に登場するこの8本脚の狩人は、巣を張り、獲物が来るまでじっと待つ。', 'Wall_Creeper');
  add(['blue_jellyfish','pink_jellyfish'], 'The Bestiary describes the electric sting of jellyfish in Terraria.', 'Terrariaのクラゲは、刺す際に電撃を浴びせると図鑑にある。', 'Jellyfish');
  add(['golden_slime'], 'In Terraria, Golden Slimes and Pinky are both unusually easy to knock back.', 'TerrariaではGolden SlimeもPinkyも、攻撃を受けると大きくノックバックしやすい。', 'Pinky');
  add(['zombie'], 'The Bestiary suggests that an open door is an easy invitation for the undead.', '開け放した扉はアンデッドの格好の入り口になると、図鑑で示唆されている。', 'Zombie');
  return entries;
})();
