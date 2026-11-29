// Short paraphrases of Terraria Wiki trivia and Bestiary notes, not Mod mechanics.
window.COMPANION_FLAVOR = (() => {
  const entries = {};
  const add = (ids, en, ja, article) => ids.forEach(id => {
    entries[id] = {en, ja, source: `https://terraria.wiki.gg/wiki/${article}`};
  });
  add(['maggot_zombie'],
    'Terraria’s Bestiary describes the Maggot Zombie as unaware of the maggots infesting it.',
    'Terraria の図鑑によると、Maggot Zombie は自分の体にウジがわいていることに気づいていない。', 'Maggot_Zombie');
  add(['blue_slime','green_slime','purple_slime','red_slime','yellow_slime','black_slime'],
    'A Terraria painting depicts an early encounter with a slime.',
    'Terraria の絵画には、冒険の初期にスライムと出会う場面が描かれている。', 'Slimes');
  add(['cave_bat','jungle_bat','hellbat','spore_bat'],
    'Several Terraria bats have an unused animation frame that shows them hanging upside down.',
    'Terraria のコウモリの一部には、逆さにつり下がった姿を描く未使用のアニメーションフレームがある。', 'Cave_Bat');
  add(['pinky'], 'Tiny and unusually resilient, Pinky is said to have an appetite for coins.', '小さく、並外れて打たれ強い Pinky は、コインを好んで食べるといわれている。', 'Pinky');
  add(['mother_slime'], 'The Bestiary describes these large slimes carrying their young in the depths.', '図鑑では、地下深くで子を運ぶ大型のスライムとして描かれている。', 'Mother_Slime');
  add(['ice_slime'], 'Long exposure to the cold has left ice forming across this slime’s surface.', '長く寒さにさらされたため、体の表面に氷が張っている。', 'Ice_Slime');
  add(['dungeon_slime'], 'Dungeon Slimes are drawn to keys and the cursed energy of the Dungeon.', 'Dungeon Slime は、鍵と Dungeon の呪われた力に引き寄せられる。', 'Dungeon_Slime');
  add(['umbrella_slime'], 'An umbrella may shelter its owner from rain, but its former owner discovered that it offers little protection from slime.', '傘は持ち主を雨から守れるが、かつての持ち主は、スライム相手にはほとんど役に立たないことを身をもって知った。', 'Umbrella_Slime');
  add(['demon_eye'], 'The Demon Eye inspired the appearance of several other eyes, including the Eye of Cthulhu.', 'Eye of Cthulhu を含む複数の目玉の敵は、Demon Eye をもとに外見がデザインされた。', 'Demon_Eye');
  add(['drippler'], 'Terraria’s Bestiary connects Dripplers to Demon Eyes gathered together beneath a Blood Moon.', 'Terraria の図鑑では、Drippler は Blood Moon の下に集まった Demon Eye と関連付けられている。', 'Drippler');
  add(['doctor_bones'], 'The appearance of Doctor Bones references the fictional archaeologist Indiana Jones.', 'Doctor Bones の外見は、架空の考古学者インディ・ジョーンズを題材にしている。', 'Doctor_Bones');
  add(['tim'], 'Tim shares his name with an enchanter from Monty Python and the Holy Grail.', 'Tim は『モンティ・パイソン・アンド・ホーリー・グレイル』の魔法使いと同じ名前を持つ。', 'Tim');
  add(['harpy'], 'The Harpy draws on Greek and Roman mythology, where harpies combine human and bird features.', 'Harpy のモチーフはギリシャ・ローマ神話に登場する、人と鳥の特徴を併せ持つハーピーである。', 'Harpy');
  add(['bone_serpent'], 'Terraria’s Bestiary tells of ancient serpentine rulers that shed their dark scales long ago.', 'Terraria の図鑑には、はるか昔に黒い鱗を脱ぎ捨てた蛇のような古代の支配者が記されている。', 'Bone_Serpent');
  add(['flying_fish'], 'Unlike real flying fish, which glide above water, the Flying Fish in Terraria travels through the air.', '実際のトビウオが水面の上を滑空するのに対し、Terraria の Flying Fish は空中を移動する。', 'Flying_Fish');
  add(['crimera'], 'Its name blends “crimson” with “chimera,” a creature assembled from different animals.', '名前は「crimson」と、異なる動物を組み合わせた生き物を指す「chimera」を合わせたもの。', 'Crimera');
  add(['hornet'], 'Real hornets are wasps; unlike Terraria’s hornets, they do not shoot their stingers.', '実際のスズメバチはハチの仲間で、Terraria の Hornet のように針を発射することはない。', 'Hornet');
  add(['angry_dandelion'], 'The Angry Dandelion can drop Daybloom in Terraria.', 'Terraria では、Angry Dandelion が Daybloom をドロップすることがある。', 'Angry_Dandelion');
  add(['giant_shelly'], 'Although Giant Shellies come in two colors, the Terraria banner and Bestiary depict the purple variety.', 'Giant Shelly には2色あるが、Terraria のバナーと図鑑に描かれるのは紫色の個体である。', 'Giant_Shelly');
  add(['spore_zombie'], 'The glowing fungi have taken hold of these zombies, with an appetite of their own.', '発光する菌類がゾンビに取りついている。その菌類にも食欲がある。', 'Spore_Zombie');
  add(['spore_skeleton'], 'Damp caverns provide a home for fungi growing on old bones.', '湿った洞窟では、古い骨に菌類が生える。', 'Spore_Skeleton');
  add(['undead_viking'], 'The Bestiary recalls seafaring warriors whose remains now roam icy caverns.', '図鑑に登場するのは、かつて海を渡り、今は亡骸となって氷の洞窟をさまよう戦士たちである。', 'Undead_Viking');
  add(['zombie_eskimo'], 'The Frozen Zombie was previously named Zombie Eskimo in older Terraria versions.', 'Frozen Zombie は、以前のバージョンの Terraria では Zombie Eskimo という名前だった。', 'Frozen_Zombie');
  add(['raincoat_zombie'], 'Raincoat Zombies appear at night during rain.', 'Raincoat Zombie は雨が降っている夜に出現する。', 'Raincoat_Zombie');
  add(['blood_crawler'], 'Unlike most spiders, Terraria’s Blood Crawlers are described as acting together under the Crimson’s influence.', 'Terraria の Blood Crawler は、たいていのクモとは異なり、Crimson の影響下で集団行動を取るとされる。', 'Blood_Crawler');
  add(['man_eater'], 'Terraria’s Bestiary links these carnivorous plants to the later transformation into Angry Trappers.', 'Terraria の図鑑では、この食虫植物は後に Angry Trapper へと変化する存在として描かれる。', 'Man_Eater');
  add(['fungi_bulb'], 'The Bestiary associates these bulbs with the spread of glowing fungal spores.', '図鑑では、Fungi Bulb は発光する菌類の胞子の拡散と関連付けられている。', 'Fungi_Bulb');
  add(['mushi_ladybug'], 'These ladybugs live alongside the glowing fungi of their habitat.', 'このテントウムシは、生息地の発光する菌類とともに暮らしている。', 'Mushi_Ladybug');
  add(['anomura_fungus'], 'A crab-like creature at home among glowing mushrooms, covered in fungal growth.', '光るキノコの間で暮らす、カニに似た生き物。体表には菌類が繁殖している。', 'Anomura_Fungus');
  add(['goblin_sorcerer'], 'Some goblins have a talent for working magic with shadowy energy.', 'ゴブリンの中には、影の力で魔法を操る才能を持つ者がいる。', 'Goblin_Sorcerer');
  add(['antlion_charger'], 'These swift antlions serve as the soldiers of their kind.', '素早く動くこのアリジゴクは、仲間の兵士として働く。', 'Antlion_Charger');
  add(['crab'], 'Crabs inhabit beaches and have a hard shell and two claws.', 'カニは浜辺に生息し、硬い甲羅と2本のはさみを持つ。', 'Crab');
  add(['cyan_beetle'], 'This cold-weather beetle carries a blue liquid prized for dyeing cloth.', '寒冷地に生息するこの甲虫は、布の染料として珍重される青い液体を体内に持つ。', 'Cyan_Beetle');
  add(['devourer'], 'These burrowing creatures are among the horrors associated with the Corruption.', '地中を掘り進むこの生き物は、Corruption にまつわる恐ろしい存在の一つである。', 'Devourer');
  add(['giant_worm'], 'Giant Worms are burrowing enemies encountered underground.', 'Giant Worm は地下で遭遇する、地中を掘り進む敵である。', 'Giant_Worm');
  add(['goblin_thief'], 'A nimble member of the Goblin Army, the thief favors swift, close encounters.', 'Goblin Army の身軽な一員で、素早く距離を詰めて戦うことを得意とする。', 'Goblin_Thief');
  add(['goblin_warrior'], 'Armored warriors form the sturdy infantry of the Goblin Army.', '鎧を着た戦士たちが、Goblin Army の屈強な歩兵を構成する。', 'Goblin_Warrior');
  add(['jungle_slime'], 'This jungle-dwelling slime swallows its meals whole and takes its time digesting them.', 'ジャングルにすむこのスライムは、餌を丸のみし、時間をかけて消化する。', 'Jungle_Slime');
  add(['raven'], 'Terraria’s Bestiary entry repeats a familiar word from a famous raven poem.', 'Terraria の図鑑には、ワタリガラスを題材とする有名な詩のおなじみの言葉が繰り返し出てくる。', 'Raven');
  add(['shimmer_slime'], 'A dip in Shimmer has given this slime its iridescent appearance and unusual properties.', 'Shimmer に浸かったことで、虹色に輝く外見と特異な性質を得た。', 'Shimmer_Slime');
  add(['undead_miner'], 'The caverns bear traces of earlier explorers, including some who never made it home.', '地下の洞窟には、帰還できなかった者も含め、かつての探検家たちの痕跡が残っている。', 'Undead_Miner');
  add(['angry_bones'], 'The Dungeon’s former inhabitants still wander its halls, driven by an enduring curse.', 'Dungeon のかつての住人は、今も消えない呪いに駆られ、その広間をさまよっている。', 'Angry_Bones');
  add(['antlion'], 'A nesting antlion hides beneath the sand and defends its eggs from intruders.', '巣を作ったアリジゴクは砂の下に潜み、侵入者から卵を守る。', 'Antlion');
  add(['antlion_swarmer'], 'The flying guardians of an antlion nest keep a watchful eye over its eggs.', 'アリジゴクの巣を守る飛行型の番兵は、卵を注意深く見張っている。', 'Antlion_Swarmer');
  add(['blood_zombie'], 'Long exposure to the Blood Moon has transformed these zombies into a blood-soaked variation.', 'Blood Moon に長くさらされ、全身が血に染まった変種へと変貌したゾンビである。', 'Blood_Zombie');
  add(['cochineal_beetle'], 'This cavern beetle carries a deep red substance beneath its hard exterior.', '洞窟にすむこの甲虫は、硬い外殻の内側に深紅の物質を持つ。', 'Cochineal_Beetle');
  add(['crawdad'], 'These cave-dwelling crustaceans search the cavern floor for prey to catch with their claws.', '洞窟にすむこの甲殻類は、はさみで捕まえられる獲物を探して洞窟の底を歩き回る。', 'Crawdad');
  add(['cursed_skull'], 'Dark rituals have set these skulls adrift, forever pursuing the living.', '闇の儀式によって宙をさまようようになった頭蓋骨は、永遠に生者を追い続ける。', 'Cursed_Skull');
  add(['dark_caster'], 'The Dungeon’s watchful mages use teleportation and water magic against intruders.', 'Dungeon を見張る魔術師は、テレポートと水の魔法で侵入者に対抗する。', 'Dark_Caster');
  add(['demon'], 'The Underworld’s demons wield shadow magic, unlike their lesser fire-wielding kin.', 'Underworld の Demon は影の魔法を操る。下位の同族が使うのは炎である。', 'Demon');
  add(['eater_of_souls'], 'Terraria’s Bestiary describes these flying Corruption creatures as embodiments of malice.', 'Terraria の図鑑では、Corruption の空を飛ぶこの生き物は悪意が形を得たものとされる。', 'Eater_of_Souls');
  add(['face_monster'], 'A hungry creature of the Crimson, distinguished by a mouth large enough to swallow its prey.', 'Crimson にすむ飢えた生き物で、獲物を丸のみできるほどの大きな口を持つ。', 'Face_Monster');
  add(['fire_imp'], 'These lesser demons use Underworld magic to teleport and cast fire.', 'この下位の悪魔は、Underworld の魔法でテレポートし、炎を放つ。', 'Fire_Imp');
  add(['ghost'], 'The Bestiary describes these wandering apparitions as envious of the living.', '図鑑によると、さまよう霊たちは生者をうらやんでいる。', 'Ghost');
  add(['gnome'], 'In Terraria, a gnome caught in sunlight can become a garden ornament.', 'Terraria では、日光を浴びた Gnome が庭の置物に変わることがある。', 'Gnome');
  add(['goblin_archer'], 'Goblin archers support their army from a distance while their allies engage up close.', '味方が近距離で戦う間、ゴブリンの弓兵は遠くから部隊を援護する。', 'Goblin_Archer');
  add(['goblin_peon'], 'Peons serve as ordinary foot soldiers in the Goblin Army.', 'Goblin Peon は Goblin Army の一般歩兵である。', 'Goblin_Peon');
  add(['goblin_scout'], 'The Goblin Army sends scouts ahead to find places for a future invasion.', 'Goblin Army の斥候は、次の侵攻先を見つけるために先行する。', 'Goblin_Scout');
  add(['hoplite'], 'These ancient spear-bearers still walk the marble ruins of a buried civilization.', '古代の槍兵は今も、埋もれた文明の大理石の遺跡を歩き回っている。', 'Hoplite');
  add(['ice_bat'], 'The chill of an Ice Bat can leave its prey frozen in place.', 'Ice Bat の冷気を浴びた獲物は、凍りついて動けなくなることがある。', 'Ice_Bat');
  add(['lac_beetle'], 'A beetle of the underground jungle whose secretions produce a violet dye.', '地下ジャングルにすむ甲虫で、分泌物から紫色の染料が作られる。', 'Lac_Beetle');
  add(['meteor_head'], 'Meteor Heads are flying enemies associated with fallen Meteorite.', 'Meteor Head は落下した Meteorite に関連する飛行型の敵である。', 'Meteor_Head');
  add(['piranha'], 'Piranhas are aquatic enemies that can appear in groups.', 'ピラニアは水中に生息する敵で、群れで出現することがある。', 'Piranha');
  add(['salamander'], 'This cave-dwelling amphibian defends itself with a corrosive spray.', '洞窟にすむこの両生類は、腐食性の液を吹きかけて身を守る。', 'Salamander');
  add(['sand_slime'], 'Life in the dry desert has given this slime the appearance of living sand.', '乾いた砂漠での暮らしにより、動く砂のような姿になったスライムである。', 'Sand_Slime');
  add(['shark'], 'The Bestiary depicts the shark as a relentless ocean hunter.', '図鑑では、サメは海の獲物を執拗に追う狩人として描かれている。', 'Shark');
  add(['skeleton'], 'The Bestiary tells of an old expedition whose remains still patrol the caves.', '図鑑によると、かつての探検隊の亡骸が今も洞窟を巡回している。', 'Skeleton');
  add(['snatcher'], 'A sharp-toothed jungle plant that can hide in mud and reach out over a distance.', '鋭い歯を持つジャングルの植物。泥に潜み、離れたところまで伸びることができる。', 'Snatcher');
  add(['spiked_ice_slime'], 'Prolonged cold has left this slime carrying shards of ice in its body.', '長い間寒さにさらされ、体に氷の破片を抱えるようになったスライムである。', 'Spiked_Ice_Slime');
  add(['spiked_jungle_slime'], 'A diet of jungle thorns and toxins has left this slime covered in poisonous spikes.', 'ジャングルのトゲや毒を摂取し続けた結果、全身を毒のトゲに覆われたスライムである。', 'Spiked_Jungle_Slime');
  add(['squid'], 'The squid releases dark ink when threatened; its ink can also be collected.', 'イカは危険を感じると黒い墨を吐く。その墨は採取することもできる。', 'Squid');
  add(['the_groom'], 'The Bestiary tells of a groom whose wedding ended rather badly.', '図鑑には、散々な結末を迎えた結婚式の花婿が登場する。', 'The_Groom');
  add(['tomb_crawler'], 'Among Terraria’s many desert worms, the Tomb Crawler has a taste for careless explorers.', 'Terraria の砂漠にすむ数多くのワームの中でも、Tomb Crawler は油断した探検家を好んで狙う。', 'Tomb_Crawler');
  add(['voodoo_demon'], 'The Bestiary connects this demon’s doll to a soul bound to the world’s guardian.', '図鑑では、この悪魔が持つ人形は世界の守護者に縛られた魂と結び付けられている。', 'Voodoo_Demon');
  add(['vulture'], 'Built for desert heat, vultures are scavengers that guard their meals.', '砂漠の暑さに適応したハゲワシは、死肉を漁り、見つけた餌を守る。', 'Vulture');
  add(['wall_creeper'], 'The Bestiary depicts these eight-legged hunters as patient web-spinning predators.', '図鑑では、8本脚のこの捕食者は巣を張って辛抱強く獲物を待つとされる。', 'Wall_Creeper');
  add(['blue_jellyfish','pink_jellyfish'], 'The Bestiary describes the electric sting of jellyfish in Terraria.', '図鑑には、Terraria のクラゲが電撃を伴う刺傷を与えることが記されている。', 'Jellyfish');
  add(['golden_slime'], 'In Terraria, Golden Slimes and Pinky are both unusually easy to knock back.', 'Terraria の Golden Slime と Pinky は、どちらも特にノックバックしやすい。', 'Pinky');
  add(['zombie'], 'The Bestiary suggests that an open door is an easy invitation for the undead.', '図鑑によれば、開いた扉があるとアンデッドが入り込みやすい。', 'Zombie');
  return entries;
})();
