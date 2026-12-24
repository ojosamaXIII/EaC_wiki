(() => {
  'use strict';
  const data = window.WIKI_DATA;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const strings = {
    en:{edition:'PLAYER REFERENCE',navigation:'Wiki navigation',animationSource:'Terraria Wiki · NPC animations',language:'Language',explore:'EXPLORE THE WIKI',home:'Main page',update:'Update',systems:'Game systems',companions:'Companions',factors:'Factors',medallions:'Medallions',terms:'Glossary',termsdesc:'EaC:Re-specific terms',aboutLabel:'ABOUT THIS WIKI',aboutNote:'A reference for Companions, Factors, and Medallions.',article:'Article',sourceBased:'Game reference',footer:'Enemies as Companions: Reforged is a Terraria mod. This is an independent game guide.',search:'Search by name or description…',all:'All categories',name:'Name',body:'Profile category',hp:'Base HP',atk:'Base ATK',def:'Base DEF',cost:'Command cost',innate:'Default innate Factor',category:'Category',grade:'Required Grade',baseGrade:'Reference Grade',ranks:'Ranks',effect:'Effect',back:' Back to list',showing:'entries',noResults:'No matching entries.',source:'Source sprite: Terraria Wiki',spriteMissing:'Animation unavailable',snapshot:'Game guide',intro:'Supported enemies can be registered as Companions, developed with Factors, and deployed in teams',start:'Game systems',browse:'Browse Companions',index:'Reference sections',sysdesc:'Contracts, teams, growth and combat',compdesc:'Base stats, profile categories and innate Factors',factdesc:'Abilities, categories and rank effects',meddesc:'Team-wide effects and reinforcements',welcome:'About the mod',welcomeText:'This reference documents the systems, Companions, and Factors in Enemies as Companions: Reforged. The navigation and searchable lists provide access to individual entries.',note:'Values can change as the mod develops. Individual stats can differ due to acquisition, Grade and training.',quick:'Core mechanics',quick1:'Contracts can register supported enemies as Companions.',quick2:'Companions can be organized into teams and summoned.',quick3:'Transferable Factors and training modify Companion abilities and stats.',quick4:'Combat roles and Team presets can be configured.',quick5:'Companion Teams can fight supported vanilla bosses.',quick6:'Each Team Contract has a Medallion slot.',basics:'Requirements and limitations',basic1:'Single-player only. Multiplayer is not supported.',basic2:'Bosses added by other mods are not supported.',basic3:'Requires the Luminance mod (developed against v1.0.12). Enable Luminance in tModLoader before loading this mod.',statsNote:'Species profile values exclude acquisition adjustments, Grade growth, training, and Factor effects; they are not necessarily the stats of a newly captured Companion. Reference Grade determines registration difficulty, while a captured Companion receives the Grade of the Empty Contract used.',factorNote:'Descriptions summarize in-game Factor effects. Individual entries specify aptitude, Rank, targets, and activation conditions.',notAvailable:'Not available',details:'Details',baseStats:'Base profile',animationNote:'Vanilla enemy animation; Companion appearance or behavior can differ.',imageNotice:'Animation could not be loaded. Open the Terraria Wiki source link below.',oneRank:'No rank progression',rankMax:'maximum',registered:'Registered Factors',bodyTypes:'Body types',returnHome:'Return to main page'},
    ja:{edition:'このwikiはdeepl翻訳を用いて和訳されました',navigation:"Wikiの記事一覧",animationSource:'Terraria Wiki · NPCのアニメーション',language:'言語',explore:"Wiki の案内",home:'メインページ',update:'アップデート',systems:'ゲームシステム',companions:'コンパニオン',factors:'因子',medallions:'メダリオン',terms:'用語集',termsdesc:'EaC:Re 固有の用語',aboutLabel:"この Wiki について",aboutNote:"仲間にできる敵や、因子・メダリオンの使い方を調べられる。",article:'記事',sourceBased:"ゲーム資料",footer:"Terraria のMod「Enemies as Companions: Reforged」の攻略・資料Wiki。",search:'名前・説明で検索…',all:'すべてのカテゴリ',name:'名前',body:'プロフィール分類',hp:"基礎HP",atk:"基礎ATK",def:"基礎DEF",cost:'指揮コスト',innate:'初期生得因子',category:'カテゴリ',grade:"必要Grade",baseGrade:"基準Grade",ranks:'Rank',effect:'効果',back:' 一覧へ戻る',showing:'件',noResults:"該当項目なし",source:"画像出典：Terraria Wiki",spriteMissing:"アニメーションを表示できない",snapshot:'ゲームガイド',intro:"対応する敵を捕まえてコンパニオンにし、因子で能力を変えながら育て、チームを組んで戦える",start:"ゲームシステム",browse:'コンパニオンを見る',index:"資料一覧",sysdesc:"捕まえ方・編成・育成・ボス戦",compdesc:"仲間にできる敵と、種族ごとの能力値や生得因子",factdesc:"因子の入手方法、装着条件、Rank別の効果",meddesc:"チームに付けられる補正や援軍",welcome:"このModについて",welcomeText:"初めて遊ぶ場合はゲームシステムへ。種族や因子の詳しい情報は、検索付きの一覧から確認できる。",note:"掲載値は更新で変わる場合がある。同じ種族でも入手時の条件やGrade、育成によって能力値に差が出る。",quick:"主な仕組み",quick1:"対応する敵を捕獲して、個別の契約に登録する。",quick2:"登録した仲間は、チームを組んでまとめて呼び出せる。",quick3:"育成で能力値を伸ばし、付け替え可能な因子で能力を追加できる。",quick4:"メンバーごとの戦闘ロールと、編成のプリセットを設定できる。",quick5:"対応するバニラのボスにはコンパニオンのチームで挑める。",quick6:"チーム契約1つにつきメダリオンを1個付けられる。",basics:"要件と制限",basic1:"対応プレイはシングルプレイのみ。",basic2:"対応するボスは Terraria 本編の一部。追加Modのボスは対象外。",basic3:"必要Modは Luminance（開発時は v1.0.12 を使用）。tModLoader で Luminance を有効にしてから本Modを読み込む。",statsNote:"表の能力値は種族の基準値。捕獲時の補正、Gradeによる成長、育成、因子の効果は入っていない。種族の基準Gradeは捕獲の難しさに関わり、捕獲した個体のGradeには使用した空の契約のGradeが入る。",factorNote:"一覧は主効果の早見表。適性やRankによる違いと、発動条件・対象は個別の記事で確認できる。",notAvailable:"情報なし",details:'詳細',baseStats:'基礎プロフィール',animationNote:"図は Terraria 本編の敵。コンパニオンになると見た目や動きが異なる場合がある。",imageNotice:"アニメーションの読み込みに失敗した場合は、下の出典リンクから画像を確認できる。",oneRank:"Rankの成長なし",rankMax:'が最大',registered:'収録因子',bodyTypes:'身体タイプ',returnHome:'メインページに戻る'}
  };
  let lang='en';
  try { if(window.localStorage.getItem('eacr-wiki-language')==='ja') lang='ja'; } catch (_) { /* Storage can be unavailable for local files. */ }
  const t=k=>strings[lang][k] || k;
  const pair=(en,ja)=>lang==='ja'?japanese.translate(en,ja):en;
  const factorDisplayName=name=>name.replace(/\s+Factor$/i,'');
  const innateNote=()=>pair("The listed innate Factor is the default for new Contracts. A Companion may have a different Factor after extraction or transfer.","表に載せているのは、契約を新しく入手したときの生得因子。取り外したり移し替えたりすると、実際の装着内容は変わる。");
  function factorLink(id){if(!id)return '—';const factor=data.factors.find(f=>f.id===id);return factor?`<a href="#factor/${encodeURIComponent(factor.key)}">${esc(lang==='ja'?factor.nameJa:factor.name)}</a>`:esc(id.replaceAll('_',' '));}
  const content=$('#content');
  function pageTitle(title, lead=''){return `<h1>${esc(title)}</h1>${lead?`<p class="lede">${esc(lead)}</p>`:''}`}
  function setUI(page){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('active',el.dataset.page===page));document.querySelector('nav')?.setAttribute?.('aria-label',t('navigation'));$('#breadcrumb').textContent=t(page);}
  function home(){content.innerHTML=`<section class="hero"><div class="eyebrow">${t('snapshot').toUpperCase()} · ${pair('TERRARIA MOD','TerrariaのMod')}</div><h1>Enemies as Companions:<br>Reforged</h1><p>${t('intro')}</p><div class="hero-links"><a class="button" href="#systems">${t('start')} </a><a class="button secondary" href="#companions">${t('browse')}</a></div></section><h2>${t('index')}</h2><div class="portal-grid">${[['systems','tutorial_book.png','sysdesc'],['companions','contract_documents.png','compdesc'],['factors','factor_complete_collection.png','factdesc'],['medallions','team_contract_book.png','meddesc']].map(([p,i,d])=>`<a class="portal" href="#${p}"><img class="portal-icon" src="assets/${i}" alt=""><b>${t(p)} </b><small>${t(d)}</small></a>`).join('')}</div><section><h2>${t('basics')}</h2><div class="box"><ul>${[1,2,3].map(n=>`<li>${t('basic'+n)}</li>`).join('')}</ul></div></section><div class="columns"><section><h2>${t('welcome')}</h2><p>${t('welcomeText')}</p><div class="notice">${t('note')}</div></section><section><h2>${t('quick')}</h2><div class="box"><ul>${[1,2,3,4,5,6].map(n=>`<li>${t('quick'+n)}</li>`).join('')}</ul></div></section></div>`}
  function maggotManipulationFigure(){
    const caption=pair('A Maggot Zombie Companion with four Dr. Man Fly Tokens.', "Maggot Zombie の周囲に並ぶ4体の Dr. Man Fly トークン。");
    return `<figure class="update-figure"><img src="assets/updates/v0.150/maggot-manipulation.png" alt="${esc(caption)}"><figcaption>${esc(caption)}</figcaption></figure>`;
  }
  function update(){
    content.innerHTML=pageTitle(t('update'))+`
      <details class="update-version" open>
        <summary class="button"><h2>0.171 <small><time datetime="2026-12-20">${pair("December 20, 2026", "2026年12月20日")}</time></small></h2></summary>
        <p>${pair('Added dedicated icons for <a href="#companion/angry_tumbler">Angry Tumbler</a> and <a href="#companion/snow_flinx">Snow Flinx</a>.', '<a href="#companion/angry_tumbler">Angry Tumbler</a> と <a href="#companion/snow_flinx">Snow Flinx</a> の専用アイコンを追加した。')}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.170 <small><time datetime="2026-12-20">${pair("December 20, 2026", "2026年12月20日")}</time></small></h2></summary>
        <h3>${pair("New Companions and innate Factors", "新しいコンパニオンと生得因子")}</h3>
        <ul>
          <li>${pair('The <a href="#companion/angry_tumbler">Angry Tumbler</a> rolls through enemies. Its innate Factor, <a href="#factor/ThornyTwig">Thorny Twig</a>, leaves thorns on the ground as it moves.', '<a href="#companion/angry_tumbler">Angry Tumbler</a> は転がって敵に体当たりする。生得因子 <a href="#factor/ThornyTwig">Thorny Twig</a> の効果で通った地面にトゲを残す。')}</li>
          <li>${pair('The <a href="#companion/snow_flinx">Snow Flinx</a> chases enemies on foot. Its innate Factor, <a href="#factor/SnowyFur">Snowy Fur</a>, fires furballs and increases knockback dealt and received by 50%.', '<a href="#companion/snow_flinx">Snow Flinx</a> は地上で敵を追いかける。生得因子 <a href="#factor/SnowyFur">Snowy Fur</a> は毛玉を発射し、与えるノックバックと受けるノックバックをともに50%増やす。')}</li>
        </ul>
        <h3>${pair("Combat and movement", "戦闘と移動")}</h3>
        <p>${pair('With Snowy Fur, damaging body hits, including Yo-Yo, consume 10% of stored <a href="#factor/Cold">Cold</a> instead of 20%. The temperature drop remains 20% of the pre-hit reserve.', 'Snowy Fur を併用すると、ヨーヨーを含む本体攻撃でダメージを与えたときの <a href="#factor/Cold">Cold</a> の消費量が蓄積量の20%から10%に減る。敵の温度は従来どおり命中前の蓄積量の20%分下がる。')}</p>
        <p><a href="#companion/blue_jellyfish">Blue Jellyfish</a>${pair(', ', '、')}<a href="#companion/pink_jellyfish">Pink Jellyfish</a>${pair(', and ', '、')}<a href="#companion/squid">Squid</a>${pair(' now hop on land like Blue Slimes.', ' は陸上で Blue Slime のように跳ねて移動するようになった。')}</p>
        <p>${pair("Reduced repeated checks during targeting, Factor activation, and Magma Splatter rendering.", "標的の探索、因子の発動、Magma Splatter の描画で重複する処理を減らした。")}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.160 <small><time datetime="2026-12-14">${pair("December 14, 2026", "2026年12月14日")}</time></small></h2></summary>
        <h3>${pair("Companion summoning and recall", "コンパニオンの召喚と呼び戻し")}</h3>
        <ul><li>${pair("Unified the handling of direct Contract summons and recalls, along with Team summons, recalls, and respawns. The shared paths use individual Contract identity so that two Contracts for the same species can still identify their own Companions.", "個別の契約による召喚・呼び戻しと、チームの召喚・呼び戻し・復帰の処理を整理した。同じ種族の契約を複数持っていても、契約ごとの識別情報で対応するコンパニオンを判別する。")}</li><li>${pair("Consolidated how Companions select and register appearance variants. Existing individuals keep the same appearance selection.", "コンパニオンの外見バリエーションを選択・登録する処理を共通化した。既存個体の外見の選ばれ方は維持される。")}</li></ul>
        <h3>${pair("Combat visuals and interface", "戦闘演出とインターフェース")}</h3>
        <ul><li>${pair("Unified the rendering of several body effects, including Cold, Calm, Red Heat, Sandpit, Revenge, Fresh Green Breeze, Simple Chanting, and Viral Order. Drippler projectiles from Companions and the Sobbing Medallion now use shared projectile behavior.", "Cold、Calm、Red Heat、Sandpit、Revenge、Fresh Green Breeze、Simple Chanting、Viral Order などの外見エフェクトの描画処理を共通化した。コンパニオンと Sobbing Medallion の Drippler の投射物も、共通の処理を使うようになった。")}</li><li>${pair("Unified text wrapping and truncation across the tutorial, reference books, Combat and Team panels, and Factor displays. Tutorial and reference prose can wrap at text boundaries without splitting a combined character.", "チュートリアル、図鑑、Combat とチームの画面、因子表示で、テキストの折り返しと省略処理を共通化した。チュートリアルと図鑑の本文では、結合文字を途中で分割せずに折り返す。")}</li></ul>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.154 <small><time datetime="2026-12-14">${pair("December 14, 2026", "2026年12月14日")}</time></small></h2></summary>
        <h3>${pair("Lava Slime and new Factors", "Lava Slime と新しい因子")}</h3>
        <ul><li>${pair("<a href='#companion/lava_slime'>Lava Slime</a> can now be captured as a hopping Companion. Its Contract starts with <a href='#factor/MagmaSplatter'>Magma Splatter</a> as its innate Factor and <a href='#factor/Temperature'>Temperature</a> already equipped.", "<a href='#companion/lava_slime'>Lava Slime</a> を捕獲して、跳ねて移動するコンパニオンにできる。新しい契約には生得因子の <a href='#factor/MagmaSplatter'>Magma Splatter</a> と、装着済みの <a href='#factor/Temperature'>Temperature</a> が付く。")}</li><li>${pair("<a href='#factor/MagmaSplatter'>Magma Splatter</a> sheds damaging magma when the wearer survives a hit. The wearer shrinks and can regain size and heal by touching its own magma.", "<a href='#factor/MagmaSplatter'>Magma Splatter</a> の装備者は被弾して生き残ると溶岩を撒いて縮む。自分の溶岩に触れると大きさとHPが回復する。")}</li><li>${pair("<a href='#factor/Temperature'>Temperature</a> grants the wearer lava immunity and gives the owner Lava Charm protection. Higher Ranks add Obsidian Skin, lava fishing, and Hellfire on eligible hits.", "<a href='#factor/Temperature'>Temperature</a> の装備者は溶岩ダメージを受けず、プレイヤーには Lava Charm の保護を付与する。Rank が上がると Obsidian Skin、溶岩釣り、条件を満たす命中への Hellfire 付与が解放される。")}</li></ul>
        <h3>${pair("Dyes and Team capacity", "染料とチーム容量")}</h3>
        <ul><li>${pair("The Dye Trader now exchanges eligible dyes for Dye Tokens and sells <a href='#factor/DyeSense'>Dye Sense</a> for 1 Gold Coin. <a href='#factor/DyeSense'>Dye Sense</a> highlights eligible dye plants while the wearer supports its owner and can double the output when the owner crafts dye.", "染料商人が対象の染料を Dye Token に交換し、<a href='#factor/DyeSense'>Dye Sense</a> を金貨1枚で販売するようになった。<a href='#factor/DyeSense'>Dye Sense</a> は装備者がプレイヤーを支援している間に対象の染料植物を目立たせ、プレイヤーが染料を作ると完成数を2倍にすることがある。")}</li><li>${pair("The craftable Colorful Team Medallion adds 0.25 Bloody Capacity to its Team Contract.", "Colorful Team Medallion を作成できるようになった。装着先の Team Contract の Bloody Capacity を0.25増やす。")} <a href="#medallions">${t('medallions')}</a></li></ul>
        <h3>${pair("Combat and interface", "戦闘とインターフェース")}</h3>
        <ul><li>${pair("Several Factors now use targeting ranges suited to the wearer's body. Detection plays a sound when its extra gem drops.", "一部の因子は装備者の身体に応じた索敵範囲を使う。Detection で追加の宝石が出ると効果音が鳴る。")}</li><li>${pair("Updated Lightning Strike's charging visuals and refined text and socket displays in the Contract and Team interfaces.", "Lightning Strike の充電演出を更新し、契約・チーム画面のテキストや因子スロットの表示を調整した。")}</li></ul>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.153 <small><time datetime="2026-12-03">${pair("December 3, 2026", "2026年12月3日")}</time></small></h2></summary>
        <h3>${pair("Empty Contract crafting", "空の契約のレシピ")}</h3>
        <p>${pair("The Grade I Empty Contract now has a separate recipe for each of the eight supported wood types. Each recipe requires 5 pieces of the same wood type and 1 Gel. Different wood types can no longer be combined in a single craft.", "Grade I の空の契約のレシピを、対応する8種類の木材ごとに分けた。どのレシピも同じ種類の木材5個とジェル1個が必要。1回の作成で異なる種類の木材を混ぜることはできない。")}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.152 <small><time datetime="2026-12-03">${pair("December 3, 2026", "2026年12月3日")}</time></small></h2></summary>
        <h3>${pair("Factor Bag", "Factor Bag")}</h3>
        <p>${pair("Factor Bag adds 16 saved slots per character for individual Factors. The same contents are available from Contract Tuning and the Factor Complete Collection.", "Factor Bag は因子専用の収納。キャラクターごとに16枠あり、1枠に因子を1個保管できる。契約調整と Factor Complete Collection のどちらを開いても、同じバッグを使える。")}</p>
        <p>${pair("If Terraria's normal pickup destinations, including the Void Vault when available, cannot accept a loose Factor, it goes into a free Factor Bag slot.", "落ちている因子を拾うとき、Terraria の通常の拾得先に入らなければ、Factor Bag の空き枠に入る。Void Vault が利用できる場合は、バッグより先に Void Vault への収納を試みる。")}</p>
        <figure class="update-figure"><img src="assets/updates/v0.152/factor_bag.gif" alt="${pair("Opening and using the Factor Bag.", "Factor Bag を開いて収納枠に因子を移す操作。")}"><figcaption>${pair("Opening and using the Factor Bag.", "Factor Bag の開き方と因子の出し入れ。")}</figcaption></figure>
        <h3>${pair("Crafting and Factor controls", "レシピと因子の装着操作")}</h3>
        <ul><li>${pair("The Grade I Empty Contract recipe now accepts any combination of 5 Wood, Boreal Wood, Palm Wood, Rich Mahogany, Ebonwood, Shadewood, Pearlwood, or Ash Wood, plus 1 Gel.", "Grade I の空の契約の材料が、対象の木材5個と Gel 1個になった。木材は Wood、Boreal Wood、Palm Wood、Rich Mahogany、Ebonwood、Shadewood、Pearlwood、Ash Wood から選べる。異なる種類を組み合わせてもよい。")}</li><li>${pair("In Contract Tuning, a Factor can be dragged directly from the Factor Bag onto an eligible socket. Pressing a filled socket with an empty cursor picks up its Factor immediately.", "契約調整で、バッグ内の因子を装着条件を満たすスロットまでドラッグして装着できる。何も持っていないカーソルで因子入りのスロットをクリックすると、ボタンを押した瞬間に因子がカーソルに移る。")}</li></ul>
        <h3>${pair("Factor balance", "因子の効果の変更")}</h3>
        <ul>
          <li><a href="#factor/BubbleShield">Bubble Shield</a> — ${pair("When a protective bubble breaks, Bubble Shield restores half the damage taken from that hit, rounded down.", "防護泡が割れた一撃で受けたダメージの半分だけ、装備者のHPが回復する。回復量の小数点以下は切り捨てる。")}</li>
          <li><a href="#factor/PredatoryFeeding">Predatory Feeding</a> — ${pair("During Feeding, incoming hit damage is multiplied by (100 + 5 × Grade)% and then increased by 2. This also applies to hits on worm segments.", "装備者が Feeding 中に攻撃を受けると、その一撃のダメージに (100 + 5 × Grade)% を掛け、計算結果に2を加える。ワーム型の装備者は、胴体の節に当たった攻撃でも同じ補正を受ける。")}</li>
        </ul>
        <h3>${pair("Visual effects and fixes", "エフェクトと不具合修正")}</h3>
        <ul><li>${pair("Updated capture effects and the visuals for Essence casting, healing, Bubble Shield, Moisture, Ice Guardian, lightning, projectiles, explosions, and Clock Up.", "捕獲、Essence の詠唱、HP回復のほか、Bubble Shield、Moisture、Ice Guardian、雷撃、飛び道具、爆発、Clock Up のエフェクトを変更した。")}</li><li>${pair("Fresh Green Breeze can now dissolve its casting circle once when the countdown ends without a healing target. Old worm segments are also prevented from attaching to a newly spawned head that reuses the same slot.", "Fresh Green Breeze のカウントダウンが終わった時点で回復対象がいなければ、魔法陣が消える演出を1回だけ再生する。また、新しいワームの頭部が以前と同じ内部スロットに出現しても、以前の胴体の節が新しい頭部につながらないようにした。")}</li></ul>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.151 <small><time datetime="2026-11-30">${pair("November 30, 2026", "2026年11月30日")}</time></small></h2></summary>
        <h3>${pair("Getting started and Team management", "初回召喚からチーム編成まで")}</h3>
        <p>${pair("This update focuses on the path from a first Companion to Team play. It clarifies the next steps through an in-game hint and interface changes, and makes targeted balance adjustments while preserving the core gameplay experience.", "初めてコンパニオンを召喚したプレイヤーがチーム編成へ進みやすいよう、ヒントと操作画面を見直した。基本の遊び方を保ちつつ、一部の効果も調整した。")}</p>
        <ul>
          <li>${pair("The first direct summon displays a one-time hint explaining the basic summon and introducing the Team Contract.", "個別の契約で初めてコンパニオンを直接召喚したときに、召喚方法と Team Contract を紹介するヒントが一度だけ表示される。")}</li>
          <li>${pair("Closing the Team editor after changing the active Team's members, combat roles, or Medallion attempts to resummon that Team with the new settings. Resummoning an active Team costs 20 mana, and the Team Contract tooltip now lists the cost.", "召喚中のチームで編成メンバー、戦闘ロール、メダリオンのいずれかを変えて編集画面を閉じると、変更後の設定で再召喚を試みる。再召喚に必要なマナは20。必要量は Team Contract のツールチップで確認できる。")}</li>
          <li>${pair("An inventory toggle resets saved EaC:Re window positions.", "インベントリのボタンから、EaC:Re のウィンドウを初期位置に戻せるようになった。")}
            <figure class="update-figure"><img src="assets/updates/v1.51/ui-reset.png" alt="${pair('The window position reset toggle in the inventory.', '保存したウィンドウ位置を初期化するインベントリのボタン。')}"><figcaption>${pair('The Reset EaC:Re window positions toggle in the inventory.', '「Reset EaC:Re window positions」でウィンドウを初期位置に戻せる。')}</figcaption></figure>
          </li>
        </ul>
        <h3>${pair("Combat and balance", "戦闘時の挙動と効果の変更")}</h3>
        <ul>
          <li>${pair("Combat 1 role damage modifiers now apply during exploration. The recorded Team can also be recognized while its Team Contract is held on the cursor.", "探索時にも Combat 1 のロールによるダメージ補正がかかる。Team Contract をカーソルでつかんでいるときも、その契約に記録されたチームを認識する。")}</li>
          <li>${pair("<a href='#factor/FreshGreenBreeze'>Fresh Green Breeze</a> waits for an eligible healing target before starting its cooldown.", "<a href='#factor/FreshGreenBreeze'>Fresh Green Breeze</a> のクールダウンは、回復条件を満たす対象が現れてから始まる。")}</li>
          <li>${pair("During <a href='#factor/PredatoryFeeding'>Predatory Feeding</a>'s Feeding effect, each incoming hit deals 2 + 3 × Grade extra damage to the wearer. This applies to hits on worm segments as well.", "この版では、<a href='#factor/PredatoryFeeding'>Predatory Feeding</a> の Feeding が続いている間、装備者が受ける一撃ごとのダメージに 2 + 3 × Grade を加える。ワーム型の装備者は胴体の節で受けた攻撃にもこの補正がかかる。")}</li>
        </ul>
        <p>${pair("The current content covers pre-Hardmode.", "この版のコンテンツはハードモード突入前まで。")}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.150 <small><time datetime="2026-11-29">${pair("November 29, 2026", "2026年11月29日")}</time></small></h2></summary>
        <h3>${pair("Maggot Zombie and <a href='#factor/MaggotManipulation'>Maggot Manipulation</a>", "Maggot Zombie と <a href='#factor/MaggotManipulation'>Maggot Manipulation</a>")}</h3>
        <p>${pair('The <a href="#companion/maggot_zombie">Maggot Zombie</a> can now be captured as a Companion. Its default innate Factor, <a href="#factor/MaggotManipulation">Maggot Manipulation</a>, periodically releases Maggot Tokens.', "<a href=\"#companion/maggot_zombie\">Maggot Zombie</a> を捕獲対象に追加した。新規契約に入っている生得因子 <a href=\"#factor/MaggotManipulation\">Maggot Manipulation</a> は、一定間隔でウジのトークンを出す。")}</p>
        <p>${pair("After 12 seconds, surviving maggots transform into Dr. Man Fly Tokens if a slot is available. These Tokens throw Toxic Flasks that inflict Poisoned and apply <a href='#factor/Pestilence'>Pestilence</a>. They release toxic clouds when they disappear. Maggots that die early or cannot transform spread <a href='#factor/Pestilence'>Pestilence</a> nearby.", "ウジが12秒間生き残り、変身先に空き枠があれば、Dr. Man Fly トークンに変身する。変身後は Toxic Flask を投げて敵に Poisoned と <a href='#factor/Pestilence'>Pestilence</a> を付与し、消滅時に毒の雲を残す。ウジが12秒経つ前に死ぬか、時間が経っても変身できなければ、付近の敵に <a href='#factor/Pestilence'>Pestilence</a> を広げる。")}</p>
        ${maggotManipulationFigure()}
        <p>${pair("Active <a href='#factor/MaggotManipulation'>Maggot Manipulation</a> larvae from the same wearer count toward the six slots contributed by <a href='#factor/Scavenger'>Scavenger</a>.", "<a href='#factor/Scavenger'>Scavenger</a> が増やす6枠には、同じ装備者の <a href='#factor/MaggotManipulation'>Maggot Manipulation</a> が出した生存中のウジも数える。")}</p>
        <h3>${pair("Battle, movement, and interface", "バトル、移動、表示の変更")}</h3>
        <ul>
          <li>${pair("During Battle, King Slime now teleports four tiles above its Companion target's feet.", "バトルで King Slime がコンパニオンを狙って瞬間移動するときは、対象の足元を基準に4タイル上へ移動する。")}</li>
          <li>${pair("Adjusted Battle compatibility with Terraria Overhaul's dodge roll. Wall of Flesh summoning uses vanilla placement if the right-side spawn adjustment cannot be applied.", "バトル中の Terraria Overhaul の回避ロールとの互換処理を見直した。Wall of Flesh を右側に出現させる補正が使えない場合は、バニラの処理で召喚位置を決める。")}</li>
          <li>${pair("Ground-crawling Companions with ranged spacing maintain their distance more reliably. Dr. Man Fly Tokens spread out while following and attacking.", "地面をはい、敵と距離を取って戦うコンパニオンが間合いを保ちやすくなった。Dr. Man Fly トークンは追従時も攻撃時も互いに距離を取る。")}</li>
          <li>${pair("Giant Shelly uses its shell-spin frame while spinning and landing, and hides hooks launched during those states.", "Giant Shelly は、回転中と着地時に殻を回す画像を表示する。その間に撃ったフックは画面に表示しない。")}</li>
          <li>${pair("Revised Factor tooltips and Combat summaries, including the display of <a href='#factor/Feather'>Feather</a>'s Body aptitude values.", "因子のツールチップと Combat の概要表示を見直した。<a href='#factor/Feather'>Feather</a> の Body 適性に対応する値の表示も変更した。")}</li>
        </ul>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.141 <small><time datetime="2026-11-27">${pair("November 27, 2026", "2026年11月27日")}</time></small></h2></summary>
      <h3>${pair("Golden Slime Contract exchange", "契約学者との Golden Slime Contract 交換")}</h3>
      <p>${pair("The Contract scholar now exchanges one Black Slime Contract, one Yellow Slime Contract, one Red Slime Contract, and 10 Gold Coins for a Grade I Golden Slime Contract. This exchange replaces the Work Bench recipe.", "Grade I の Golden Slime Contract は、契約学者に Black Slime Contract、Yellow Slime Contract、Red Slime Contract 各1個と金貨10枚を渡して入手する。この交換が従来の作業台レシピに代わる。")}</p>
      <p>${pair("With the required items in the inventory, select <strong>Reward</strong> and then <strong>Pay 10 Gold</strong> to confirm. Favorited Contracts, Contracts assigned to a team, and Contracts with a summoned Companion cannot be exchanged. Innate and equipped Factors from the exchanged Contracts drop at the player's feet.", "材料をインベントリに入れて契約学者に話しかけ、<strong>Reward</strong> → <strong>Pay 10 Gold</strong> の順に選ぶ。お気に入りの契約、チームに登録済みの契約、対応するコンパニオンを召喚している契約は渡せない。渡した契約に入っていた生得因子と装備因子は、プレイヤーの足元に落ちる。")}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>v0.14 <small><time datetime="2026-11-27">${pair("November 27, 2026", "2026年11月27日")}</time></small></h2></summary>
      <h3>${pair("Companion nicknames", "ニックネームの設定")}</h3>
      <p>${pair("Companions can now be named in Contract Tuning. A nickname adds 6 maximum HP.", "契約調整からコンパニオンに名前を付けられる。ニックネームが付いている個体は、最大HPが6高くなる。")}</p>
      <figure class="update-figure"><img src="assets/updates/v0.14/nickname_1.png" alt="${pair("A nickname in Contract Tuning.", "契約調整画面の名前欄に設定済みのニックネームが表示される。")}"><figcaption>${pair("A nickname in Contract Tuning.", "契約調整画面でのニックネームの表示。")}</figcaption></figure>
      <figure class="update-figure"><img src="assets/updates/v0.14/nickname_2.png" alt="${pair("The Companion's nickname and HP in the world.", "召喚したコンパニオンに付けた名前とHPの表示。")}"><figcaption>${pair("The Companion's nickname and HP in the world.", "召喚後に表示されるニックネームとHP。")}</figcaption></figure>
      <h3>${pair("Overhead icons", "ロールと敗北の表示")}</h3>
      <p>${pair("Role icons now appear above visible Companions. A separate icon appears and breaks apart when a Companion is defeated.", "画面に見えているコンパニオンの頭上に、ロールを示すアイコンが付いた。コンパニオンが倒れたときは、敗北用のアイコンが現れて砕ける。")}</p>
      <figure class="update-figure"><img src="assets/updates/v0.14/team_1.png" alt="${pair("Attack, Defense, and Apoyar icons above Companions.", "Attack、Defense、Apoyar を示す頭上表示。")}"><figcaption>${pair("Attack, Defense, and Apoyar icons above Companions.", "頭上のアイコンで各コンパニオンのロールを確認できる。")}</figcaption></figure>
      <p><a href="#systems">${t('systems')}</a></p>
      <h3>Deadly Eye</h3>
      <figure class="update-figure"><img src="assets/updates/v0.14/deadly_eye.png" alt="${pair("The Deadly Eye in flight.", "空を飛ぶ Deadly Eye の姿。")}"><figcaption>${pair("The Deadly Eye in flight.", "Deadly Eye は空中を移動する。")}</figcaption></figure>
      <p>${pair("The Deadly Eye is a flying enemy with four segmented branches that share 400 HP. It can appear near the surface during a Blood Moon and deals 12 contact damage.", "Deadly Eye は、節に分かれた4本の枝を持つ飛行型の敵。枝は全体で400HPを共有する。ブラッドムーンの間に地表付近に出現することがあり、触れると12ダメージを受ける。")}</p>
      <p>${pair("A Leaping Eye summons the Deadly Eye from above. It is crafted at a Work Bench with 2 Lenses and 1 Lesser Healing Potion.", "Leaping Eye を使うと、上空に Deadly Eye が出現する。Leaping Eye は作業台で Lens 2個と Lesser Healing Potion 1個から作れる。")}</p>
      <h3>${pair("Other changes", "そのほかの追加・変更点")}</h3>
      <ul>
        <li>${pair("The first successful registration with an Empty Contract unlocks the Contract scholar, who first appears near world spawn. Speaking to the scholar grants one favorited Team Contract per character. The First Companion Contract achievement now completes upon successful registration and has a dedicated icon.", "空の契約で初めて敵の登録に成功すると、契約学者がワールドの初期スポーン地点付近に現れる。話しかけると、キャラクターごとに1個、お気に入りに設定された Team Contract を受け取れる。実績 First Companion Contract は、初回の登録成功で解除され、専用アイコンも付いた。")}</li>
        <li>${pair("With Contracts for exactly two of Salamander, Giant Shelly, and Crawdad in the inventory, the scholar's Reward button grants a Grade II Contract for the missing species once per character.", "Salamander、Giant Shelly、Crawdad の契約のうち、インベントリにあるものがちょうど2種なら、学者の Reward で残る1種の Grade II 契約を受け取れる。受け取りはキャラクターにつき1回。")}</li>
        <li>${pair("Capturing an enemy now preserves supported appearance variants for Angry Bones, Antlion Charger, Antlion Swarmer, Crawdad, Demon Eye, Giant Shelly, Hornet, Salamander, Skeleton, Spore Zombie, and Zombie. Capture also recognizes additional size variants of Zombies, Skeletons, Hornets, Crimeras, and Eaters of Souls.", "Angry Bones、Antlion Charger、Antlion Swarmer、Crawdad、Demon Eye、Giant Shelly、Hornet、Salamander、Skeleton、Spore Zombie、Zombie は、捕獲した個体が対応する外見違いであれば、その姿を引き継ぐ。Zombie、Skeleton、Hornet、Crimera、Eater of Souls では、捕獲できるサイズ違いの種類も増えた。")}</li>
        <li>${pair("Bald Zombies, Female Zombies, and Torch Zombies can now be captured as Zombies. The mushroom-hat variant can be captured as a Spore Zombie. Maggot Zombies can no longer be captured as Zombies.", "Bald Zombie、Female Zombie、Torch Zombie は、捕獲すると Zombie として登録される。キノコの帽子をかぶった個体は Spore Zombie として登録される。この版で Maggot Zombie は Zombie の捕獲対象から外れた。")}</li>
        <li>${pair("The Golden Slime Contract recipe now uses one Black Slime Contract, one Yellow Slime Contract, one Red Slime Contract, and 10 Gold Coins at a Work Bench.", "この版では、作業台で Black Slime Contract、Yellow Slime Contract、Red Slime Contract 各1個と金貨10枚を使い、Golden Slime Contract を作成する。")}</li>
      </ul>
      </details>
    `;
  }
  function systems(){content.innerHTML=pageTitle(t('systems'),pair("Acquisition, team organization, training, and combat mechanics for Companions.","仲間を捕獲し、チームを編成して戦うまでの手順と、能力の伸ばし方を解説する。"))+`
    <h2>${pair('Getting started','最初のコンパニオンを仲間にする')}</h2>
    <p>${pair("Companions are obtained by defeating supported enemies with an Empty Contract. Registered Companions can then be organized into teams and customized with Factors.","空の契約の魔法弾で敵にとどめを刺すと、対応する種族を仲間にできることがある。登録後はチームへ加えたり、因子を付け替えて能力を変えたりできる。")}</p>
    <ol><li>${pair("A Grade I Empty Contract can be crafted from 5 pieces of the same supported wood type and 1 Gel.", "対応する木材のうち同じ種類を5個とジェルを1個使い、Grade I の空の契約（Empty Contract (Grade I)）を作る。")} ${pair("Supported wood types are Wood, Boreal Wood, Palm Wood, Rich Mahogany, Ebonwood, Shadewood, Pearlwood, and Ash Wood.", "材料に使えるのは Wood、Boreal Wood、Palm Wood、Rich Mahogany、Ebonwood、Shadewood、Pearlwood、Ash Wood。")}</li><li>${pair("Defeating a supported enemy with an Empty Contract magic bolt attempts registration. Each failed attempt increases the next chance for the same species when the same Contract is used.","捕獲に対応する敵に空の契約の魔法弾でとどめを刺す。登録に失敗したら、同じ空の契約を使って同じ種族を倒すと、次は高い確率で抽選を受けられる。")}</li><li>${pair("Right-clicking a Companion Contract in the inventory displays its stats and Factors. A Team Contract allows several Companions to be organized into a group.","捕獲後はインベントリで個別のコンパニオン契約を右クリックし、能力値と因子を確認する。複数の仲間を一緒に編成するには Team Contract を使う。")}</li></ol>
    <p>${pair("The following sections describe capture, combat roles, growth, and Factor sockets.","捕獲の抽選、戦闘ロール、育成と因子の付け替えについては、以下の各項目を参照。")}</p>
    <h2>${pair('Contract scholar','契約学者')}</h2><div class="scholar-intro"><img src="assets/npc_ojo_sama_test.gif" alt="${pair('Contract scholar','契約学者')}"><div><p>${pair('The Contract scholar is a town NPC who provides guidance and sells books and Contracts. Contract Documents and Factor Complete Collection display registered Companions and Factors when used from the inventory.',"契約学者は、遊び方を案内し、本と契約を販売する街のNPC。捕獲済みのコンパニオンを確認するには Contract Documents、取得済みの因子を確認するには Factor Complete Collection をインベントリから使う。")}</p><p>${pair('Obtained Contracts and Factors are recorded automatically. After the requirements are met, the Reward dialogue option grants Medallions. Previously obtained Medallions are also sold by the scholar.',"契約と因子は入手した時点で記録に載る。メダリオンは、個別の報酬条件を満たしてから学者に話しかけ、Reward を選ぶと受け取れる。一度手に入れたメダリオンは学者の店にも並ぶ。")}</p><p><a href="#medallions">${t('medallions')}</a></p></div></div>
    <h2>${pair('Contracts & capture','空の契約による捕獲')}</h2><p>${pair('Each Companion is represented by an individual Contract. An Empty Contract fires a magic bolt; defeating a supported enemy with the bolt attempts to register it. Capture with an Empty Contract is currently single-player only.',"コンパニオン1体につき個別の契約が1つある。空の契約で放った魔法弾が対応する敵にとどめを刺すと、登録の抽選が行われる。この捕獲方法はシングルプレイ専用。")}</p><p>${pair('Base registration chance is 10% × the Empty Contract’s Grade, reduced if the species reference Grade is higher. Defeating the same species with the same Empty Contract adds 8 percentage points (4 if the Contract is below the species reference Grade). Chance is capped at 100%. A successful capture uses the Empty Contract’s Grade.',"登録の基本確率は 10% × 空の契約のGrade。種族の基準Gradeが契約のGradeを上回ると、基本確率に減算が入る。失敗するたび、同じ空の契約で同じ種族を狙う次回の確率に8パーセントポイントを加える。契約のGradeが種族の基準Gradeを下回る場合、加算量は4パーセントポイント。確率の上限は100%。捕獲した個体のGradeは、使った空の契約のGradeで決まる。")}</p>
    <div class="box"><h3>${pair('Capture chance example',"登録確率の計算例")}</h3><p>${pair('If the species reference Grade is 1, 2, or at least 3 Grades above the Empty Contract, subtract 6, 8, or 9 percentage points respectively. The chance is checked before the current lethal hit adds its bonus. For example, an unused Grade I Empty Contract starts at 2% against a reference Grade III species: 10% − 8%. If that attempt fails, its next attempt against the same species starts at 6%, after the 4-point bonus.',"種族の基準Gradeが空の契約より1高ければ6、2高ければ8、3以上高ければ9パーセントポイントを基本確率から引く。今回のとどめに対する抽選は、今回分の加算が入る前の確率で行う。未使用の Grade I の契約で基準 Grade III の種族を倒した場合、初回は 10% − 8パーセントポイントで2%。失敗すると4パーセントポイントが加わり、同じ契約で同じ種族を狙う次回の確率は6%になる。")}</p></div>
    <h2>${pair("Companion nicknames", "ニックネームの付け方")}</h2>
    <p>${pair("In Contract Tuning, click Edit Nickname next to the Companion's name, enter a nickname, and click the same button to save it. Save a blank nickname to restore the default name. A nickname adds 6 maximum HP and appears in Contract Tuning, team displays, and on the summoned Companion.", "契約調整で名前の横にある編集アイコンをクリックする。カーソルを重ねると Edit Nickname と表示される。名前を入力し、同じアイコンをもう一度クリックして保存する。入力欄を空にして保存すると初期名に戻る。ニックネームを付けた個体は最大HPが6増え、契約調整画面、チーム表示、召喚中の個体に設定した名前が表示される。")}</p>
    <figure class="update-figure"><img src="assets/updates/v0.14/nickname_1.png" alt="${pair("A nickname in Contract Tuning.", "契約調整画面の名前欄に設定済みのニックネームが表示される。")}"><figcaption>${pair("A nickname in Contract Tuning.", "契約調整画面でのニックネームの表示。")}</figcaption></figure>
    <figure class="update-figure"><img src="assets/updates/v0.14/nickname_2.png" alt="${pair("The Companion's nickname and HP in the world.", "召喚したコンパニオンに付けた名前とHPの表示。")}"><figcaption>${pair("The Companion's nickname and HP in the world.", "召喚後に表示されるニックネームとHP。")}</figcaption></figure>
    <h2>${pair('Team Contracts & combat','チームの編成と召喚')}</h2><p>${pair('A Team Contract groups individual Companions. Its default capacity is 3.0 Command cost, and the combined cost of its registered members must fit within that capacity. The Team Contract also has a Medallion socket. A Companion Contract can instead be summoned directly; the Direct roster has at most three Companions.',"Team Contract に個別の契約を登録してチームを編成できる。初期状態では、登録メンバーの指揮コストの合計が3.0以内に収まる必要がある。Team Contract にはメダリオンを付ける枠もある。個別の契約で直接召喚する Direct では、同時に最大3体まで召喚できる。")}</p><p>${pair('Right-click a Companion Contract in the inventory to open Contract Tuning; if a training item is held on the cursor, the click requests training instead. Right-click a Team Contract in the inventory to open its team screen. Using the Team Contract summons the team; right-clicking while holding it recalls active team Companions.',"インベントリで個別のコンパニオン契約を右クリックすると契約調整（Contract Tuning）が開く。カーソルで育成アイテムをつかんでいる場合、同じ操作でその個体の育成を試みる。Team Contract をインベントリで右クリックするとチーム編集画面を開く。Team Contract を使用するとチームを召喚し、手に持った状態で右クリックすると召喚中のチームメンバーを呼び戻して召喚を解除する。")}</p><p>${pair('Defeated Companions are not lost; they return through a recovery process. Tokens follow separate rules.',"コンパニオンが倒れても契約は残り、復帰の処理を経て再び使えるようになる。トークンには別のルールが適用される。")}</p>
    <p><img class="mini" src="assets/status/bloody_capacity_icon.png" alt=""><strong>Bloody Capacity</strong> ${pair('shows the used and maximum team capacity and information about summoned Companions.', "では、チームが消費している指揮コスト、コスト上限、召喚中のコンパニオンの情報を確認できる。")}</p>
    <p><img class="mini" src="assets/status/deadly_capacity_icon.png" alt=""><strong>Deadly Capacity</strong> ${pair('shows the number of Direct Companions, up to 3. While any are active, Team summoning and Companion revival or defeat prevention are blocked. Right-click the icon to dismiss all direct Companions.',"には、直接召喚で活動中のコンパニオンが何体いるかが表示される。上限は3体。直接召喚中の個体がいる間は、チームの召喚と、コンパニオンの復活・敗北回避が無効になる。このアイコンを右クリックすると、直接召喚中の全個体を召喚解除する。")}</p>
    <h2>${pair('Combat Command roles','戦闘ロールの設定')}</h2><p>${pair('Combat Command has three configurable Combat setups. During a Battle, participating members grant their Team the following role effects. Outside special battles, Custom Combat 1 is selected automatically.',"Combat Command では Combat の設定を3種類登録できる。バトル中に発生するチームへの効果は、参加メンバーのロールに応じて決まる。特殊なバトルの外では Custom Combat 1 が自動で適用される。")}</p><div class="table-wrap"><table><thead><tr><th>${pair('Role','ロール')}</th><th>${pair('Behavior and Team effect','個体の挙動とチーム補正')}</th></tr></thead><tbody><tr><td><b>Attack</b></td><td>${pair('Attacks the target; Team damage increases by 5% per participating Attack member. Factor healing to other allies is reduced to 25%; self-healing is unchanged.',"狙っている敵を攻撃する。バトルに参加している Attack 1体につき、チームの与ダメージが5%増える。Attack の個体が因子でほかの味方を回復すると、回復量は通常の25%。自分自身への回復にはこの減少がかからない。")}</td></tr><tr><td><b>Defense</b></td><td>${pair('Deals 25% damage, takes 66% damage, and receives three times the knockback. Team damage taken decreases by 5% per participating Defense member. Factor healing to other allies is reduced to 25%; self-healing is unchanged.',"Defense の個体は、通常の25%のダメージを与え、通常の66%のダメージを受ける。受けるノックバックは通常の3倍。バトルに参加している Defense 1体につき、チームの被ダメージが5%減る。Defense の個体が因子でほかの味方を回復する場合、回復量は通常の25%。自分自身への回復にはこの減少がかからない。")}</td></tr><tr><td><b>Apoyar</b></td><td>${pair('Keeps a safer distance. Offensive Factor damage is 25%, while Team Factor healing increases by 10% per participating Apoyar member.',"敵から距離を取って行動し、攻撃用の因子で与えるダメージは通常の25%になる。バトルに参加している Apoyar 1体につき、チームが因子で回復する量が10%増える。")}</td></tr></tbody></table></div><p>${pair('A Companion with the Command Factor equipped behaves as Apoyar, but its selected role still counts toward role costs and Team bonuses.',"Command を付けた個体の行動は Apoyar になる。ロールに応じたコストとチーム補正は、プレイヤーが割り当てたロールで計算する。")}</p>
    <h3>${pair("Overhead icons", "ロールと敗北のアイコン")}</h3>
    <p>${pair("Visible Companions display their assigned Attack, Defense, or Apoyar icon overhead. A separate icon indicates an unassigned role. These icons match Combat Command and show the assigned role even when the Command Factor changes the Companion's behavior. On defeat, a separate icon briefly appears overhead and breaks apart.", "画面に見えているコンパニオンの頭上に、Combat Command と同じ Attack、Defense、Apoyar のアイコンが表示される。未設定の場合は専用のアイコンが付く。Command 因子で行動が変わっても、頭上に表示するロールはプレイヤーが割り当てたもの。コンパニオンが倒れたときは、敗北用のアイコンが短時間現れて砕ける。")}</p>
    <figure class="update-figure"><img src="assets/updates/v0.14/team_1.png" alt="${pair("Attack, Defense, and Apoyar icons above Companions.", "Attack、Defense、Apoyar を示す頭上表示。")}"><figcaption>${pair("Attack, Defense, and Apoyar icons above Companions.", "頭上のアイコンで各コンパニオンのロールを確認できる。")}</figcaption></figure>
    <h2>${pair('Growth & Grade','能力値の育成と Grade の昇格')}</h2><p>${pair("HP, ATK and DEF depend on the species profile, acquisition, Grade, training and inherited bonuses. Training uses are shared across the three stats; after ten uses a Companion can be promoted, subject to material and Grade restrictions. There is no per-Companion level or EXP system.","HP、ATK、DEF は種族ごとの基礎値、入手時の補正、Grade、育成、継承ボーナスで変わる。どの能力値を育成しても同じ回数に数え、合計10回に達した個体は、素材とGradeの条件を満たせば昇格できる。個体別のレベルやEXPはない。")}</p><p>${pair('The first training gain for each stat is +16 HP, +1.6 ATK or +2.6 DEF; repeated gains to that stat decay by 10%. Each use also grants 10% of the current gain for each of the other two stats. Promotion resets each stat’s decay. HP training increases maximum HP without healing.',"それぞれの能力値を初めて選んで育成したときの増加量は、HPが16、ATKが1.6、DEFが2.6。同じ能力値を選んで育成するたびに、その能力値の次回の増加量が10%減る。育成1回につき、選ばなかった2項目にも、それぞれの現在の増加量の10%が加わる。昇格すると3項目の減衰が解除される。HPを育成した場合、増えるのは最大HPで、現在HPは回復しない。")}</p><div class="notice">${pair('Training currently stops after nine combined uses at Grade IV. The displayed species base values are not final combat stats.',"現行版の Grade IV では、育成は3項目合わせて9回まで。種族ページの基礎値は、育成や各種の補正を加える前の値。")}</div>
    <h2>${pair("Factor Bag", "Factor Bag")}</h2><p>${pair("Factor Bag adds 16 saved slots per character for individual Factors. The same contents are available from Contract Tuning and the Factor Complete Collection.", "Factor Bag は因子専用の収納。キャラクターごとに16枠あり、1枠に因子を1個保管できる。契約調整と Factor Complete Collection のどちらを開いても、同じバッグを使える。")}</p><p>${pair("Click the bag button with an empty cursor to open it, like accessing a Piggy Bank. Release a Factor over the bag button to put it in the first free slot. Use the open slots to store, retrieve, or swap Factors by hand.", "何もつかんでいない状態で Factor Bag のボタンをクリックすると、貯金箱と同じように収納枠が開く。カーソルで因子をつかみ、バッグのボタン上で離すと、最初の空き枠に収納する。開いた収納枠では、因子を入れる、取り出す、別の因子と交換する操作ができる。")}</p><p>${pair("If Terraria's normal pickup destinations, including the Void Vault when available, cannot accept a loose Factor, it goes into a free Factor Bag slot.", "落ちている因子を拾うとき、Terraria の通常の拾得先に入らなければ、Factor Bag の空き枠に入る。Void Vault が利用できる場合は、バッグより先に Void Vault への収納を試みる。")}</p><p>${pair("In Contract Tuning, a Factor can be dragged directly from the Factor Bag onto an eligible socket. Pressing a filled socket with an empty cursor picks up its Factor immediately.", "契約調整で、バッグ内の因子を装着条件を満たすスロットまでドラッグして装着できる。何も持っていないカーソルで因子入りのスロットをクリックすると、ボタンを押した瞬間に因子がカーソルに移る。")}</p>
    <figure class="update-figure"><img src="assets/updates/v0.152/factor_bag.gif" alt="${pair("Opening and using the Factor Bag.", "Factor Bag を開いて収納枠に因子を移す操作。")}"><figcaption>${pair("Opening and using the Factor Bag.", "Factor Bag の開き方と因子の出し入れ。")}</figcaption></figure>
    <h2>${pair('Factors & aptitude','因子スロットの使い方と適性')}</h2><p>${pair('Factors provide abilities and can be innate or equipped. Each Factor occupies one socket. Innate and equipped Factors can be extracted, installed and transferred; each Factor retains its identity and progression. Required Grade, available sockets and uniqueness are separate checks. Aptitude 0 does not by itself prevent equipping a Factor.',"コンパニオンは因子を通じて能力を得る。生得因子もあとから付けた因子も1個で1枠を使い、外した因子を別の個体に付け替えても、その因子の識別情報と育成の進み具合は引き継がれる。装着には必要Grade、空き枠、重複制限の条件を満たす必要がある。適性が0でも、装着条件を満たせば装着できる。")}</p><p>${pair('In Contract Tuning, click a filled socket with an empty cursor to pick up its Factor. Hold one Factor item and click an unlocked empty socket to install it, or a filled socket to swap the two. Both left and right click work. Multiplayer socket synchronization is not implemented.',"因子を外すには、カーソルに何も持たず契約調整で因子入りのスロットをクリックする。因子を1個つかんでいる場合、解放済みの空きスロットをクリックすると装着し、因子入りのスロットをクリックすると2つの因子を入れ替える。いずれも左右どちらのクリックでも操作できる。マルチプレイ時のスロット同期は未実装。")}</p><p><a href="#factors">${t('factors')} </a></p><h2>${pair('Glossary',"用語集")}</h2><p>${pair('Words such as Token and AP are explained on the ',"トークンや AP の意味は")} <a href="#terms">${t('terms')}</a>${pair(' page.',"にまとまっている。")}</p><p>${pair('For Terraria basics, see the official',"Terraria の基本操作や進め方は、公式 Wiki の")} <a href="https://terraria.wiki.gg/wiki/Guide:Getting_started" target="_blank" rel="noopener">${pair('getting started guide',"初心者ガイド")}</a>${pair('.',"を参照できる。")}</p>`}
  const TERM_SECTIONS=[
    [['Contracts & capture','契約と捕獲'],[
      ['Contract','契約','An item that stands for a Companion or a team. Each Companion is held by its own individual Contract, and a Team Contract holds a whole team.',"コンパニオンやチームを管理するアイテム。コンパニオン1体は個別の契約に、チームの編成はチーム契約に記録する。"],
      ['Empty Contract','空の契約','A blank Contract, in Grades I–IV. Defeating a supported enemy with its magic bolt attempts registration; on success it becomes that species’ Companion Contract, and the captured Companion takes the Empty Contract’s Grade. A Grade I Empty Contract can be crafted from 5 pieces of the same supported wood type and 1 Gel.',"敵を登録するためのアイテム。Grade I～IV がある。魔法弾で対応する敵にとどめを刺すと登録の抽選が行われる。成功した契約はコンパニオン契約に変わり、捕獲した個体は使用した空の契約のGradeを引き継ぐ。Grade I は、対応する木材のうち同じ種類を5個とジェル1個で作れる。"],
      ['Registration','登録','The capture roll made when an Empty Contract’s bolt defeats an enemy. Base chance is 10% × the Contract’s Grade, minus 6/8/9 points when the species’ reference Grade is 1/2/3 or more higher; each failed attempt with the same Contract against that species adds +8 points (+4 when below the reference Grade), up to 100%. The chance is checked before the current hit adds its bonus.',"空の契約の魔法弾で対応する敵にとどめを刺すと、登録の成否を抽選する。基本確率は契約のGrade × 10%。種族の基準Gradeが契約より1段階高ければ6、2段階なら8、3段階以上なら9パーセントポイント差し引く。同じ契約で同じ種族の登録に失敗すると、次回の確率に8パーセントポイントを加える。契約が基準Gradeを下回るときの加算は4パーセントポイント。確率は最大100%で、今回のヒットによる加算は今回の抽選に含めない。"],
      ['Companion','コンパニオン','An enemy registered as an ally through an individual Contract. Its combat stats depend on its species profile, acquisition, Grade, training, and Factors.',"敵を捕獲して個別の契約に登録すると、味方として召喚できる。戦闘時の能力値は、種族の基礎能力値、入手時の補正、Grade、育成、因子で変わる。"],
      ['Contract scholar','契約学者','A town NPC who gives advice and sells books and Contracts. Contracts and Factors are recorded automatically once obtained. Speaking to the scholar and choosing Reward after meeting the requirements grants Medallions. Medallions obtained once can also be bought from the shop.',"本や契約を販売し、プレイの助言をくれるタウンNPC。契約と因子は入手すると自動で記録される。メダリオンの入手条件を満たしたら、学者に話しかけて Reward を選ぶ。受け取ったことのあるメダリオンは店でも買える。"]
    ]],
    [['Growth','成長'],[
      ['Grade','Grade','A Companion Contract’s growth tier. Ten combined training uses promote it to the next Grade; Grades I–IV are currently supported (Grade V and beyond are not implemented). Grade also sets an Empty Contract’s base registration chance and unlocks Factor sockets.',"コンパニオン契約の成長段階。Grade I～III では、育成が通算10回に達し、必要素材などの条件を満たすと昇格できる。現在の最高段階は Grade IV。コンパニオン契約では因子スロットの解放、空の契約では登録の基本確率に関わる。"],
      ['Training','育成','Raising a Companion’s HP, ATK and DEF with training items in Contract Tuning. Uses are shared across the three stats: the first gain for a stat is +16 HP, +1.6 ATK or +2.6 DEF, repeated gains to the same stat decay by 10%, and each use also grants 10% of the other two stats’ current gains. Promotion resets each stat’s decay, and HP training raises maximum HP without healing.',"契約調整で育成アイテムを使い、最大HP・ATK・DEFを伸ばす。各能力値を最初に選んだときの増加量は順に16、1.6、2.6。同じ能力値を選ぶたび、その能力値の次回の増加量は10%減る。選ばなかった2項目も、その時点の各増加量の10%分ずつ伸びる。3項目とも同じ育成回数に数え、昇格で増加量の減衰がリセットされる。最大HPが増えても現在HPは回復しない。"],
      ['Contract Tuning','契約調整','The screen opened by right-clicking a Companion Contract in the inventory: the Contract Summary, Factor sockets, training and promotion. If a training item is on the cursor, the right-click requests training instead.',"インベントリでコンパニオン契約を右クリックして開く。契約の概要を確認し、因子の付け替え、育成、昇格を行う。育成アイテムをカーソルで持って右クリックした場合は、画面を開く操作が育成の操作に変わる。"]
    ]],
    [['Factors','因子'],[
      ['Factor','因子',`An ability a Companion can hold, either innate or equipped, one per socket. Each Factor keeps its own identity and progression, and can be extracted, installed and transferred between Companions. ${data.factors.length} Factors are registered across six categories.`,`コンパニオンに能力を与える。生得因子と装備因子のどちらも1個につき1スロットを使う。取り外しや別のコンパニオンへの装着を行っても、因子の個体と成長は引き継がれる。登録数は6カテゴリで計${data.factors.length}種。`],
      ['Innate Factor','生得因子','The Factor a Companion has by default for its species. It occupies the innate socket and can be extracted and transferred like any other Factor.',"新しいコンパニオン契約の生得枠に最初から入っている因子。種類は種族で決まる。取り外して別のコンパニオンに移すこともできる。"],
      ['Factor socket','因子スロット','A slot on a Companion that holds one Factor. Including the innate socket, a Companion has three sockets at Grade III; a fourth is planned to unlock at Grade VI and is currently unavailable. Equipping checks the Factor’s Required Grade, an open socket and uniqueness separately, and aptitude 0 alone never prevents equipping.',"因子を1個入れるための枠。Grade III では生得枠を含めて3枠を使える。4枠目は Grade VI で解放予定。装着時は必要Grade、空き枠、重複制限をそれぞれ確認する。適性が0でも、これらの装着条件を満たせば装着できる。"],
      ['Aptitude','適性','A Companion’s affinity, from 0 to 3, for each of the six Factor categories: Essence, Tactics, Technique, Body, Kin and Anomaly. Many Factor effects scale with the wearer’s aptitude in the Factor’s category.',"コンパニオンが Essence、Tactics、Technique、Body、Kin、Anomaly の各カテゴリに持つ0～3の値。多くの因子は、装備したコンパニオンの該当カテゴリの適性で効果量が変わる。"],
      ['Rank','Rank','A Factor’s own growth stage: 1, 2, 3, then MASTER. Factor effects often scale with Rank. Some Factors have no Rank progression.',"因子の成長段階。Rankが成長する因子は1、2、3、MASTERの順に上がる。効果量がRankで変わる因子も多い。"],
      ['AP','AP','Growth points a Factor earns, mainly when enemies drop loot coins; AP is granted once per Factor, not once per body. Accumulating AP raises the Factor’s Rank. Some Factors have no AP growth.',"因子の成長に使うポイント。主に敵が戦利品としてコインを落としたときに入る。付与は身体の数に関係なく、因子1個につき1回。APがたまるとRankが上がる。APが成長しない因子もある。"]
    ]],
    [['Teams & combat','チームと戦闘'],[
      ['Team Contract','チーム契約','A Contract that registers several Companions as one team. Its default capacity is 3.0 Command cost, it has one Medallion socket, and team presets are saved to it. Using the Team Contract summons the team; right-clicking while holding it recalls the active members.',"複数のコンパニオンをまとめて召喚するための契約。編成時の指揮コスト上限は初期状態で3.0。メダリオンを1個装着でき、編成プリセットもこのアイテムに保存する。使用するとチームを召喚し、手に持って右クリックすると召喚中のメンバーを呼び戻す。"],
      ['Command cost','指揮コスト','The cost of fielding one Companion. The combined cost of a Team Contract’s members must fit within its capacity.',"コンパニオンをチームに入れるときに使う枠の量。メンバー全員の指揮コストの合計が、チーム契約の容量以下になるように編成する。"],
      ['Direct summon','Direct 召喚','Summoning Companions straight from their individual Contracts, up to three, instead of through a Team Contract. While any Direct Companion is active, Team summoning and Companion revival are blocked.',"個別の契約を使ってコンパニオンを呼び出す操作。Direct で同時に呼び出せるのは最大3体。Direct で呼び出した個体が1体でも出ている間は、チームを召喚できず、コンパニオンの復活も行えない。"],
      ['Combat Command','Combat Command','The team orders screen. Three Custom Combat setups (1, 2 and 3) assign a role to each member; role bonuses apply during Team Boss Battles, and outside special battles Custom Combat 1 is selected automatically. Settings save automatically and cannot be edited during a Battle Session.',"チームの各メンバーにロールを設定する画面。Custom Combat 1～3 に個別の設定を保存できる。チームボス戦ではロールの補正が適用され、特殊な戦闘の外では Custom Combat 1 が自動で選ばれる。設定は自動保存。Battle Session 中は編集できない。"],
      ['Role','ロール','The battle assignment given to each team member: Attack, Defense or Apoyar. Attack members attack the target and add +5% team damage each; Defense members deal 25% damage, take 66% damage, taunt in turns, and reduce team damage taken by 5% each; Apoyar members keep their distance, deal 25% offensive Factor damage, and add +10% team Factor healing each. A Companion with the Command Factor behaves as Apoyar, but its selected role still counts toward role costs and team bonuses.',"各メンバーに割り当てる戦闘時の役割。Attack は敵を攻撃し、1体につきチームの与ダメージを5%増やす。Defense は交代で敵を挑発し、自分の与ダメージが通常の25%、被ダメージが通常の66%になる。Defense 1体につき、チームの被ダメージも5%減る。Apoyar は敵との距離を保ち、自分の攻撃系因子のダメージが通常の25%になる。Apoyar 1体につき、チームの因子による回復量が10%増える。Command を装備した個体の行動は Apoyar になり、コストとチーム補正は割り当てたロールで計算する。"],
      ['Team Boss Battle','チームボス戦','A special battle against a supported vanilla boss using a Companion Team. Combat Command role bonuses apply, and team settings and presets are locked while the battle lasts.',"チームを編成して対応するバニラのボスに挑む特別な戦闘。Combat Command のロール補正が働く。戦闘が終わるまでチーム設定とプリセットは変更できない。"],
      ['Preset','プリセット','A saved team setup stored on a Team Contract: its members and their roles for Custom Combat 1, 2 and 3. Applying a preset only changes the setup; summon the team to deploy it.',"メンバーと Custom Combat 1～3 のロール設定をまとめてチーム契約に保存したもの。プリセットを適用すると編成が切り替わる。その編成で出撃するにはチームの召喚が必要。"],
      ['Medallion','メダリオン','An item equipped in a Team Contract’s single Medallion socket, granting effects or reinforcements to the whole team. A Medallion is first obtained through the Contract scholar’s Reward, and afterwards can also be bought from the shop.',"チーム契約の専用枠に1個装着できるアイテム。チーム全体に補正を与えたり援軍を呼んだりする。最初の1個は契約学者の Reward で受け取り、以降は店でも購入できる。"]
    ]],
    [['Entities & other mechanics','召喚体とその他の仕組み'],[
      ['Token','トークン','A temporary entity summoned by a Factor’s effect, such as a Bee Token, Spider Token or Slime Token. Tokens are not Companions: they have no Contract, Factors or AP of their own, they follow their summoner’s Combat Command, and they disappear when the summoner is defeated or vanishes, or when the Factor is removed. Some Tokens have Hit HP instead of ordinary HP and DEF, and Tokens follow their own rules rather than Companions’ defeat and recovery rules.',"因子で一時的に呼び出す召喚体。Bee、Spider、Slime などがあり、召喚者の Combat Command に従う。契約・因子・APを個別には持たず、召喚者が倒れるか消えると消滅する。召喚に使った因子を外した場合も消滅する。通常のHPとDEFの代わりに Hit HP を使う種類もあり、倒されたときや復帰の扱いはトークン固有のルールで決まる。"],
      ['Soul form','魂形態','The form Caster-type Companions travel in: they move as a soul and materialize to attack or cast.',"Caster 系コンパニオンは移動中に魂となり、攻撃や詠唱を行うときに実体を取る。"],
      ['Return cooldown','復帰クールダウン','The waiting time after a Companion is defeated before it can return. Defeated Companions are not lost; while a Direct Companion is active, revival is blocked entirely.',"倒れたコンパニオンが再び出られるようになるまでの待ち時間。敗北後も契約と個体は残る。Direct 召喚中の個体がいる間は復活できない。"],
      ['Bloody Capacity / Deadly Capacity','Bloody Capacity / Deadly Capacity','Status displays for summoned Companions. Bloody Capacity shows the used and maximum team capacity and information about summoned Companions. Deadly Capacity shows the number of Direct Companions, up to three; right-click its icon to dismiss all Direct Companions.',"召喚中の状態を確認する表示。Bloody Capacity ではチーム容量の使用量と上限、召喚中の個体の情報を確認できる。Deadly Capacity には Direct の召喚数が最大3体まで表示される。そのアイコンを右クリックすれば Direct の召喚を一括で解除できる。"],
      ['Contract Documents / Factor Complete Collection','Contract Documents / Factor Complete Collection','Reference books used from the inventory to browse registered Companions and Factors. The Contract scholar sells books such as these.',"登録したコンパニオンや因子をインベントリから閲覧できる図鑑。契約学者の店で購入できる。"]
    ]]
  ];
  function termSlug(en){return en.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
  const japanese=window.installWikiJapanese(strings,TERM_SECTIONS,data);
  const TERM_INDEX=TERM_SECTIONS.flatMap(([,rows])=>rows.map(([en,ja,de,dj])=>({slug:termSlug(en),en,ja,de,dj})));
  function escRe(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
  function linkTerms(root){
    const names=new Map();
    for(const {slug,en,ja} of TERM_INDEX){
      for(const name of (lang==='ja'?[en,ja]:[en])){
        for(const alias of [name,...name.split(' / ')]){
          if(!alias)continue;
          names.set(alias.toLowerCase(),slug);
          if(/^[A-Za-z]/.test(alias))names.set((alias+'s').toLowerCase(),slug);
        }
      }
    }
    if(lang==='ja')names.set('\u76f4\u63a5\u53ec\u559a','direct-summon');
    const alternatives=[...names.keys()].sort((a,b)=>b.length-a.length).map(name=>{
      const start=/^[a-z0-9]/.test(name)?'(?<![a-z0-9_])':'';
      const end=/[a-z0-9]$/.test(name)?'(?![a-z0-9_])':'';
      return start+escRe(name)+end;
    });
    const pattern=new RegExp(alternatives.join('|'),'gi');
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
      const parent=node.parentElement;
      return node.nodeValue.trim()&&parent&&!parent.closest('a,summary,button,label,select,table thead,tr[id^="term-"] > td:first-child,svg,script,style')
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }});
    const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){
      const text=node.nodeValue;
      const fragment=document.createDocumentFragment();
      const ownTerm=node.parentElement.closest('tr[id^="term-"]')?.id;
      let offset=0;
      for(const match of text.matchAll(pattern)){
        const slug=names.get(match[0].toLowerCase());
        if(ownTerm==='term-'+slug)continue;
        fragment.appendChild(document.createTextNode(text.slice(offset,match.index)));
        const link=document.createElement('a');
        link.className='term-ref';
        link.href='#terms/'+slug;
        link.dataset.term=slug;
        link.textContent=match[0];
        fragment.appendChild(link);
        offset=match.index+match[0].length;
      }
      if(!offset)continue;
      fragment.appendChild(document.createTextNode(text.slice(offset)));
      node.replaceWith(fragment);
    }
  }
  let termPop=null,termPopTimer=null;
  function ensureTermPop(){if(termPop)return termPop;termPop=document.createElement('div');termPop.id='term-pop';termPop.addEventListener('mouseenter',()=>clearTimeout(termPopTimer));termPop.addEventListener('mouseleave',()=>{termPopTimer=setTimeout(hideTermPop,250)});document.body.appendChild(termPop);return termPop}
  function showTermPop(ref){const x=TERM_INDEX.find(t=>t.slug===ref.dataset.term);if(!x)return;const pop=ensureTermPop();pop.innerHTML=`<strong>${esc(lang==='ja'?x.ja:x.en)}</strong><p>${esc(lang==='ja'?x.dj:x.de)}</p><a href="#terms/${x.slug}">${pair('Open in the glossary →',"用語集の項目を開く →")}</a>`;pop.style.display='block';const r=ref.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;pop.style.left=Math.min(Math.max(4,r.left),Math.max(4,window.innerWidth-pw-4))+'px';const below=r.bottom+6;pop.style.top=(below+ph<=window.innerHeight-4?below:Math.max(4,r.top-ph-6))+'px'}
  function hideTermPop(){if(termPop)termPop.style.display='none'}
  function terms(focusId){content.innerHTML=pageTitle(t('terms'),pair('Terms specific to EaC:Re, following the in-game wording.',"EaC:Re 独自の用語をゲーム画面の表記とともに確認できる。"))+TERM_SECTIONS.map(([h,rows])=>`<h2>${esc(lang==='ja'?h[1]:h[0])}</h2><div class="table-wrap"><table><tbody>${rows.map(([en,ja,de,dj])=>`<tr id="term-${termSlug(en)}"><td><b>${esc(lang==='ja'?ja:en)}</b></td><td>${esc(lang==='ja'?dj:de)}</td></tr>`).join('')}</tbody></table></div>`).join('');if(focusId){requestAnimationFrame(()=>{const el=document.getElementById('term-'+focusId);if(el){el.scrollIntoView({block:'center'});el.classList.add('term-flash');setTimeout(()=>el.classList.remove('term-flash'),1900);}})}}
  function factorIcon(category){return `<img class="factor-mini" src="assets/factor_${esc(category.toLowerCase())}.png?v=2" alt="">`}
  function makeFilters(type){return `<div class="filters"><input id="search" type="search" placeholder="${t('search')}" aria-label="${t('search')}">${type==='factors'?`<select id="category" aria-label="${t('category')}"><option value="">${t('all')}</option>${[...new Set(data.factors.map(x=>x.category))].sort().map(x=>`<option>${esc(x)}</option>`).join('')}</select><label class="sort-label" for="sort">${pair('Sort by','\u4e26\u3079\u66ff\u3048')}</label><select id="sort"><option value="name">${t('name')}</option><option value="category">${t('category')}</option><option value="grade">${t('grade')}</option><option value="ranks">${t('ranks')}</option></select><select id="direction" aria-label="${pair('Sort direction','\u4e26\u3073\u9806')}"><option value="asc">${pair('Ascending','\u6607\u9806')}</option><option value="desc">${pair('Descending','\u964d\u9806')}</option></select>`:`<label class="sort-label" for="companion-sort">${pair('Sort by','\u4e26\u3079\u66ff\u3048')}</label><select id="companion-sort"><option value="name">${t('name')}</option><option value="cost">${pair('Command cost: highest first','\u6307\u63ee\u30b3\u30b9\u30c8\u306e\u9ad8\u3044\u9806')}</option>${['Essence','Tactics','Technique','Body','Kin','Anomaly'].map(c=>`<option value="${c}">${esc(c)} ${pair('aptitude: highest first',"適性の高い順")}</option>`).join('')}</select>`}</div><p class="count" id="count"></p><div class="table-wrap"><table><thead id="head"></thead><tbody id="rows"></tbody></table></div>`}
  function profileCategory(body){return body==='RootedTurret'?'Caster':body}
  function statusCards(ids,factorKey){
    const statuses=window.WIKI_STATUSES||{};
    return `<div class="status-list">${ids.map(id=>{const e=statuses[id];if(!e)return '';const name=lang==='ja'?e.ja:e.en,description=lang==='ja'?e.descJa:e.desc,note=window.FACTOR_STATUS_NOTES?.[factorKey]?.[id];
      return `<article class="status-card">${e.icon?`<img class="status-icon" src="assets/status/${esc(e.icon)}" alt="">`:`<span class="status-no-icon" title="${pair('No separate in-game icon',"ゲーム内の専用アイコンなし")}" aria-hidden="true">—</span>`}<div><strong>${esc(name)}</strong> <span class="status-kind">${e.kind==='buff'?pair('Buff / beneficial effect','バフ・有利な効果'):pair('Debuff / harmful effect','デバフ・不利な効果')}</span><p>${esc(description)}</p>${note?`<p>${esc(lang==='ja'?note.ja:note.en)}</p>`:''}${e.icon?'':`<small>${pair('No separate in-game icon',"ゲーム内の専用アイコンなし")}</small>`}</div></article>`}).join('')}</div>`;
  }
  const SCALE_ITEM=String.raw`(?:[+-]?\d+(?:\.\d+)?[-~～〜]\d+(?:\.\d+)?|[+-]?\d+(?:\.\d+)?|x\d+(?:\.\d+)?)`;
  function scaleLists(line){
    const re=new RegExp(SCALE_ITEM+String.raw`(?:/${SCALE_ITEM}){3}%?`,'g');
    const out=[];let m;
    while((m=re.exec(line))){
      const raw=m[0],items=raw.replace(/%$/,'').split('/');
      const before=line[m.index-1]||'',after=line[m.index+raw.length]||'';
      if(before==='/'||/[\d.]/.test(before)||after==='/')continue;
      if(items.length===4&&items[0]==='0'&&items[1]==='1'&&items[2]==='2'&&items[3]==='3')continue;
      out.push({start:m.index,end:m.index+raw.length,raw,items,pct:raw.endsWith('%')});
    }
    return out;
  }
  function scaleMarkers(line){
    const out=[];
    const patterns=[
      [/(?:Essence|Tactics|Technique|Body|Kin|Anomaly)\s*aptitude\s*\(?0\/1\/2\/3\)?/gi,'apt'],
      [/(?:Essence|Tactics|Technique|Body|Kin|Anomaly)適性（?0\/1\/2\/3）?/g,'apt'],
      [/\(aptitude 0\/1\/2\/3\s*:/gi,'apt'],
      [/適性0\/1\/2\/3で/g,'apt'],
      [/0\/1\/2\/3\s*[:で]/g,'apt'],
      [/Rank 1\/2\/3(?:\/MASTER)?/g,'rank'],
      [/1\/2\/3\/MASTER/g,'rank'],
      [/by Rank\b/g,'rank'],
      [/Rank limits/g,'rank'],
      [/Rank順に/g,'rank'],
      [/Rankごと/g,'rank'],
      [/(?:Essence|Tactics|Technique|Body|Kin|Anomaly)\s*aptitude/gi,'apt'],
      [/(?:Essence|Tactics|Technique|Body|Kin|Anomaly)適性/g,'apt'],
      [/適性順に/g,'apt']
    ];
    for(const [re,axis] of patterns){let m;while((m=re.exec(line)))out.push({start:m.index,end:m.index+m[0].length,axis});}
    return out;
  }
  function scaleTable(axis,items,pct){
    const tiers=axis==='rank'?['1','2','3','MASTER']:['0','1','2','3'];
    let vals=items.slice();
    const sign=/^[+-]/.test(vals[0])?vals[0].charAt(0):'';
    if(sign)vals=vals.map(v=>/^\d+(?:\.\d+)?$/.test(v)?sign+v:v);
    if(pct)vals=vals.map(v=>v+'%');
    return `<span class="scale-wrap"><table class="scale"><thead><tr>${tiers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody><tr>${vals.map(v=>`<td>${esc(v)}</td>`).join('')}</tr></tbody></table></span>`;
  }
  function factorTextRenderer(currentKey){
    const targets=new Map();
    for(const factor of data.factors){
      for(const name of [factor.name,factor.nameJa,factor.masterName,factor.masterNameJa]){
        if(!name)continue;
        targets.set(name,factor.key);
        targets.set(factorDisplayName(name),factor.key);
      }
    }
    // Match complete status names so "Spore Poison" does not link to "Spore".
    for(const status of Object.values(window.WIKI_STATUSES??{})){
      for(const name of [status.en,status.ja]){
        if(name&&!targets.has(name))targets.set(name,null);
      }
    }
    const names=[...targets.keys()].sort((a,b)=>b.length-a.length);
    const pattern=new RegExp(
      '(?<![A-Za-z0-9_])(?:'+names.map(name=>name.replace(/[.*+?^$()|[\]{}\\]/g,'\\$&')).join('|')+
      ')(?![A-Za-z0-9_])','g'
    );

    return text=>{
      let result='',offset=0;
      for(const match of text.matchAll(pattern)){
        const [name]=match,key=targets.get(name);
        // Here Luck is the player's stat, not the Factor.
        const isPlayerLuck=name==='Luck'&&(currentKey==='Detection'||currentKey==='IllOmen');
        result+=esc(text.slice(offset,match.index));
        result+=key&&key!==currentKey&&!isPlayerLuck
          ? '<a href="#factor/'+encodeURIComponent(key)+'">'+esc(name)+'</a>'
          : esc(name);
        offset=match.index+name.length;
      }
      return result+esc(text.slice(offset));
    };
  }

  function effectHtml(desc,currentKey){
    const renderText=factorTextRenderer(currentKey);
    return String(desc??'').split('\n').map(line=>{
      const lists=scaleLists(line),markers=scaleMarkers(line);
      if(!lists.length||!markers.length)return renderText(line);
      const bounds=[];{const bre=/[。、]|; |, |\. /g;let bm;while((bm=bre.exec(line)))bounds.push(bm.index+bm[0].length);}
      const clause=pos=>{let c=0;for(const b of bounds)if(pos>=b)c++;return c;};
      let out='',pos=0;
      for(const L of lists){
        const same=markers.filter(M=>clause(M.start)===clause(L.start));
        const pool=same.length?same:markers;
        let best=null,bd=Infinity;
        for(const M of pool)if(M.start>=L.end&&M.start-L.end<bd){bd=M.start-L.end;best=M;}
        if(!best||bd>24){best=null;bd=Infinity;for(const M of pool){const d=L.start>=M.end?L.start-M.end:(M.start>=L.end?M.start-L.end:0);if(d<bd){bd=d;best=M;}}}
        out+=renderText(line.slice(pos,L.start));
        out+=(best&&bd<=80)?scaleTable(best.axis,L.items,L.pct):renderText(L.raw);
        pos=L.end;
      }
      return out+renderText(line.slice(pos));
    }).join('\n');
  }
  function companionNativeStatuses(x){
    const native=(window.COMPANION_NATIVE_STATUSES||{})[x.id]||[];
    if(!native.length)return '';
    const statuses=window.WIKI_STATUSES||{};
    const items=native.map(n=>{const e=statuses[n.id];const name=e?(lang==='ja'?e.ja:e.en):n.id;return `<li><strong>${esc(name)}</strong>: ${esc(lang==='ja'?n.ja:n.en)}</li>`}).join('');
    return `<section class="status-section"><h2>${pair("Native status effects","固有の状態効果")}</h2><p>${pair('Regardless of Factors, this Companion’s own attacks apply the following status effects. Status effects from Factors are listed on each Factor’s page.',"以下は、この種族自身の攻撃に備わる状態効果。装備した因子による効果は、各因子の記事を参照。")}</p><ul>${items}</ul></section>`;
  }
  function factorAcquisition(factor){
    const special={
      dye_sense:['Purchase from the Dye Trader for 1 Gold Coin.',"染料商人の店で金貨1枚で購入できる。"],
      flame:['Purchase from the Merchant for 2 gold 50 silver.',"Merchant の店で買える。価格は金貨2枚と銀貨50枚。"],
      yo_yoyo:['Purchase from the Skeleton Merchant for 10 gold.',"Skeleton Merchant の店で金貨10枚。"],
      nature:['Purchase from the Dryad for 15 gold.',"Dryad の店で金貨15枚。"],
      hand_grenade:['Purchase from the Demolitionist for 10 gold.',"Demolitionist の店で金貨10枚。"],
      a_brief_respite:['Talk to the Guide while receiving Cozy Fire. Once per character per Guide lifetime.',"Cozy Fire の効果がかかっているときに Guide に話しかける。受け取れるのは、キャラクターごとに同じ Guide の生存中に1回。"],
      first_aid:['Dropped when the Nurse dies.',"Nurse が死亡したときにドロップする。"],
    };
    const companions=data.companions.filter(c=>c.innate===factor.id||c.equipped===factor.id).sort((a,b)=>a.name.localeCompare(b.name,'en'));
    const list=companions.length?`<ul class="factor-companion-list">${companions.map(c=>`<li><a href="#companion/${encodeURIComponent(c.id)}">${c.icon?`<img class="mini" src="${esc(c.icon)}" alt="">`:''}${esc(c.name)}</a></li>`).join('')}</ul>`:`<p>${pair('No Companions are currently listed with this default innate Factor.',"現在の掲載種族には、この因子を生得枠に持って始まるものはない。")}</p>`;
    const route=special[factor.id];
    return `<section class="factor-acquisition"><h2>${pair('Acquisition','入手方法')}</h2><h3>${pair('Default innate Companions',"初期生得因子として持つコンパニオン")}</h3><p>${pair("Companions that start with this Factor are listed below. It can be extracted and transferred.","次の種族は新しい契約の生得枠にこの因子が入っている。外してほかの個体に付け替えることもできる。")}</p>${list}${route?`<h3>${pair('Other acquisition','その他の入手方法')}</h3><p>${esc(lang==='ja'?route[1]:route[0])}</p>`:''}</section>`;
  }
  function aptitudeChart(aptitude){
    const axes=['Essence','Tactics','Technique','Body','Kin','Anomaly'];
    const values=axes.map(key=>Math.max(0,Math.min(3,Number(aptitude[key])||0)));
    const point=(i,r)=>{const angle=(i*60-90)*Math.PI/180;return [210+Math.cos(angle)*r,155+Math.sin(angle)*r].map(n=>Number(n.toFixed(2)))};
    const polygon=r=>axes.map((_,i)=>point(i,r).join(',')).join(' ');
    const dataPoints=values.map((v,i)=>point(i,98*v/3));
    const label=axes.map((key,i)=>`${key}: ${values[i]}`).join(', ');
    return `<div class="aptitude-window"><div class="aptitude-title">${pair('APTITUDE','APTITUDE')}</div><div class="aptitude-inset"><svg class="aptitude-chart" viewBox="0 0 420 310" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title>
      ${[1,2,3].map(level=>`<polygon class="aptitude-grid" points="${polygon(98*level/3)}"/>`).join('')}
      ${axes.map((_,i)=>{const [x,y]=point(i,98);return `<line class="aptitude-axis" x1="210" y1="155" x2="${x}" y2="${y}"/>`}).join('')}
      <polygon class="aptitude-area" points="${dataPoints.map(p=>p.join(',')).join(' ')}"/>
      ${dataPoints.map(([x,y])=>`<line class="aptitude-needle" x1="210" y1="155" x2="${x}" y2="${y}"/><rect class="aptitude-point" x="${x-3}" y="${y-3}" width="6" height="6"/>`).join('')}
      <circle class="aptitude-origin" cx="210" cy="155" r="2.5"/>
      ${[0,1,2,3].map(level=>`<text class="aptitude-scale" x="216" y="${159-98*level/3}">${level}</text>`).join('')}
      ${axes.map((key,i)=>{const [x,y]=point(i,112);return `<image class="aptitude-icon" href="assets/factor_${key.toLowerCase()}.png?v=2" x="${x-9}" y="${y-9}" width="18" height="18"/>`}).join('')}
      ${axes.map((key,i)=>{const [x,y]=point(i,140);const anchor=i===0||i===3?'middle':i<3?'start':'end';return `<text class="aptitude-label" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${esc(key)} <tspan class="aptitude-value">${values[i]}</tspan></text>`}).join('')}
      </svg></div></div>`;
  }
  function companionStatusPanel(x){
    const ids=[x.innate,x.equipped].filter(Boolean);
    const name=ids.length?ids.map(factorLink).join(' / '):pair('None','なし');
    const category=ids.length?ids.map(id=>{
      const factor=data.factors.find(f=>f.id===id);
      return factor?`${factorIcon(factor.category)}${esc(factor.category)}`:t('notAvailable');
    }).join(' / '):pair('None','なし');
    return `<section class="companion-aptitude" aria-label="${pair('Default aptitude','初期適性')}">${x.aptitude?aptitudeChart(x.aptitude):`<p>${t('notAvailable')}</p>`}</section>
      <aside class="default-factor-panel"><h3>${pair('Default Factor',"初期因子")}</h3><div class="default-factor-content"><dl><div><dt>${pair('Innate Factor',"生得因子")}</dt><dd>${name}</dd></div><div><dt>${pair('Category',"カテゴリ")}</dt><dd>${category}</dd></div><div><dt>Grade</dt><dd>I</dd></div></dl><p>${innateNote()}</p></div></aside>`;
  }
  function companionList(){content.innerHTML=pageTitle(t('companions'),pair("Profiles of supported enemies that can be registered as Companions.","登録できる敵を種族別に掲載。基礎能力値や生得因子から探せる。"))+`<div class="notice">${t('statsNote')} ${innateNote()}</div>`+makeFilters('companions');$('#head').innerHTML=`<tr>${['name','hp','atk','def','body','cost','innate'].map(x=>`<th>${t(x)}</th>`).join('')}</tr>`;function update(){const q=$('#search').value.toLowerCase(),sort=$('#companion-sort').value||'name',nameOf=x=>lang==='ja'?x.nameJa:x.name,locale=lang==='ja'?'ja':'en';const metric=x=>sort==='cost'?(x.cost==null?null:Number(x.cost)):(x.aptitude?.[sort]??null);let items=data.companions.filter(x=>(Object.values(x).join(' ')+' '+profileCategory(x.body)).toLowerCase().includes(q));items.sort((a,b)=>{if(sort!=='name'){const av=metric(a),bv=metric(b);if(av===null&&bv!==null)return 1;if(bv===null&&av!==null)return -1;if(av!==null&&bv!==null&&av!==bv)return bv-av}return nameOf(a).localeCompare(nameOf(b),locale)});$('#count').textContent=`${items.length} / ${data.companions.length} ${t('showing')}`;$('#rows').innerHTML=items.map(x=>`<tr><td><a href="#companion/${encodeURIComponent(x.id)}">${x.icon?`<img class="mini" src="${esc(x.icon)}" alt="">`:'<img class="mini" src="assets/mod_icon.png" alt="">'}${esc(nameOf(x))}</a>${sort!=='name'&&sort!=='cost'?`<br><span class="count">${esc(sort)}: ${metric(x)??t('notAvailable')}</span>`:''}</td><td>${esc(x.hp)}</td><td>${esc(x.atk)}</td><td>${esc(x.defense)}</td><td>${esc(profileCategory(x.body))}</td><td>${esc(x.cost||'\u2014')}</td><td>${factorLink(x.innate)}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">${t('noResults')}</td></tr>`;linkTerms($('#rows'))};$('#search').addEventListener('input',update);$('#companion-sort').addEventListener('change',update);update()}
  function factorList(){content.innerHTML=pageTitle(t('factors'),pair("Effects, requirements, and acquisition information for available Factors.","各因子の主効果と装着条件を一覧で確認できる。入手方法や発動条件は詳細ページに掲載。"))+`<div class="notice">${t('factorNote')}</div>`+makeFilters('factors');$('#head').innerHTML=`<tr>${['name','category','grade','ranks','effect'].map(x=>`<th>${t(x)}</th>`).join('')}</tr>`;$('#search').value=factorListState.search;$('#category').value=factorListState.category;$('#sort').value=factorListState.sort;$('#direction').value=factorListState.direction;function update(){factorListState.search=$('#search').value;factorListState.category=$('#category').value;factorListState.sort=$('#sort').value;factorListState.direction=$('#direction').value;const q=$('#search').value.toLowerCase(),cat=$('#category').value,sort=$('#sort').value||'name',direction=$('#direction').value==='desc'?-1:1;const nameOf=x=>factorDisplayName(lang==='ja'?x.nameJa:x.name);let items=data.factors.filter(x=>(!cat||x.category===cat)&&Object.values(x).join(' ').toLowerCase().includes(q));items.sort((a,b)=>{let result=sort==='name'?nameOf(a).localeCompare(nameOf(b),lang==='ja'?'ja':'en'):sort==='category'?a.category.localeCompare(b.category):a[sort]-b[sort];return direction*result||nameOf(a).localeCompare(nameOf(b),lang==='ja'?'ja':'en')});$('#count').textContent=`${items.length} / ${data.factors.length} ${t('showing')}`;$('#rows').innerHTML=items.map(x=>`<tr><td>${factorIcon(x.category)}<a href="#factor/${encodeURIComponent(x.key)}">${esc(nameOf(x))}</a></td><td>${esc(x.category)}</td><td>${x.grade}</td><td>${x.ranks===1?'\u2014':x.ranks}</td><td>${lang==='ja'&&!x.descriptionJa?'[English] ':''}${esc((lang==='ja'&&x.descriptionJa?x.descriptionJa:x.description).split('\n')[0])}</td></tr>`).join('')||`<tr><td colspan="5" class="empty">${t('noResults')}</td></tr>`;linkTerms($('#rows'))};$('#search').addEventListener('input',update);for(const id of ['category','sort','direction'])$('#'+id).addEventListener('change',update);update()}
  const CHANGE_HISTORY={
    factor:{
      BubbleShield:[{version:'0.152',changes:["When a protective bubble breaks, Bubble Shield restores half the damage taken from that hit, rounded down.","防護泡が割れたヒットでは、装備者が実際に受けたダメージの半分だけHPを取り戻す。回復量は小数点以下切り捨て。"],rationale:["The recovery gives shielded hits a noticeable benefit while keeping the existing damage reduction and bubble limits to minimize disruption to combat balance.","従来の軽減量と泡の上限を維持しながら回復を加え、防護泡の働きが分かりやすくなるようにした。"]}],
      PredatoryFeeding:[{version:'0.152',changes:["During Feeding, incoming hit damage is multiplied by (100 + 5 × Grade)% and then increased by 2. This also applies to hits on worm segments.","Feeding 中の装備者が受けるヒットは、ダメージを (100 + 5 × Grade)% にしてから2を足す。ワームの体節が受けたヒットも同じ計算になる。"],rationale:["The flat Grade-based penalty introduced in 0.151 put worm Companions at too much risk, especially across repeated hits to their segments. Replacing it with a percentage-based increase plus a flat 2 preserves a cost for Feeding’s damage bonus while keeping worm Companions enjoyable to use.","0.151の固定加算では、体節に何度も攻撃が当たるワーム系に負担が集中した。ダメージに応じた増加と固定の2に変更して、Feeding の攻撃面の利点に見合うリスクを残しながら、ワーム系でも使いやすくした。"]}, {
        version:'0.151',
        changes:[
          'While Feeding is active, extra damage taken per hit increased from a flat +2 to 2 + 3 × the wearer’s Grade. The increase also applies to hits on worm segments.',
          'Feeding 中に1回攻撃を受けるたびに加わるダメージが、固定の2から「2 + 装備者のGrade × 3」に変わった。ワームの体節に当たった場合も加算する。',
        ],
        rationale:[
          'Future updates could make Feeding’s damage bonus disproportionately strong and undermine combat balance. Scaling the extra damage taken with Grade is intended to keep the risk of taking hits commensurate with the reward of doubled damage on supported attacks.',
          '対象攻撃のダメージが2倍になる効果が今後の更新で強くなりすぎないよう、装備者のGradeが高いほど被弾時の負担も増えるようにした。',
        ],
      }],
    },
    companion:{},
  };

  function changeHistory(type,id){
    const entries=CHANGE_HISTORY[type][id];
    if(!entries?.length)return '';
    const localized=text=>esc(pair(...text));
    return `<section class="change-history">
      <h2>${pair('Change history','変更履歴')}</h2>
      ${entries.map(({version,changes,rationale})=>`<h3>${esc(version)}</h3>
        <p>${localized(changes)}</p>
        ${rationale?`<p>${localized(rationale)}</p>`:''}`).join('')}
    </section>`;
  }
  function companionDetail(id){let x=data.companions.find(a=>a.id===id);if(!x){companionList();return}let source=`https://terraria.wiki.gg/wiki/${encodeURIComponent(x.name.replaceAll(' ','_'))}`;let staticImage=!x.gif;let gif=x.gif||x.staticImage;content.innerHTML=`<a class="back" href="#companions">${t('back')}</a><h1>${x.icon?`<img class="mini" src="${esc(x.icon)}" alt="">`:''}${esc(lang==='ja'?x.nameJa:x.name)}</h1><p class="lede">${pair('Companion profile','種族データ')}</p><h2>${pair('Default aptitude','\u521d\u671f\u9069\u6027')}</h2><div class="companion-overview"><aside class="infobox"><h3>${esc(lang==='ja'?x.nameJa:x.name)}</h3><div class="sprite-stage"><img class="${staticImage?'wiki-static':''}" src="${esc(gif)}" alt="${esc(x.name)} ${staticImage?pair('Terraria Wiki image','Terraria Wikiの画像'):pair('animation','アニメーション')}" data-fallback="${esc(x.gifFallback)}" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;delete this.dataset.fallback}else{this.hidden=true;this.nextElementSibling.hidden=false}"><div class="sprite-fallback" hidden>${!staticImage&&x.icon?`<img src="${esc(x.icon)}" alt="">`:''}<span>${staticImage?pair('Wiki image unavailable',"Wiki画像を表示できない"):t('spriteMissing')}</span></div></div><dl>${[['hp',x.hp],['atk',x.atk],['def',x.defense],['body',profileCategory(x.body)],['cost',x.cost||'—'],['baseGrade',x.grade||'—'],['innate',x.innate?.replaceAll('_',' ')||'—']].map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${k==='innate'?(x.innate?factorLink(x.innate):pair('None','\u306a\u3057')):esc(v)}</dd></div>`).join('')}</dl><div class="sprite-credit"><a href="${source}" target="_blank" rel="noopener">${staticImage?pair('Terraria Wiki article',"Terraria Wikiの記事"):t('source')} </a>${staticImage?` | <a href="${esc(x.staticImage)}" target="_blank" rel="noopener">${pair('Wiki image',"Wiki画像")}</a>`:''}${x.gifFallback?` | <a href="${esc(x.gifFallback)}" target="_blank" rel="noopener">APNG</a>`:''}</div></aside>${companionStatusPanel(x)}</div><p class="companion-base-note">${t('statsNote')}</p>${companionNativeStatuses(x)}${window.COMPANION_FLAVOR?.[x.id]?`<section class="flavor"><h2>${pair('Terraria trivia','\u30c6\u30e9\u30ea\u30a2\u306e\u8c46\u77e5\u8b58')}</h2><p class="count">${pair('About the original Terraria enemy',"Terraria本編の敵に関する情報")}</p><p>${esc(window.COMPANION_FLAVOR[x.id][lang==='ja'?'ja':'en'])}</p><a href="${esc(window.COMPANION_FLAVOR[x.id].source)}" target="_blank" rel="noopener">${pair("Terraria Wiki article","Terraria Wikiの記事")}</a></section>`:''}${changeHistory('companion',x.id)}`}
  const FACTOR_EFFECT_IMAGES={
    BubbleShield:["bubbleshield.png", "A Companion surrounded by Bubble Shield's blue protective arcs.", "Bubble Shield の防護泡は、コンパニオンを囲む青い弧で表示される。"],
    Cold:["cold.png", "A Companion with a pale frost coating from Cold.", "Cold がかかったコンパニオンの表面に白っぽい霜が付く。"],
    Double:["double.png", "Two matching Companions summoned by Double, shown side by side.", "Double で同じ姿のコンパニオンが2体並んだところ。"],
    Gigantism:["giant.png", "A Companion at its usual size (left) and enlarged by Gigantism (right).", "左は元の大きさ、右は Gigantism で大きくなった姿。"],
    Moisture:["moisture.png", "Blue droplets appear around a Companion affected by Moisture.", "Moisture の効果中はコンパニオンの周りに青い水滴が出る。"],
    NightSight:["nightsight.png", "A Companion outlined in blue while Night Sight is active at night.", "Night Sight が夜に働くと、コンパニオンの輪郭が青く光る。"],
    QuickToAnger:["rage.png", "Red particles appear beside a Companion with rage from Quick to Anger.", "Quick to Anger で Rage が発動したときに出る赤い粒子。"],
    Sandpit:["sand.png", "A Companion with Sandpit active in the desert, surrounded by a sandy haze.", "Sandpit が働く砂漠では、コンパニオンの周囲に砂煙が立つ。"],
    SharkronForm:["sharkron.png", "A Companion transformed into a flying Sharkron by the Shark Factor, above the player.", "Shark 因子で飛行する Sharkron になったコンパニオンが、プレイヤーの上を飛ぶ。"],
    Sunlight:["sunlight.png", "A Companion outlined in gold while Sunlight is active during the day.", "昼間の Sunlight が働いているときの金色の輪郭。"],
    Swarm:["bee.png", "A Bee Token from Swarm flies beside its summoner.", "召喚者の横を飛ぶ、Swarm の Bee トークン。"],
  };

  function factorEffectFigure(key){
    if(key==='MaggotManipulation')return maggotManipulationFigure();
    const effectImage=FACTOR_EFFECT_IMAGES[key];
    if(!effectImage)return '';
    const [file,en,ja]=effectImage;
    const caption=esc(pair(en,ja));
    return `<figure class="update-figure"><img src="assets/factor-effects/${file}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`;
  }

  function factorDetail(id){let x=data.factors.find(a=>a.key===id);if(!x){factorList();return}let name=factorDisplayName(lang==='ja'?x.nameJa:x.name),desc=lang==='ja'&&x.descriptionJa?x.descriptionJa:x.description;content.innerHTML=`<a class="back" href="#factors">${t('back')}</a>${pageTitle(name,pair('Factor reference',"因子データ"))}<aside class="infobox"><h3>${factorIcon(x.category)}${esc(name)}</h3><dl>${[['category',x.category],['grade',x.grade],['ranks',x.ranks===1?t('oneRank'):x.ranks+' '+t('rankMax')]].map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></aside>${x.masterName?`<div class="notice">${pair('At MASTER, its display name is',"MASTERでの名称")}: <strong>${esc(factorDisplayName(lang==='ja'&&x.masterNameJa?x.masterNameJa:x.masterName))}</strong>.</div>`:''}<h2>${t('effect')}</h2>${x.formula?`<div class="factor-formula">${esc(x.formula)}</div>`:''}${lang==='ja'&&!x.descriptionJa?'<p class="notice">日本語版は確認中。ここでは現在の英語版を表示している。</p>':''}<div class="effect">${effectHtml(desc,x.key)}</div>${['Chanting','SimpleChanting','SnowyFur'].includes(x.key)?`<p>${pair('<a href="#factor/Chanting">Chanting</a> and <a href="#factor/SimpleChanting">Simple Chanting</a> also affect the time it takes <a href="#factor/SnowyFur">Snowy Fur</a> to replenish a furball.', '<a href="#factor/Chanting">Chanting</a> と <a href="#factor/SimpleChanting">Simple Chanting</a> は、<a href="#factor/SnowyFur">Snowy Fur</a> の毛玉の補充間隔にも作用する。')}</p>`:''}${factorEffectFigure(x.key)}${factorAcquisition(x)}<section class="status-section"><h2>${pair('Buffs and debuffs','\u30d0\u30d5\u30fb\u30c7\u30d0\u30d5')}</h2>${(window.FACTOR_STATUSES?.[x.key]||[]).length?`<p>${pair('Possible effects are shown below. See the Factor description above for activation conditions, targets, Rank and duration.',"以下は付与される可能性がある効果。いつ、誰に、どのRankで何秒付くかは、上の効果欄を参照。")}</p>${statusCards(window.FACTOR_STATUSES[x.key],x.key)}`:`<p>${pair('No named status effects are listed for this Factor.',"この因子について掲載している固有名付きの状態効果はない。")}</p>`}</section>${changeHistory('factor',x.key)}`}
  function medallionRequirements(ids,bloodMoon=false){
    const links=ids.map(id=>{const companion=data.companions.find(c=>c.id===id);return companion?`<a class="medallion-companion-link" href="#companion/${encodeURIComponent(id)}">${companion.icon?`<img class="medallion-companion-icon" src="${esc(companion.icon)}" alt="">`:''}${esc(companion.name)}</a>`:esc(id.replaceAll('_',' '))}).join(', ');
    const text=bloodMoon?pair("Available through the Contract scholar Reward option during a Blood Moon after all listed Companions are registered in Contract Documents:","以下のコンパニオンをすべて Contract Documents に登録したあと、ブラッドムーンの間に契約学者に話しかけて Reward を選ぶ。登録対象は"):pair("Available through the Contract scholar Reward option after all listed Companions are registered in Contract Documents:","Contract Documents に以下の全種を登録したあと、契約学者の Reward を選ぶ。登録対象は");
    return `<p><strong>${pair('Acquisition:','入手方法')}</strong> ${text} ${links}${pair('.','。')}</p>`;
  }
  function medallions(){content.innerHTML=pageTitle(t('medallions'),pair("Medallions are equipped in Team Contracts and provide team-wide effects.","Team Contract の専用枠に付けると、チームに補正を与えたり援軍を呼んだりする。"))+`
    <h2><span class="medallion-icon"><img src="assets/colorful_team_medallion.png" alt=""></span>Colorful Team Medallion</h2>
    <p>${pair("Increases the equipped Team Contract's Bloody Capacity by 0.25. If removing or replacing the Medallion lowers capacity below the current roster cost, members are removed from the end of the roster until it fits. Any affected summoned members are dismissed.", "装着先の Team Contract の Bloody Capacity を0.25増やす。取り外しや交換で容量が編成コストを下回ると、収まるまで編成の末尾からメンバーが外れる。外れたメンバーが召喚中なら召喚解除される。")}</p>
    <p>${pair("Crafted at a Dye Vat from 1 Shield Medallion and 1 each of Orange Dye, Yellow Dye, Lime Dye, Green Dye, Teal Dye, Sky Blue Dye, Blue Dye, and Pink Dye.", "Dye Vat で Shield Medallion 1個と、Orange Dye、Yellow Dye、Lime Dye、Green Dye、Teal Dye、Sky Blue Dye、Blue Dye、Pink Dye を各1個使って作成できる。")}</p>
    <h3>${pair("Dye Trader", "染料商人")}</h3>
    <p>${pair("The Dye Trader exchanges any combination of 4 dyes from the recipe above for 1 Dye Token. Each Dye Token can be redeemed for 1 dye of any of those eight colors. The Dye Trader also sells the Dye Sense Factor for 1 Gold Coin.", "染料商人は上記8色の染料を組み合わせて合計4個と引き換えに Dye Token を1枚渡す。Dye Token 1枚で対象8色から好きな染料を1個選んで交換できる。Dye Sense 因子も金貨1枚で販売する。")}</p>
    <h2><span class="medallion-icon"><img src="assets/test_medallion.png" alt=""></span>First Medallion</h2><p>${pair('Grants Team Companions bonuses according to their role: Attack gains ATK +2, Defense gains DEF +4, and Apoyar gains maximum HP +20.',"チームの各メンバーが担当ロールに応じた補正を受ける。Attack はATKが2、Defense はDEFが4、Apoyar は最大HPが20増える。")}</p>${medallionRequirements(['green_slime','blue_slime'])}
    <h2><span class="medallion-icon"><img src="assets/bee_stinger_medallion.png" alt=""></span>Bee Stinger Medallion</h2><p>${pair("When an eligible Team Companion deals positive non-DoT damage, there is a 12% chance to release up to three Bee Tokens. Each Bee Token has 8 base ATK and can deal damage on up to three successful hits.","対象となるチームメンバーが継続ダメージ以外で1以上のダメージを与えると、12%の確率で Bee トークンが最大3体出る。1体の基礎ATKは8。ダメージを与えられる命中回数は1体につき最大3回。")}</p>${medallionRequirements(['spiked_jungle_slime','hornet','man_eater'])}
    <h2><span class="medallion-icon"><img src="assets/slash_medallion.png" alt=""></span>Slash Medallion</h2><p>${pair('Direct attacks from the team share a counter. Every seventh direct hit releases a slash for 150% of the highest Companion ATK in the team.',"チーム全体で、直接攻撃が敵にダメージを与えた回数を数える。7回ごとに斬撃を1回放つ。斬撃の基礎ダメージは、召喚中のチームメンバーの最高ATK × 150%（小数点以下切り捨て、最低1）。")}</p>${medallionRequirements(['crawdad','antlion_charger','umbrella_slime'])}
    <h2><span class="medallion-icon eye"><img src="assets/eye_of_cthulhu_medallion.png" alt=""></span>Eye of Cthulhu Medallion</h2><p>${pair('Once per boss encounter, calls a single-player Eye reinforcement when encounter health falls to 95% or below. The Eye has 32 ATK; its afterimages have 16 ATK. It retreats after the Eye and afterimages deal damage equal to 20% of encounter maximum health. Servants have 16 ATK, explode after three successful hits and do not count toward the Eye’s retreat quota.',"シングルプレイのボス戦で、戦闘の残りHPが95%以下になると、戦闘につき1回だけ Eye の援軍が現れる。Eye はATK 32、残像はATK 16。Eye と残像の合計ダメージが戦闘の最大HPの20%に達すると、Eye が撤退する。Servant はATK 16で、3回命中させると爆発する。Servant のダメージは撤退の判定から除く。")}</p><p>${pair('After defeating the Eye of Cthulhu, claim it from the Contract scholar using Reward.',"Eye of Cthulhu の討伐後に契約学者と話し、Reward を選ぶ。")}</p>
    <h2><span class="medallion-icon"><img src="assets/clock_up_medallion.png" alt=""></span>Clock Up Medallion</h2><p>${pair('<b>Clock Up</b> has a 24% chance to activate on eligible attacks, granting the attacker <b>Time Burn</b> for 4 seconds: speed +20%, acceleration +12%, ATK +8 and DEF -4.',"対象の近接攻撃を始めるか、通常の飛び道具を発射したとき、24%の確率で <b>Clock Up</b> が発動する。攻撃したコンパニオンに <b>Time Burn</b> が4秒間かかる。効果中は速度が20%、加速度が12%上がり、ATKが8増え、DEFが4下がる。")}</p><p>${pair('When Time Burn ends, the first enemy hit by the triggering attack takes one non-critical extra hit if it remains a valid target. Another successful Clock Up roll ends Time Burn early without restarting it. Factor and Token projectiles cannot trigger Clock Up; the extra hit triggers no Factor hit effects or Medallion roll.',"Time Burn が切れたとき、発動元の攻撃が最初に当たった敵がまだ攻撃可能なら、その敵に追加で1回命中する。追加ヒットはクリティカルにならず、因子の命中効果もメダリオンの抽選も発生させない。効果中に Clock Up の抽選に再び当たると、Time Burn はそこで終了する。因子やトークンの飛び道具は発動の対象外。")}</p>${medallionRequirements(['ghost','cave_bat','piranha'])}
    <h2><span class="medallion-icon"><img src="assets/drug_medallion.png" alt=""></span>Drug Medallion</h2><p>${pair('Team Companions gain 16% maximum HP and ATK, but lose 12% DEF.',"チームメンバーの最大HP・ATKにそれぞれ16%の上昇、DEFに12%の低下がかかる。")}</p>${medallionRequirements(['zombie','demon_eye','jungle_slime'])}
    <h2><span class="medallion-icon"><img src="assets/combustion_medallion.png" alt=""></span>Combustion Medallion</h2><p>${pair('Enemy deaths cause explosions dealing 100% of the highest active Team Companion ATK. Enemies killed by an explosion cause smaller explosions dealing 60% of that ATK.',"敵が倒れた場所で爆発が起きる。威力は出ているチームメンバーの最高ATKの100%。爆発で倒れた敵からも小さな爆発が起き、そのATKの60%のダメージを与える。")}</p>${medallionRequirements(['undead_miner','red_slime','black_slime','yellow_slime'])}
    <h2><span class="medallion-icon"><img src="assets/ravenous_bite_medallion.png" alt=""></span>Ravenous Bite Medallion</h2><p>${pair('When an eligible Team Companion deals damage, there is a 12% chance to heal living Team Companions for 4–9 HP. During a Blood Moon, the healing increases by 4 HP.',"チームのコンパニオンが継続ダメージ以外のヒットで敵にダメージを与えると、12%の確率で回復が発動する。召喚中で生存しているチームメンバー全員に、1回の抽選で決まった4～9 HPの回復量を適用する。ブラッドムーン中は各メンバーの回復量に4 HPを足す。")}</p>${medallionRequirements(['blood_zombie'],true)}
    <h2><span class="medallion-icon"><img src="assets/rain_of_knives_medallion.png" alt=""></span>Rain of Knives Medallion</h2><p>${pair('Team Companions gain ATK +3. During a Blood Moon, three knives strike an available target approximately every 4 seconds; each deals 120% of the lowest active Team Companion ATK.',"チームメンバーのATKに3を加える。ブラッドムーン中は攻撃できる敵がいれば約4秒おきにナイフが3本命中する。1本のダメージは出ているチームメンバーの最低ATK × 120%。")}</p>${medallionRequirements(['drippler'],true)}
    <h2><span class="medallion-icon"><img src="assets/sobbing_medallion.png" alt=""></span>Sobbing Medallion</h2><p>${pair('Summons a Zombie Token without HP or DEF. Its ATK comes from the active Team Companion with the highest DEF. During a Blood Moon, a Blood Zombie Token and a Drippler Token appear instead; the Blood Zombie periodically grants Rage to the team.',"通常時はHPとDEFを持たない Zombie トークンが出る。トークンのATKには、出ているチームメンバーのうちDEFが一番高い個体のATKを使う。ブラッドムーン中は Zombie の代わりに Blood Zombie と Drippler のトークンが出る。Blood Zombie は一定間隔でチームに Rage をかける。")}</p>${medallionRequirements(['blood_zombie','drippler'],true)}
    <div class="notice">${pair('After a Medallion has been obtained, the Contract scholar sells another for 25 gold.',"一度入手したメダリオンは、契約学者の店で金貨25枚で買い直せる。")}</div>`}
  const savedScroll={};let prevPage='';const factorListState={search:'',category:'',sort:'name',direction:'asc'};function render(){let [page,id]=decodeURIComponent(location.hash.slice(1)||'home').split('/');if(prevPage==='companions'||prevPage==='factors')savedScroll[prevPage]=window.scrollY;let nav=page==='companion'?'companions':page==='factor'?'factors':page;if(!['home','update','systems','terms','companions','factors','medallions'].includes(nav))nav='home';setUI(nav);if(page==='companion')companionDetail(id);else if(page==='factor')factorDetail(id);else if(page==='terms')terms(id);else ({home,update,systems,companions:companionList,factors:factorList,medallions}[nav])();if(lang==='ja')japanese.formatContent(content);linkTerms(content);if(page==='companions'||page==='factors')window.scrollTo({top:savedScroll[page]||0,behavior:'instant'});else window.scrollTo(0,0);prevPage=page;}
  $('#language').value=lang;
  $('#language').addEventListener('change',e=>{lang=e.target.value==='ja'?'ja':'en';try { window.localStorage.setItem('eacr-wiki-language',lang); } catch (_) { /* Keep the current session usable without storage. */ } render()});
  window.addEventListener('pageshow',()=>{$('#language').value=lang});
  document.addEventListener('mouseover',e=>{const ref=e.target&&e.target.closest?e.target.closest('.term-ref'):null;if(ref){clearTimeout(termPopTimer);showTermPop(ref)}});
  document.addEventListener('mouseout',e=>{const ref=e.target&&e.target.closest?e.target.closest('.term-ref'):null;if(ref&&termPop&&!termPop.contains(e.relatedTarget)){termPopTimer=setTimeout(hideTermPop,250)}});
  document.addEventListener('click',e=>{if(termPop&&!termPop.contains(e.target))hideTermPop()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTermPop()});
  window.addEventListener('scroll',()=>hideTermPop(),{passive:true});
  window.addEventListener('hashchange',()=>hideTermPop());
  window.addEventListener('hashchange',()=>{render()});render();
})();
