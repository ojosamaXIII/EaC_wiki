// Short paraphrases of Terraria Wiki trivia and Bestiary notes, not Mod mechanics.
window.COMPANION_FLAVOR = (() => {
  const entries = {};
  const add = (ids, en, ja, article) => ids.forEach(id => {
    entries[id] = {en, ja, source: `https://terraria.wiki.gg/wiki/${article}`};
  });
  add(['maggot_zombie'],
    'Terraria’s Bestiary describes the Maggot Zombie as unaware of the maggots infesting it.',
    'Terraria の Bestiary では、マゴットゾンビは自分にウジがわいていることに気づいていないと説明されています。', 'Maggot_Zombie');
  add(['blue_slime','green_slime','purple_slime','red_slime','yellow_slime','black_slime'],
    'A Terraria painting depicts an early encounter with a slime.',
    'Terraria の絵画には、スライムとの最初の遭遇が描かれています。', 'Slimes');
  add(['cave_bat','jungle_bat','hellbat','spore_bat'],
    'Several Terraria bats have an unused animation frame that shows them hanging upside down.',
    'Terraria のいくつかのコウモリには逆さにつかまる未使用のアニメーションフレームがあります。', 'Cave_Bat');
  add(['pinky'], 'Tiny and unusually resilient, Pinky is said to have an appetite for coins.', '小さく頑丈な Pinky はお金を食べるといわれています。', 'Pinky');
  add(['mother_slime'], 'The Bestiary describes these large slimes carrying their young in the depths.', '図鑑では大きなスライムが地下深くで子どもを運ぶ姿が語られています。', 'Mother_Slime');
  add(['ice_slime'], 'Long exposure to the cold has left ice forming across this slime’s surface.', '長い間寒さにさらされ、体の表面に氷ができたスライムです。', 'Ice_Slime');
  add(['dungeon_slime'], 'Dungeon Slimes are drawn to keys and the cursed energy of the Dungeon.', 'ダンジョンの呪われた力を取り込み、鍵に引き寄せられるスライムです。', 'Dungeon_Slime');
  add(['umbrella_slime'], 'An umbrella may shelter its owner from rain, but its former owner discovered that it offers little protection from slime.', '傘は雨を防げても、スライムから持ち主を守れるとは限らないようです。', 'Umbrella_Slime');
  add(['demon_eye'], 'The Demon Eye inspired the appearance of several other eyes, including the Eye of Cthulhu.', 'Demon Eye の姿はEye of Cthulhu をはじめとする他の目のモチーフになっています。', 'Demon_Eye');
  add(['drippler'], 'Terraria’s Bestiary connects Dripplers to Demon Eyes gathered together beneath a Blood Moon.', 'Terraria の図鑑ではBlood Moon の下で集まった Demon Eye と Drippler のつながりが語られています。', 'Drippler');
  add(['doctor_bones'], 'The appearance of Doctor Bones references the fictional archaeologist Indiana Jones.', 'Doctor Bones の外見は、架空の考古学者インディ・ジョーンズを元にしています。', 'Doctor_Bones');
  add(['tim'], 'Tim shares his name with an enchanter from Monty Python and the Holy Grail.', 'Tim の名前は映画「モンティ・パイソン・アンド・ホーリー・グレイル」の魔法使いに由来します。', 'Tim');
  add(['harpy'], 'The Harpy draws on Greek and Roman mythology, where harpies combine human and bird features.', 'ハーピーは人と鳥の姿をあわせ持つギリシャ・ローマ神話の存在に由来します。', 'Harpy');
  add(['bone_serpent'], 'Terraria’s Bestiary tells of ancient serpentine rulers that shed their dark scales long ago.', 'Terraria の図鑑には遠い昔に黒い鱗を脱ぎ捨てた蛇のような支配者たちが記されています。', 'Bone_Serpent');
  add(['flying_fish'], 'Unlike real flying fish, which glide above water, the Flying Fish in Terraria travels through the air.', '実際のトビウオは水面上を滑空しますが、Terraria の Flying Fish は空中を移動します。', 'Flying_Fish');
  add(['crimera'], 'Its name blends “crimson” with “chimera,” a creature assembled from different animals.', 'Crimera の名は「crimson」と、さまざまな動物の特徴を持つ「chimera」を組み合わせたものです。', 'Crimera');
  add(['hornet'], 'Real hornets are wasps; unlike Terraria’s hornets, they do not shoot their stingers.', '現実の hornet はスズメバチの仲間で、Terraria のように針を飛ばすことはできません。', 'Hornet');
  add(['angry_dandelion'], 'The Angry Dandelion can drop Daybloom in Terraria.', 'Terraria の Angry Dandelion は Daybloom を落とすことがあります。', 'Angry_Dandelion');
  add(['giant_shelly'], 'Although Giant Shellies come in two colors, the Terraria banner and Bestiary depict the purple variety.', 'Giant Shelly は2色いますが、Terraria の旗と図鑑に描かれるのは紫色の姿です。', 'Giant_Shelly');
  add(['spore_zombie'], 'The glowing fungi have taken hold of these zombies, with an appetite of their own.', '光るキノコに操られたゾンビ。キノコにも欲しいものがあるようです。', 'Spore_Zombie');
  add(['spore_skeleton'], 'Damp caverns provide a home for fungi growing on old bones.', '湿った洞窟では古い骨を住みかに光るキノコが育ちます。', 'Spore_Skeleton');
  add(['undead_viking'], 'The Bestiary recalls seafaring warriors whose remains now roam icy caverns.', '図鑑ではかつて海を渡った戦士の亡骸が氷の洞窟をさまようと語られています。', 'Undead_Viking');
  add(['zombie_eskimo'], 'The Frozen Zombie was previously named Zombie Eskimo in older Terraria versions.', 'Frozen Zombie は以前の Terraria では Zombie Eskimo という名前でした。', 'Frozen_Zombie');
  add(['raincoat_zombie'], 'Raincoat Zombies appear at night during rain.', 'Raincoat Zombie は雨が降る夜に出現します。', 'Raincoat_Zombie');
  add(['blood_crawler'], 'Unlike most spiders, Terraria’s Blood Crawlers are described as acting together under the Crimson’s influence.', 'Terraria の図鑑によると、Blood Crawler は Crimson の影響で協調して行動します。', 'Blood_Crawler');
  add(['man_eater'], 'Terraria’s Bestiary links these carnivorous plants to the later transformation into Angry Trappers.', 'Terraria の図鑑ではこの肉食植物が変化して Angry Trapper になると語られています。', 'Man_Eater');
  add(['fungi_bulb'], 'The Bestiary associates these bulbs with the spread of glowing fungal spores.', '図鑑では光るキノコの胞子を広げる球根として紹介されています。', 'Fungi_Bulb');
  add(['mushi_ladybug'], 'These ladybugs live alongside the glowing fungi of their habitat.', '光るキノコの生える場所で、菌類と共に暮らすテントウムシです。', 'Mushi_Ladybug');
  add(['anomura_fungus'], 'A crab-like creature at home among glowing mushrooms, covered in fungal growth.', '光るキノコの中で暮らす、菌類に覆われたカニのような生き物です。', 'Anomura_Fungus');
  add(['goblin_sorcerer'], 'Some goblins have a talent for working magic with shadowy energy.', 'ゴブリンの中には影の力を操る魔法の才能を持つ者もいます。', 'Goblin_Sorcerer');
  add(['antlion_charger'], 'These swift antlions serve as the soldiers of their kind.', '素早く走るアントリオンたちはその種族の兵隊として知られています。', 'Antlion_Charger');
  add(['crab'], 'Crabs inhabit beaches and have a hard shell and two claws.', 'カニは海辺に生息し、硬い甲羅と2本のハサミを持ちます。', 'Crab');
  add(['cyan_beetle'], 'This cold-weather beetle carries a blue liquid prized for dyeing cloth.', '寒さに強いこの甲虫は布を青く染めるための液体を持っています。', 'Cyan_Beetle');
  add(['devourer'], 'These burrowing creatures are among the horrors associated with the Corruption.', '地中を掘り進むこの生き物はCorruption に棲む恐ろしい存在の一つです。', 'Devourer');
  add(['giant_worm'], 'Giant Worms are burrowing enemies encountered underground.', 'Giant Worm は地下に出現し、地中を掘り進む敵です。', 'Giant_Worm');
  add(['goblin_thief'], 'A nimble member of the Goblin Army, the thief favors swift, close encounters.', '素早い身のこなしと接近戦を得意とする、ゴブリン軍の一員です。', 'Goblin_Thief');
  add(['goblin_warrior'], 'Armored warriors form the sturdy infantry of the Goblin Army.', '鎧をまとった戦士たちはゴブリン軍の頑丈な歩兵を担っています。', 'Goblin_Warrior');
  add(['jungle_slime'], 'This jungle-dwelling slime swallows its meals whole and takes its time digesting them.', 'ジャングルに棲むこのスライムは獲物を丸のみし、時間をかけて消化します。', 'Jungle_Slime');
  add(['raven'], 'Terraria’s Bestiary entry repeats a familiar word from a famous raven poem.', 'Terraria の図鑑にはカラスを題材にした有名な詩を思わせる言葉が繰り返されています。', 'Raven');
  add(['shimmer_slime'], 'A dip in Shimmer has given this slime its iridescent appearance and unusual properties.', 'Shimmer に浸かったことで、虹色の見た目と不思議な性質を得たスライムです。', 'Shimmer_Slime');
  add(['undead_miner'], 'The caverns bear traces of earlier explorers, including some who never made it home.', '洞窟にはかつて訪れながら帰ることのなかった探検者の痕跡も残っています。', 'Undead_Miner');
  add(['angry_bones'], 'The Dungeon’s former inhabitants still wander its halls, driven by an enduring curse.', 'ダンジョンのかつての住人たちは今も呪いに突き動かされて広間をさまよっています。', 'Angry_Bones');
  add(['antlion'], 'A nesting antlion hides beneath the sand and defends its eggs from intruders.', '巣を作るアントリオンは砂に潜み、侵入者から卵を守ります。', 'Antlion');
  add(['antlion_swarmer'], 'The flying guardians of an antlion nest keep a watchful eye over its eggs.', 'アントリオンの巣では空を飛ぶ見張り役が卵を見守っています。', 'Antlion_Swarmer');
  add(['blood_zombie'], 'Long exposure to the Blood Moon has transformed these zombies into a blood-soaked variation.', 'Blood Moon に長くさらされたことで、血に染まる姿へと変わったゾンビです。', 'Blood_Zombie');
  add(['cochineal_beetle'], 'This cavern beetle carries a deep red substance beneath its hard exterior.', '洞窟に棲むこの甲虫は硬い体の内側に深紅の液体をたくわえています。', 'Cochineal_Beetle');
  add(['crawdad'], 'These cave-dwelling crustaceans search the cavern floor for prey to catch with their claws.', '洞窟の底を歩き回り、ハサミで捕らえる獲物を探す甲殻類です。', 'Crawdad');
  add(['cursed_skull'], 'Dark rituals have set these skulls adrift, forever pursuing the living.', '暗い儀式によって漂い始め、生者を追いかけるようになった頭蓋骨です。', 'Cursed_Skull');
  add(['dark_caster'], 'The Dungeon’s watchful mages use teleportation and water magic against intruders.', 'ダンジョンを見守る魔術師たちは侵入者に水の魔法とテレポートで応じます。', 'Dark_Caster');
  add(['demon'], 'The Underworld’s demons wield shadow magic, unlike their lesser fire-wielding kin.', 'Underworld のデーモンは炎を使う小悪魔とは異なり影の魔法を操ります。', 'Demon');
  add(['eater_of_souls'], 'Terraria’s Bestiary describes these flying Corruption creatures as embodiments of malice.', 'Terraria の図鑑ではCorruption を飛ぶこの生物は悪意の化身として描かれています。', 'Eater_of_Souls');
  add(['face_monster'], 'A hungry creature of the Crimson, distinguished by a mouth large enough to swallow its prey.', '獲物を飲み込めるほど大きな口を持つ、Crimson の飢えた生き物です。', 'Face_Monster');
  add(['fire_imp'], 'These lesser demons use Underworld magic to teleport and cast fire.', 'Underworld の魔法を使い、テレポートや炎の攻撃を繰り出す小悪魔です。', 'Fire_Imp');
  add(['ghost'], 'The Bestiary describes these wandering apparitions as envious of the living.', '図鑑では生者をうらやむように漂う亡霊として紹介されています。', 'Ghost');
  add(['gnome'], 'In Terraria, a gnome caught in sunlight can become a garden ornament.', 'Terraria では日光を浴びたノームが庭の飾りになることがあります。', 'Gnome');
  add(['goblin_archer'], 'Goblin archers support their army from a distance while their allies engage up close.', 'ゴブリンの弓兵は近くで戦う味方を後方から支援します。', 'Goblin_Archer');
  add(['goblin_peon'], 'Peons serve as ordinary foot soldiers in the Goblin Army.', 'ピオンはゴブリン軍の一般的な歩兵を務めています。', 'Goblin_Peon');
  add(['goblin_scout'], 'The Goblin Army sends scouts ahead to find places for a future invasion.', 'ゴブリン軍は侵攻先を探すため、斥候を先に送り出します。', 'Goblin_Scout');
  add(['hoplite'], 'These ancient spear-bearers still walk the marble ruins of a buried civilization.', '古代の槍使いたちは地中に埋もれた文明の大理石の遺跡を今も歩き続けています。', 'Hoplite');
  add(['ice_bat'], 'The chill of an Ice Bat can leave its prey frozen in place.', 'アイスバットの冷気は獲物の動きを凍らせてしまうことがあります。', 'Ice_Bat');
  add(['lac_beetle'], 'A beetle of the underground jungle whose secretions produce a violet dye.', '地下ジャングルに棲み、紫色の染料になる液体を持つ甲虫です。', 'Lac_Beetle');
  add(['meteor_head'], 'Meteor Heads are flying enemies associated with fallen Meteorite.', 'Meteor Head は落下した Meteorite に関連して出現する飛行型の敵です。', 'Meteor_Head');
  add(['piranha'], 'Piranhas are aquatic enemies that can appear in groups.', 'ピラニアは水中に生息する敵で、群れで現れることがあります。', 'Piranha');
  add(['salamander'], 'This cave-dwelling amphibian defends itself with a corrosive spray.', '洞窟で暮らす両生類で、身を守るために腐食性の液体を吐きます。', 'Salamander');
  add(['sand_slime'], 'Life in the dry desert has given this slime the appearance of living sand.', '乾いた砂漠に適応し、生きた砂のような姿になったスライムです。', 'Sand_Slime');
  add(['shark'], 'The Bestiary depicts the shark as a relentless ocean hunter.', '図鑑では執ように獲物を追う海の狩人として紹介されています。', 'Shark');
  add(['skeleton'], 'The Bestiary tells of an old expedition whose remains still patrol the caves.', '図鑑では昔の探検隊の亡骸が今も洞窟を巡回していると語られています。', 'Skeleton');
  add(['snatcher'], 'A sharp-toothed jungle plant that can hide in mud and reach out over a distance.', '泥の中に隠れ、離れた場所まで伸びることができる鋭い歯の植物です。', 'Snatcher');
  add(['spiked_ice_slime'], 'Prolonged cold has left this slime carrying shards of ice in its body.', '長い間冷気にさらされ、体の中に氷のかけらを持つようになったスライムです。', 'Spiked_Ice_Slime');
  add(['spiked_jungle_slime'], 'A diet of jungle thorns and toxins has left this slime covered in poisonous spikes.', 'ジャングルの毒やトゲを食べ続け、毒針に覆われたスライムです。', 'Spiked_Jungle_Slime');
  add(['squid'], 'The squid releases dark ink when threatened; its ink can also be collected.', '危険を感じると黒い墨を放ちます。その墨は集めることもできます。', 'Squid');
  add(['the_groom'], 'The Bestiary tells of a groom whose wedding ended rather badly.', '図鑑には結婚式で不運な結末を迎えた花婿として記されています。', 'The_Groom');
  add(['tomb_crawler'], 'Among Terraria’s many desert worms, the Tomb Crawler has a taste for careless explorers.', 'さまざまなワームが棲む砂漠で、不用意な冒険者を狙う一種です。', 'Tomb_Crawler');
  add(['voodoo_demon'], 'The Bestiary connects this demon’s doll to a soul bound to the world’s guardian.', '図鑑ではこのデーモンの人形と世界の守護者につながる魂の関係が語られています。', 'Voodoo_Demon');
  add(['vulture'], 'Built for desert heat, vultures are scavengers that guard their meals.', '砂漠の暑さに適応し、見つけた獲物を守る鳥です。', 'Vulture');
  add(['wall_creeper'], 'The Bestiary depicts these eight-legged hunters as patient web-spinning predators.', '図鑑では八本の脚を持ち、糸を張って辛抱強く獲物を待つ狩人として描かれています。', 'Wall_Creeper');
  add(['blue_jellyfish','pink_jellyfish'], 'The Bestiary describes the electric sting of jellyfish in Terraria.', 'Terraria の図鑑ではクラゲの電気を帯びた刺傷について説明されています。', 'Jellyfish');
  add(['golden_slime'], 'In Terraria, Golden Slimes and Pinky are both unusually easy to knock back.', 'Terraria の Golden Slime と Pinky はどちらも特にノックバックを受けやすいスライムです。', 'Pinky');
  add(['zombie'], 'The Bestiary suggests that an open door is an easy invitation for the undead.', '図鑑によれば、開けっぱなしの扉はアンデッドを招き入れることになりかねません。', 'Zombie');
  return entries;
})();
