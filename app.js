(() => {
  'use strict';
  const data = window.WIKI_DATA;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const strings = {
    en:{edition:'PLAYER REFERENCE',navigation:'Wiki navigation',animationSource:'Terraria Wiki · NPC animations',language:'Language',explore:'EXPLORE THE WIKI',home:'Main page',update:'Update',systems:'Game systems',companions:'Companions',factors:'Factors',medallions:'Medallions',terms:'Glossary',termsdesc:'EaC:Re-specific terms',aboutLabel:'ABOUT THIS WIKI',aboutNote:'A reference for Companions, Factors, and Medallions.',article:'Article',sourceBased:'Game reference',footer:'Enemies as Companions: Reforged is a Terraria mod. This is an independent game guide.',search:'Search by name or description…',all:'All categories',name:'Name',body:'Profile category',hp:'Base HP',atk:'Base ATK',def:'Base DEF',cost:'Command cost',innate:'Default innate Factor',category:'Category',grade:'Required Grade',baseGrade:'Reference Grade',ranks:'Ranks',effect:'Effect',back:' Back to list',showing:'entries',noResults:'No matching entries.',source:'Source sprite: Terraria Wiki',spriteMissing:'Animation unavailable',snapshot:'Game guide',intro:'Supported enemies can be registered as Companions, developed with Factors, and deployed in teams.',start:'Game systems',browse:'Browse Companions',index:'Reference sections',sysdesc:'Contracts, teams, growth and combat',compdesc:'Base stats, profile categories and innate Factors',factdesc:'Abilities, categories and rank effects',meddesc:'Team-wide effects and reinforcements',welcome:'About the mod',welcomeText:'This reference documents the systems, Companions, and Factors in Enemies as Companions: Reforged. The navigation and searchable lists provide access to individual entries.',note:'Values can change as the mod develops. Individual stats can differ due to acquisition, Grade and training.',quick:'Core mechanics',quick1:'Contracts can register supported enemies as Companions.',quick2:'Companions can be organized into teams and summoned.',quick3:'Transferable Factors and training modify Companion abilities and stats.',quick4:'Combat roles and Team presets can be configured.',quick5:'Companion Teams can fight supported vanilla bosses.',quick6:'Each Team Contract has a Medallion slot.',basics:'Requirements and limitations',basic1:'Single-player only. Multiplayer is not supported.',basic2:'Bosses added by other mods are not supported.',basic3:'Requires the Luminance mod (developed against v1.0.12). Enable Luminance in tModLoader before loading this mod.',statsNote:'Species profile values exclude acquisition adjustments, Grade growth, training, and Factor effects; they are not necessarily the stats of a newly captured Companion. Reference Grade determines registration difficulty, while a captured Companion receives the Grade of the Empty Contract used.',factorNote:'Descriptions summarize in-game Factor effects. Individual entries specify aptitude, Rank, targets, and activation conditions.',notAvailable:'Not available',details:'Details',baseStats:'Base profile',animationNote:'Vanilla enemy animation; Companion appearance or behavior can differ.',imageNotice:'Animation could not be loaded. Open the Terraria Wiki source link below.',oneRank:'No rank progression',rankMax:'maximum',registered:'Registered Factors',bodyTypes:'Body types',returnHome:'Return to main page'},
    ja:{edition:'プレイヤー向け資料',navigation:'Wiki のページ一覧',animationSource:'Terraria Wiki · NPCのアニメーション',language:'言語',explore:"Wiki の案内",home:'メインページ',update:'アップデート',systems:'ゲームシステム',companions:'コンパニオン',factors:'因子',medallions:'メダリオン',terms:'用語集',termsdesc:'EaC:Re 固有の用語',aboutLabel:"この Wiki について",aboutNote:"コンパニオン、因子、メダリオンの資料。",article:'記事',sourceBased:"ゲーム資料",footer:"Enemies as Companions: Reforged は Terraria のModである。このWikiは独立したゲームガイドである。",search:'名前・説明で検索…',all:'すべてのカテゴリ',name:'名前',body:'プロファイル分類',hp:"基礎HP",atk:"基礎ATK",def:"基礎DEF",cost:'指揮コスト',innate:'初期生得因子',category:'カテゴリ',grade:"必要Grade",baseGrade:"基準Grade",ranks:'Rank',effect:'効果',back:' 一覧へ戻る',showing:'件',noResults:"該当項目なし",source:"画像出典：Terraria Wiki",spriteMissing:"アニメーションを表示できない",snapshot:'ゲームガイド',intro:"対応する敵はコンパニオンとして登録できる。因子で育成し、チームで出撃させられる。",start:"ゲームシステム",browse:'コンパニオンを見る',index:"資料一覧",sysdesc:'契約・チーム・成長・戦闘',compdesc:"基礎能力値・プロファイル分類・生得因子",factdesc:"能力・カテゴリ・Rank別の効果",meddesc:'チーム全体への効果と援軍',welcome:"このModについて",welcomeText:"Enemies as Companions: Reforged の仕組み、コンパニオン、因子をまとめた資料。ナビゲーションや検索できる一覧から各項目を開ける。",note:"開発に伴って値が変わる場合がある。個体の能力値は、取得時の条件、Grade、育成によって異なりうる。",quick:"主な仕組み",quick1:"契約で対応する敵をコンパニオンとして登録できる。",quick2:"コンパニオンをチームに編成して召喚できる。",quick3:"移し替え可能な因子と育成で、コンパニオンの能力と能力値を変えられる。",quick4:"戦闘ロールとチームのプリセットを設定できる。",quick5:"コンパニオンのチームで対応するバニラボスと戦える。",quick6:"各チーム契約にはメダリオン用スロットがある。",basics:"要件と制限",basic1:"シングルプレイ専用。マルチプレイには対応しない。",basic2:"他のModが追加するボスには対応しない。",basic3:"Luminance Mod が必要（開発時の対象はv1.0.12）。このModを読み込む前に、tModLoader で Luminance を有効にする。",statsNote:"種族プロファイルには、取得時の補正、Gradeによる成長、育成、因子の効果を含まない。捕獲直後の能力値とは異なる場合がある。基準Gradeは登録難度を決める。捕獲したコンパニオンには、使った空の契約のGradeが適用される。",factorNote:"ゲーム内の因子の効果を記載する。適性、Rank、対象、発動条件は各因子の詳細を参照。",notAvailable:"情報なし",details:'詳細',baseStats:'基礎プロファイル',animationNote:"バニラの敵のアニメーション。コンパニオンの外見や行動とは異なる場合がある。",imageNotice:"アニメーションを読み込めなかった。下の Terraria Wiki の出典リンクを開く。",oneRank:"Rankの成長なし",rankMax:'が最大',registered:'登録済み因子',bodyTypes:'身体タイプ',returnHome:'メインページに戻る'}
  };
  let lang='en';
  try { if(window.localStorage.getItem('eacr-wiki-language')==='ja') lang='ja'; } catch (_) { /* Storage can be unavailable for local files. */ }
  const t=k=>strings[lang][k] || k;
  const pair=(en,ja)=>lang==='ja'?ja:en;
  const factorDisplayName=name=>name.replace(/\s+Factor$/i,'');
  const innateNote=()=>pair("The listed innate Factor is the default for new Contracts. A Companion may have a different Factor after extraction or transfer.","表示される生得因子は、新規契約の初期設定である。取り外しや移し替えを行ったコンパニオンは、別の因子を持つ場合がある。");
  function factorLink(id){if(!id)return '—';const factor=data.factors.find(f=>f.id===id);return factor?`<a href="#factor/${encodeURIComponent(factor.key)}">${esc(lang==='ja'?factor.nameJa:factor.name)}</a>`:esc(id.replaceAll('_',' '));}
  const content=$('#content');
  function pageTitle(title, lead=''){return `<h1>${esc(title)}</h1>${lead?`<p class="lede">${esc(lead)}</p>`:''}`}
  function setUI(page){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('active',el.dataset.page===page));document.querySelector('nav')?.setAttribute?.('aria-label',t('navigation'));$('#breadcrumb').textContent=t(page);}
  function home(){content.innerHTML=`<section class="hero"><div class="eyebrow">${t('snapshot').toUpperCase()} · ${pair('TERRARIA MOD','TerrariaのMod')}</div><h1>Enemies as Companions:<br>Reforged</h1><p>${t('intro')}</p><div class="hero-links"><a class="button" href="#systems">${t('start')} </a><a class="button secondary" href="#companions">${t('browse')}</a></div></section><h2>${t('index')}</h2><div class="portal-grid">${[['systems','tutorial_book.png','sysdesc'],['companions','contract_documents.png','compdesc'],['factors','factor_complete_collection.png','factdesc'],['medallions','team_contract_book.png','meddesc']].map(([p,i,d])=>`<a class="portal" href="#${p}"><img class="portal-icon" src="assets/${i}" alt=""><b>${t(p)} </b><small>${t(d)}</small></a>`).join('')}</div><section><h2>${t('basics')}</h2><div class="box"><ul>${[1,2,3].map(n=>`<li>${t('basic'+n)}</li>`).join('')}</ul></div></section><div class="columns"><section><h2>${t('welcome')}</h2><p>${t('welcomeText')}</p><div class="notice">${t('note')}</div></section><section><h2>${t('quick')}</h2><div class="box"><ul>${[1,2,3,4,5,6].map(n=>`<li>${t('quick'+n)}</li>`).join('')}</ul></div></section></div>`}
  function maggotManipulationFigure(){
    const caption=pair('A Maggot Zombie Companion with four Dr. Man Fly Tokens.', "Maggot Zombie のコンパニオンと4体の Dr. Man Fly トークン。");
    return `<figure class="update-figure"><img src="assets/updates/v0.150/maggot-manipulation.png" alt="${esc(caption)}"><figcaption>${esc(caption)}</figcaption></figure>`;
  }
  function update(){
    content.innerHTML=pageTitle(t('update'))+`
      <details class="update-version" open>
        <summary class="button"><h2>0.152 <small><time datetime="2026-12-03">${pair("December 3, 2026", "2026年12月3日")}</time></small></h2></summary>
        <h3>${pair("Factor Bag", "Factor Bag")}</h3>
        <p>${pair("Factor Bag adds 16 saved slots per character for individual Factors. The same contents are available from Contract Tuning and the Factor Complete Collection.", "Factor Bag は、キャラクターごとに因子を1個ずつ保管できる16枠の収納。契約調整と Factor Complete Collection のどちらからでも同じ中身にアクセスできる。")}</p>
        <p>${pair("If Terraria's normal pickup destinations, including the Void Vault when available, cannot accept a loose Factor, it goes into a free Factor Bag slot.", "有効な場合の Void Vault を含め、Terraria の通常の拾得先に落ちている因子を収納できない場合、Factor Bag の空き枠に入る。")}</p>
        <figure class="update-figure"><img src="assets/updates/v0.152/factor_bag.gif" alt="${pair("Opening and using the Factor Bag.", "Factor Bag を開いて因子を出し入れする様子。")}"><figcaption>${pair("Opening and using the Factor Bag.", "Factor Bag を開いて因子を出し入れする様子。")}</figcaption></figure>
        <h3>${pair("Crafting and Factor controls", "クラフトと因子の操作")}</h3>
        <ul><li>${pair("The Grade I Empty Contract recipe now accepts any combination of 5 Wood, Boreal Wood, Palm Wood, Rich Mahogany, Ebonwood, Shadewood, Pearlwood, or Ash Wood, plus 1 Gel.", "Grade I の空の契約は、木材、北方木材、ヤシの木材、リッチマホガニー、エボンウッド、シェイドウッド、パールウッド、アッシュウッドを種類を混ぜて合計5個と、ジェル1個で作成できるようになった。")}</li><li>${pair("In Contract Tuning, a Factor can be dragged directly from the Factor Bag onto an eligible socket. Pressing a filled socket with an empty cursor picks up its Factor immediately.", "契約調整では、Factor Bag から装着可能なスロットに因子を直接ドラッグできる。カーソルが空の状態で使用中のスロットを左クリックすると、ボタンを押した時点で因子を拾う。")}</li></ul>
        <h3>${pair("Factor balance", "因子のバランス調整")}</h3>
        <ul>
          <li><a href="#factor/BubbleShield">Bubble Shield</a> — ${pair("When a protective bubble breaks, Bubble Shield restores half the damage taken from that hit, rounded down.", "Bubble Shield の防護泡が割れると、そのヒットで受けたダメージの半分を回復する。端数は切り捨てる。")}</li>
          <li><a href="#factor/PredatoryFeeding">Predatory Feeding</a> — ${pair("During Feeding, incoming hit damage is multiplied by (100 + 5 × Grade)% and then increased by 2. This also applies to hits on worm segments.", "Feeding 中は被弾ダメージに (100 + 5 × Grade)% を掛けたあと、2を加える。ワームの体節への命中にも適用される。")}</li>
        </ul>
        <h3>${pair("Visual effects and fixes", "演出と修正")}</h3>
        <ul><li>${pair("Updated capture effects and the visuals for Essence casting, healing, Bubble Shield, Moisture, Ice Guardian, lightning, projectiles, explosions, and Clock Up.", "捕獲時の演出と、Essence の詠唱、回復、Bubble Shield、Moisture、Ice Guardian、雷撃、投射物、爆発、Clock Up の演出を更新した。")}</li><li>${pair("Fresh Green Breeze can now dissolve its casting circle once when the countdown ends without a healing target. Old worm segments are also prevented from attaching to a newly spawned head that reuses the same slot.", "Fresh Green Breeze は、カウントダウン終了時に回復対象がいない場合、魔法陣を一度だけ消す演出が入る。同じ枠に新しい頭部が出現したとき、古いワームの体節がその頭部に接続する問題も修正した。")}</li></ul>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.151 <small><time datetime="2026-11-30">${pair("November 30, 2026", "2026年11月30日")}</time></small></h2></summary>
        <h3>${pair("Getting started and Team management", "チュートリアルとチーム管理")}</h3>
        <p>${pair("This update focuses on the path from a first Companion to Team play. It clarifies the next steps through an in-game hint and interface changes, and makes targeted balance adjustments while preserving the core gameplay experience.", "この更新では、最初のコンパニオンの召喚からチーム運用までの導線を改善した。ゲーム内のヒントとUIで次の手順を分かりやすくし、従来のプレイ感を保つ方針で個別にバランスを調整した。")}</p>
        <ul>
          <li>${pair("The first direct summon displays a one-time hint explaining the basic summon and introducing the Team Contract.", "初めて契約から直接召喚すると、基本召喚の説明と Team Contract の案内が一度だけ表示される。")}</li>
          <li>${pair("Closing the Team editor after changing the active Team's members, combat roles, or Medallion attempts to resummon that Team with the new settings. Resummoning an active Team costs 20 mana, and the Team Contract tooltip now lists the cost.", "召喚中のチームのメンバー、戦闘ロール、メダリオンを変更して編集画面を閉じると、新しい設定で再召喚を試みる。召喚中のチームの再召喚にはマナ20を消費し、必要量は Team Contract のツールチップに表示される。")}</li>
          <li>${pair("An inventory toggle resets saved EaC:Re window positions.", "インベントリに、保存された EaC:Re のウィンドウ位置をリセットするボタンを追加した。")}
            <figure class="update-figure"><img src="assets/updates/v1.51/ui-reset.png" alt="${pair('The window position reset toggle in the inventory.', 'インベントリのウィンドウ位置リセットボタン。')}"><figcaption>${pair('The Reset EaC:Re window positions toggle in the inventory.', 'インベントリの「Reset EaC:Re window positions」ボタン。')}</figcaption></figure>
          </li>
        </ul>
        <h3>${pair("Combat and balance", "戦闘とバランス")}</h3>
        <ul>
          <li>${pair("Combat 1 role damage modifiers now apply during exploration. The recorded Team can also be recognized while its Team Contract is held on the cursor.", "探索中にも Combat 1 の戦闘ロールによるダメージ補正が適用される。登録済みのチームは、Team Contract をカーソルで持っている間も認識される。")}</li>
          <li>${pair("<a href='#factor/FreshGreenBreeze'>Fresh Green Breeze</a> waits for an eligible healing target before starting its cooldown.", "<a href='#factor/FreshGreenBreeze'>Fresh Green Breeze</a> は、回復できる対象が現れるまでクールダウンを開始しない。")}</li>
          <li>${pair("During <a href='#factor/PredatoryFeeding'>Predatory Feeding</a>'s Feeding effect, each incoming hit deals 2 + 3 × Grade extra damage to the wearer. This applies to hits on worm segments as well.", "<a href='#factor/PredatoryFeeding'>Predatory Feeding</a> の Feeding 中、装着者は被弾1回につき 2 + 3 × Grade の追加ダメージを受ける。ワームの各部位への命中にも適用される。")}</li>
        </ul>
        <p>${pair("The current content covers pre-Hardmode.", "現時点で遊べるコンテンツはハードモード前まで。")}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.150 <small><time datetime="2026-11-29">${pair("November 29, 2026", "2026年11月29日")}</time></small></h2></summary>
        <h3>${pair("Maggot Zombie and <a href='#factor/MaggotManipulation'>Maggot Manipulation</a>", "Maggot Zombie と <a href='#factor/MaggotManipulation'>Maggot Manipulation</a>")}</h3>
        <p>${pair('The <a href="#companion/maggot_zombie">Maggot Zombie</a> can now be captured as a Companion. Its default innate Factor, <a href="#factor/MaggotManipulation">Maggot Manipulation</a>, periodically releases Maggot Tokens.', "<a href=\"#companion/maggot_zombie\">Maggot Zombie</a>をコンパニオンとして捕獲できるようになった。初期生得因子の <a href=\"#factor/MaggotManipulation\">Maggot Manipulation</a> は、一定間隔でウジトークンを放つ。")}</p>
        <p>${pair("After 12 seconds, surviving maggots transform into Dr. Man Fly Tokens if a slot is available. These Tokens throw Toxic Flasks that inflict Poisoned and apply <a href='#factor/Pestilence'>Pestilence</a>. They release toxic clouds when they disappear. Maggots that die early or cannot transform spread <a href='#factor/Pestilence'>Pestilence</a> nearby.", "12秒後、生き残ったウジは、空き枠があれば Dr. Man Fly トークンに変身する。このトークンは Poisoned と <a href='#factor/Pestilence'>Pestilence</a> を付与する Toxic Flask を投げ、消滅時に毒雲を放つ。早く死亡したウジや変身できないウジは、周囲に <a href='#factor/Pestilence'>Pestilence</a> を広げる。")}</p>
        ${maggotManipulationFigure()}
        <p>${pair("Active <a href='#factor/MaggotManipulation'>Maggot Manipulation</a> larvae from the same wearer count toward the six slots contributed by <a href='#factor/Scavenger'>Scavenger</a>.", "同じ装備者の <a href='#factor/MaggotManipulation'>Maggot Manipulation</a> で活動中のウジは、<a href='#factor/Scavenger'>Scavenger</a> が追加する6枠に含まれる。")}</p>
        <h3>${pair("Battle, movement, and interface", "バトル・移動・インターフェース")}</h3>
        <ul>
          <li>${pair("During Battle, King Slime now teleports four tiles above its Companion target's feet.", "バトル中、King Slime は対象のコンパニオンの足元から4タイル上にテレポートするようになった。")}</li>
          <li>${pair("Adjusted Battle compatibility with Terraria Overhaul's dodge roll. Wall of Flesh summoning uses vanilla placement if the right-side spawn adjustment cannot be applied.", "Terraria Overhaul の回避ロールと併用できるよう、バトルの互換処理を調整した。右側に出現させる調整を適用できない場合、Wall of Flesh はバニラと同じ位置決定処理で召喚される。")}</li>
          <li>${pair("Ground-crawling Companions with ranged spacing maintain their distance more reliably. Dr. Man Fly Tokens spread out while following and attacking.", "離れて戦う地上這行型コンパニオンが、間合いを維持しやすくなった。Dr. Man Fly トークンは追従時と攻撃時に散開する。")}</li>
          <li>${pair("Giant Shelly uses its shell-spin frame while spinning and landing, and hides hooks launched during those states.", "Giant Shelly は回転中と着地時に殻の回転フレームを使い、その間に発射したフックを非表示にする。")}</li>
          <li>${pair("Revised Factor tooltips and Combat summaries, including the display of <a href='#factor/Feather'>Feather</a>'s Body aptitude values.", "因子のツールチップと Combat の要約を改訂した。<a href='#factor/Feather'>Feather</a> の Body 適性値の表示も改訂対象に含まれる。")}</li>
        </ul>
      </details>
      <details class="update-version">
        <summary class="button"><h2>0.141 <small><time datetime="2026-11-27">${pair("November 27, 2026", "2026年11月27日")}</time></small></h2></summary>
      <h3>${pair("Golden Slime Contract exchange", "Golden Slime Contract の交換")}</h3>
      <p>${pair("The Contract scholar now exchanges one Black Slime Contract, one Yellow Slime Contract, one Red Slime Contract, and 10 Gold Coins for a Grade I Golden Slime Contract. This exchange replaces the Work Bench recipe.", "契約学者は Black Slime Contract、Yellow Slime Contract、Red Slime Contract を各1個と金貨10枚を、Grade I の Golden Slime Contract と交換するようになった。この交換が作業台のレシピに代わる。")}</p>
      <p>${pair("With the required items in the inventory, select <strong>Reward</strong> and then <strong>Pay 10 Gold</strong> to confirm. Favorited Contracts, Contracts assigned to a team, and Contracts with a summoned Companion cannot be exchanged. Innate and equipped Factors from the exchanged Contracts drop at the player's feet.", "必要なアイテムをインベントリに入れ、<strong>Reward</strong>、<strong>Pay 10 Gold</strong> の順に選んで確定する。お気に入り登録済みの契約、チームに編成した契約、コンパニオンを召喚中の契約は交換できない。交換した契約の生得因子と装備因子は、プレイヤーの足元に落ちる。")}</p>
      </details>
      <details class="update-version">
        <summary class="button"><h2>v0.14 <small><time datetime="2026-11-27">${pair("November 27, 2026", "2026年11月27日")}</time></small></h2></summary>
      <h3>${pair("Companion nicknames", "コンパニオンのニックネーム")}</h3>
      <p>${pair("Companions can now be named in Contract Tuning. A nickname adds 6 maximum HP.", "契約調整でコンパニオンにニックネームを付けられるようになった。ニックネームを付けると最大HPが6増える。")}</p>
      <figure class="update-figure"><img src="assets/updates/v0.14/nickname_1.png" alt="${pair("A nickname in Contract Tuning.", "契約調整に表示されるニックネーム。")}"><figcaption>${pair("A nickname in Contract Tuning.", "契約調整に表示されるニックネーム。")}</figcaption></figure>
      <figure class="update-figure"><img src="assets/updates/v0.14/nickname_2.png" alt="${pair("The Companion's nickname and HP in the world.", "ワールド内のコンパニオンのニックネームとHP。")}"><figcaption>${pair("The Companion's nickname and HP in the world.", "ワールド内のコンパニオンのニックネームとHP。")}</figcaption></figure>
      <h3>${pair("Overhead icons", "頭上のアイコン")}</h3>
      <p>${pair("Role icons now appear above visible Companions. A separate icon appears and breaks apart when a Companion is defeated.", "表示中のコンパニオンの頭上にロールアイコンが表示されるようになった。コンパニオンが倒れると、別のアイコンが表示されて砕ける。")}</p>
      <figure class="update-figure"><img src="assets/updates/v0.14/team_1.png" alt="${pair("Attack, Defense, and Apoyar icons above Companions.", "コンパニオンの頭上の Attack、Defense、Apoyar アイコン。")}"><figcaption>${pair("Attack, Defense, and Apoyar icons above Companions.", "コンパニオンの頭上の Attack、Defense、Apoyar アイコン。")}</figcaption></figure>
      <p><a href="#systems">${t('systems')}</a></p>
      <h3>Deadly Eye</h3>
      <figure class="update-figure"><img src="assets/updates/v0.14/deadly_eye.png" alt="${pair("The Deadly Eye in flight.", "飛行中の Deadly Eye。")}"><figcaption>${pair("The Deadly Eye in flight.", "飛行中の Deadly Eye。")}</figcaption></figure>
      <p>${pair("The Deadly Eye is a flying enemy with four segmented branches that share 400 HP. It can appear near the surface during a Blood Moon and deals 12 contact damage.", "Deadly Eye は、節のある4本の枝が400HPを共有する飛行敵である。ブラッドムーン中に地表付近に出現することがあり、接触で12ダメージを与える。")}</p>
      <p>${pair("A Leaping Eye summons the Deadly Eye from above. It is crafted at a Work Bench with 2 Lenses and 1 Lesser Healing Potion.", "Leaping Eye は上空から Deadly Eye を召喚する。作業台でレンズ2個と下級回復ポーション1個から作成できる。")}</p>
      <h3>${pair("Other changes", "その他の変更")}</h3>
      <ul>
        <li>${pair("The first successful registration with an Empty Contract unlocks the Contract scholar, who first appears near world spawn. Speaking to the scholar grants one favorited Team Contract per character. The First Companion Contract achievement now completes upon successful registration and has a dedicated icon.", "空の契約で初めて登録に成功すると契約学者が解放され、最初はワールドのスポーン地点付近に現れる。学者に話しかけると、キャラクターごとに、お気に入り登録済みのチーム契約を1個受け取れる。実績 First Companion Contract は、登録成功時に達成されるようになり、専用アイコンが付いた。")}</li>
        <li>${pair("With Contracts for exactly two of Salamander, Giant Shelly, and Crawdad in the inventory, the scholar's Reward button grants a Grade II Contract for the missing species once per character.", "Salamander、Giant Shelly、Crawdad のうち、ちょうど2種の契約がインベントリにある場合、学者の Reward ボタンから残る1種の Grade II 契約をキャラクターごとに1回受け取れる。")}</li>
        <li>${pair("Capturing an enemy now preserves supported appearance variants for Angry Bones, Antlion Charger, Antlion Swarmer, Crawdad, Demon Eye, Giant Shelly, Hornet, Salamander, Skeleton, Spore Zombie, and Zombie. Capture also recognizes additional size variants of Zombies, Skeletons, Hornets, Crimeras, and Eaters of Souls.", "Angry Bones、Antlion Charger、Antlion Swarmer、Crawdad、Demon Eye、Giant Shelly、Hornet、Salamander、Skeleton、Spore Zombie、Zombie の捕獲時に、対応する外見バリエーションを引き継ぐようになった。Zombie、Skeleton、Hornet、Crimera、Eater of Souls は、さらに多くのサイズ違いを捕獲できる。")}</li>
        <li>${pair("Bald Zombies, Female Zombies, and Torch Zombies can now be captured as Zombies. The mushroom-hat variant can be captured as a Spore Zombie. Maggot Zombies can no longer be captured as Zombies.", "Bald Zombie、Female Zombie、Torch Zombie を Zombie として捕獲できるようになった。キノコの帽子をかぶった個体は Spore Zombie として捕獲できる。Maggot Zombie は Zombie として捕獲できなくなった。")}</li>
        <li>${pair("The Golden Slime Contract recipe now uses one Black Slime Contract, one Yellow Slime Contract, one Red Slime Contract, and 10 Gold Coins at a Work Bench.", "Golden Slime Contract の作業台レシピに、Black Slime Contract、Yellow Slime Contract、Red Slime Contract 各1個と金貨10枚を使うようになった。")}</li>
      </ul>
      </details>
    `;
  }
  function systems(){content.innerHTML=pageTitle(t('systems'),pair("Acquisition, team organization, training, and combat mechanics for Companions.","コンパニオンの取得、チーム編成、育成、戦闘の仕組み。"))+`
    <h2>${pair('Getting started','はじめに')}</h2>
    <p>${pair("Companions are obtained by defeating supported enemies with an Empty Contract. Registered Companions can then be organized into teams and customized with Factors.","空の契約で対応する敵を倒して、コンパニオンを取得する。登録したコンパニオンはチームに編成し、因子で能力を調整できる。")}</p>
    <ol><li>${pair("A Grade I Empty Contract can be crafted from 5 pieces of supported wood and 1 Gel. The wood types can be mixed.", "Grade I の空の契約は、対応する木材を種類を混ぜて合計5個と、ジェル1個で作成できる。")} ${pair("Supported wood types are Wood, Boreal Wood, Palm Wood, Rich Mahogany, Ebonwood, Shadewood, Pearlwood, and Ash Wood.", "対応する木材は Wood、Boreal Wood、Palm Wood、Rich Mahogany、Ebonwood、Shadewood、Pearlwood、Ash Wood。")}</li><li>${pair("Defeating a supported enemy with an Empty Contract magic bolt attempts registration. Each failed attempt increases the next chance for the same species when the same Contract is used.","空の契約の魔法弾で対応する敵を倒すと登録を試みる。失敗するたびに、同じ契約で同じ種族を対象とした次回の登録確率が上がる。")}</li><li>${pair("Right-clicking a Companion Contract in the inventory displays its stats and Factors. A Team Contract allows several Companions to be organized into a group.","インベントリ内のコンパニオン契約を右クリックすると、能力値と因子が表示される。チーム契約で複数のコンパニオンをまとめて編成できる。")}</li></ol>
    <p>${pair("The following sections describe capture, combat roles, growth, and Factor sockets.","以下では、捕獲、戦闘ロール、成長、因子スロットを扱う。")}</p>
    <h2>${pair('Contract scholar','契約学者')}</h2><div class="scholar-intro"><img src="assets/npc_ojo_sama_test.gif" alt="${pair('Contract scholar','契約学者')}"><div><p>${pair('The Contract scholar is a town NPC who provides guidance and sells books and Contracts. Contract Documents and Factor Complete Collection display registered Companions and Factors when used from the inventory.',"契約学者は、助言を行い、本や契約を販売するタウンNPCである。インベントリから Contract Documents と Factor Complete Collection を使うと、登録済みのコンパニオンや因子を表示できる。")}</p><p>${pair('Obtained Contracts and Factors are recorded automatically. After the requirements are met, the Reward dialogue option grants Medallions. Previously obtained Medallions are also sold by the scholar.',"入手した契約や因子は自動で記録される。条件を満たすと、会話の Reward を選んでメダリオンを受け取れる。入手済みのメダリオンは学者から購入することもできる。")}</p><p><a href="#medallions">${t('medallions')}</a></p></div></div>
    <h2>${pair('Contracts & capture','契約と捕獲')}</h2><p>${pair('Each Companion is represented by an individual Contract. An Empty Contract fires a magic bolt; defeating a supported enemy with the bolt attempts to register it. Capture with an Empty Contract is currently single-player only.',"コンパニオンは1体ごとに個別の契約で管理する。空の契約は魔法弾を放ち、その弾で対応する敵を倒すと登録を試みる。空の契約による捕獲は現在シングルプレイ専用である。")}</p><p>${pair('Base registration chance is 10% × the Empty Contract’s Grade, reduced if the species reference Grade is higher. Defeating the same species with the same Empty Contract adds 8 percentage points (4 if the Contract is below the species reference Grade). Chance is capped at 100%. A successful capture uses the Empty Contract’s Grade.',"基本登録確率は10% × 空の契約のGradeで、種族の基準Gradeが契約のGradeより高い場合は下がる。同じ空の契約で同じ種族を倒すと、登録確率が8パーセントポイント上がる。契約のGradeが種族の基準Grade未満なら4パーセントポイント上がる。上限は100%である。捕獲に成功した個体には空の契約のGradeが適用される。")}</p>
    <div class="box"><h3>${pair('Capture chance example',"捕獲確率の例")}</h3><p>${pair('If the species reference Grade is 1, 2, or at least 3 Grades above the Empty Contract, subtract 6, 8, or 9 percentage points respectively. The chance is checked before the current lethal hit adds its bonus. For example, an unused Grade I Empty Contract starts at 2% against a reference Grade III species: 10% − 8%. If that attempt fails, its next attempt against the same species starts at 6%, after the 4-point bonus.',"種族の基準Gradeが空の契約より1、2、または3以上高い場合、それぞれ6、8、または9パーセントポイントを引く。今回のとどめの一撃による加算の前に、登録の抽選を行う。たとえば、未使用のGrade Iの空の契約で基準Grade IIIの種族を捕獲する場合、初回の確率は10% − 8%で2%となる。失敗した場合、4パーセントポイントが加算され、同じ種族への次回の確率は6%となる。")}</p></div>
    <h2>${pair("Companion nicknames", "コンパニオンのニックネーム")}</h2>
    <p>${pair("In Contract Tuning, click Edit Nickname next to the Companion's name, enter a nickname, and click the same button to save it. Save a blank nickname to restore the default name. A nickname adds 6 maximum HP and appears in Contract Tuning, team displays, and on the summoned Companion.", "契約調整でコンパニオンの名前の横にある Edit Nickname をクリックし、ニックネームを入力して同じボタンで保存する。空欄で保存すると既定の名前に戻る。ニックネームを付けると最大HPが6増え、契約調整、チーム表示、召喚したコンパニオンにその名前が表示される。")}</p>
    <figure class="update-figure"><img src="assets/updates/v0.14/nickname_1.png" alt="${pair("A nickname in Contract Tuning.", "契約調整に表示されるニックネーム。")}"><figcaption>${pair("A nickname in Contract Tuning.", "契約調整に表示されるニックネーム。")}</figcaption></figure>
    <figure class="update-figure"><img src="assets/updates/v0.14/nickname_2.png" alt="${pair("The Companion's nickname and HP in the world.", "ワールド内のコンパニオンのニックネームとHP。")}"><figcaption>${pair("The Companion's nickname and HP in the world.", "ワールド内のコンパニオンのニックネームとHP。")}</figcaption></figure>
    <h2>${pair('Team Contracts & combat','チーム契約と戦闘')}</h2><p>${pair('A Team Contract groups individual Companions. Its default capacity is 3.0 Command cost, and the combined cost of its registered members must fit within that capacity. The Team Contract also has a Medallion socket. A Companion Contract can instead be summoned directly; the Direct roster has at most three Companions.',"チーム契約は個別のコンパニオンをひとつのチームにまとめる。初期上限は指揮コスト3.0で、登録メンバーの合計コストをその範囲に収める必要がある。チーム契約にはメダリオン用スロットもある。個別の契約から直接召喚することもでき、Direct 召喚の枠は最大3体である。")}</p><p>${pair('Right-click a Companion Contract in the inventory to open Contract Tuning; if a training item is held on the cursor, the click requests training instead. Right-click a Team Contract in the inventory to open its team screen. Using the Team Contract summons the team; right-clicking while holding it recalls active team Companions.',"インベントリ内のコンパニオン契約を右クリックすると契約調整が開く。カーソルで育成アイテムを持っている場合、右クリックで育成を試みる。インベントリ内のチーム契約を右クリックするとチーム画面が開く。チーム契約を使うとチームを召喚し、手に持って右クリックすると活動中のチームメンバーを呼び戻す。")}</p><p>${pair('Defeated Companions are not lost; they return through a recovery process. Tokens follow separate rules.',"倒れたコンパニオンは失われず、復帰手順を経て戻る。トークンには別のルールが適用される。")}</p>
    <p><img class="mini" src="assets/status/bloody_capacity_icon.png" alt=""><strong>Bloody Capacity</strong> ${pair('shows the used and maximum team capacity and information about summoned Companions.', "は、チーム容量の使用量と上限、召喚中のコンパニオンの情報を表示する。")}</p>
    <p><img class="mini" src="assets/status/deadly_capacity_icon.png" alt=""><strong>Deadly Capacity</strong> ${pair('shows the number of Direct Companions, up to 3. While any are active, Team summoning and Companion revival or defeat prevention are blocked. Right-click the icon to dismiss all direct Companions.',"は、Direct 召喚中のコンパニオンの数を最大3体まで表示する。1体でも活動中なら、チーム召喚、コンパニオンの復活、敗北回避ができない。アイコンを右クリックすると、Direct 召喚したコンパニオンをすべて召喚解除する。")}</p>
    <h2>${pair('Combat Command roles','Combat Command のロール')}</h2><p>${pair('Combat Command has three configurable Combat setups. During a Battle, participating members grant their Team the following role effects. Outside special battles, Custom Combat 1 is selected automatically.',"Combat Command には設定可能な Combat が3つある。バトル中は、参加メンバーが所属チームに以下のロール効果をもたらす。特殊なバトル以外では、Custom Combat 1 が自動で選ばれる。")}</p><div class="table-wrap"><table><thead><tr><th>${pair('Role','ロール')}</th><th>${pair('Behavior and Team effect','行動とチームへの効果')}</th></tr></thead><tbody><tr><td><b>Attack</b></td><td>${pair('Attacks the target; Team damage increases by 5% per participating Attack member. Factor healing to other allies is reduced to 25%; self-healing is unchanged.',"対象を攻撃する。参加中の Attack メンバー1体につき、チームが与えるダメージが5%増加する。因子による他の味方への回復量は25%に減る。自己回復量は変わらない。")}</td></tr><tr><td><b>Defense</b></td><td>${pair('Deals 25% damage, takes 66% damage, and receives three times the knockback. Team damage taken decreases by 5% per participating Defense member. Factor healing to other allies is reduced to 25%; self-healing is unchanged.',"与えるダメージは25%、受けるダメージは66%、受けるノックバックは3倍になる。参加中の Defense メンバー1体につき、チームが受けるダメージが5%減少する。因子による他の味方への回復量は25%に減る。自己回復量は変わらない。")}</td></tr><tr><td><b>Apoyar</b></td><td>${pair('Keeps a safer distance. Offensive Factor damage is 25%, while Team Factor healing increases by 10% per participating Apoyar member.',"より安全な距離を保つ。攻撃系因子が与えるダメージは25%になる。参加中の Apoyar メンバー1体につき、チームの因子による回復量が10%増加する。")}</td></tr></tbody></table></div><p>${pair('A Companion with the Command Factor equipped behaves as Apoyar, but its selected role still counts toward role costs and Team bonuses.',"Command 因子を装備したコンパニオンは Apoyar として行動する。ロールコストとチームボーナスの計算には、選択したロールが引き続き適用される。")}</p>
    <h3>${pair("Overhead icons", "頭上のアイコン")}</h3>
    <p>${pair("Visible Companions display their assigned Attack, Defense, or Apoyar icon overhead. A separate icon indicates an unassigned role. These icons match Combat Command and show the assigned role even when the Command Factor changes the Companion's behavior. On defeat, a separate icon briefly appears overhead and breaks apart.", "表示中のコンパニオンの頭上には、割り当てた Attack、Defense、Apoyar のいずれかのアイコンが表示される。ロール未割り当ては別のアイコンで示す。Combat Command と同じアイコンを使用し、Command 因子で行動が変わっても、表示には割り当てたロールが使われる。倒れると、別のアイコンが頭上に短時間表示されて砕ける。")}</p>
    <figure class="update-figure"><img src="assets/updates/v0.14/team_1.png" alt="${pair("Attack, Defense, and Apoyar icons above Companions.", "コンパニオンの頭上の Attack、Defense、Apoyar アイコン。")}"><figcaption>${pair("Attack, Defense, and Apoyar icons above Companions.", "コンパニオンの頭上の Attack、Defense、Apoyar アイコン。")}</figcaption></figure>
    <h2>${pair('Growth & Grade','成長と Grade')}</h2><p>${pair("HP, ATK and DEF depend on the species profile, acquisition, Grade, training and inherited bonuses. Training uses are shared across the three stats; after ten uses a Companion can be promoted, subject to material and Grade restrictions. There is no per-Companion level or EXP system.","HP、ATK、DEF は、種族プロファイル、取得時の条件、Grade、育成、継承ボーナスによって決まる。育成回数は3つの能力値で共有する。10回育成すると、素材とGradeの条件を満たせば昇格できる。コンパニオン個別のレベルやEXPの仕組みはない。")}</p><p>${pair('The first training gain for each stat is +16 HP, +1.6 ATK or +2.6 DEF; repeated gains to that stat decay by 10%. Each use also grants 10% of the current gain for each of the other two stats. Promotion resets each stat’s decay. HP training increases maximum HP without healing.',"能力値ごとの初回育成量はHP +16、ATK +1.6、DEF +2.6で、同じ能力値を繰り返し育成すると増加量が10%ずつ減衰する。育成するたび、他の2つの能力値も、それぞれの現在の増加量の10%分上がる。昇格すると各能力値の減衰がリセットされる。HPの育成で最大HPは増えるが、HPは回復しない。")}</p><div class="notice">${pair('Training currently stops after nine combined uses at Grade IV. The displayed species base values are not final combat stats.',"現在、Grade IV では合計9回の育成で打ち止めとなる。表示される種族の基礎値は、最終的な戦闘能力値ではない。")}</div>
    <h2>${pair("Factor Bag", "Factor Bag")}</h2><p>${pair("Factor Bag adds 16 saved slots per character for individual Factors. The same contents are available from Contract Tuning and the Factor Complete Collection.", "Factor Bag は、キャラクターごとに因子を1個ずつ保管できる16枠の収納。契約調整と Factor Complete Collection のどちらからでも同じ中身にアクセスできる。")}</p><p>${pair("Click the bag button with an empty cursor to open it, like accessing a Piggy Bank. Release a Factor over the bag button to put it in the first free slot. Use the open slots to store, retrieve, or swap Factors by hand.", "カーソルが空の状態でバッグのボタンをクリックすると、貯金箱のように収納を開ける。因子をボタンの上で離すと、最初の空き枠に入る。展開したスロットでは、因子を手動で収納、取り出し、交換できる。")}</p><p>${pair("If Terraria's normal pickup destinations, including the Void Vault when available, cannot accept a loose Factor, it goes into a free Factor Bag slot.", "有効な場合の Void Vault を含め、Terraria の通常の拾得先に落ちている因子を収納できない場合、Factor Bag の空き枠に入る。")}</p><p>${pair("In Contract Tuning, a Factor can be dragged directly from the Factor Bag onto an eligible socket. Pressing a filled socket with an empty cursor picks up its Factor immediately.", "契約調整では、Factor Bag から装着可能なスロットに因子を直接ドラッグできる。カーソルが空の状態で使用中のスロットを左クリックすると、ボタンを押した時点で因子を拾う。")}</p>
    <figure class="update-figure"><img src="assets/updates/v0.152/factor_bag.gif" alt="${pair("Opening and using the Factor Bag.", "Factor Bag を開いて因子を出し入れする様子。")}"><figcaption>${pair("Opening and using the Factor Bag.", "Factor Bag を開いて因子を出し入れする様子。")}</figcaption></figure>
    <h2>${pair('Factors & aptitude','因子と適性')}</h2><p>${pair('Factors provide abilities and can be innate or equipped. Each Factor occupies one socket. Innate and equipped Factors can be extracted, installed and transferred; each Factor retains its identity and progression. Required Grade, available sockets and uniqueness are separate checks. Aptitude 0 does not by itself prevent equipping a Factor.',"因子は能力を付与し、生得因子と装備因子がある。因子1個につき1スロットを使う。生得因子と装備因子は取り外し、装着、移し替えが可能で、因子ごとの識別情報と成長は維持される。必要Grade、空きスロット、重複制限は個別に判定される。適性が0という理由だけで、因子を装備できなくなることはない。")}</p><p>${pair('In Contract Tuning, click a filled socket with an empty cursor to pick up its Factor. Hold one Factor item and click an unlocked empty socket to install it, or a filled socket to swap the two. Both left and right click work. Multiplayer socket synchronization is not implemented.',"契約調整では、カーソルに何も持たずに使用中のスロットをクリックすると、その因子を拾える。因子アイテムを1個持っているときは、解放済みの空きスロットをクリックすると装着し、使用中のスロットをクリックすると因子を交換する。左クリックと右クリックの両方に対応する。マルチプレイでのスロット同期は未実装である。")}</p><p><a href="#factors">${t('factors')} </a></p><h2>${pair('Glossary',"用語集")}</h2><p>${pair('Words such as Token and AP are explained on the ',"トークンやAPは")} <a href="#terms">${t('terms')}</a>${pair(' page.',"で解説する。")}</p><p>${pair('For Terraria basics, see the official',"Terraria の基本は、公式の")} <a href="https://terraria.wiki.gg/wiki/Guide:Getting_started" target="_blank" rel="noopener">${pair('getting started guide',"初心者向けガイド")}</a>${pair('.',"を参照。")}</p>`}
  const TERM_SECTIONS=[
    [['Contracts & capture','契約と捕獲'],[
      ['Contract','契約','An item that stands for a Companion or a team. Each Companion is held by its own individual Contract, and a Team Contract holds a whole team.',"コンパニオンまたはチームを表すアイテム。各コンパニオンは個別の契約に収まり、チーム契約にはチーム全体が収まる。"],
      ['Empty Contract','空の契約','A blank Contract, in Grades I–IV. Defeating a supported enemy with its magic bolt attempts registration; on success it becomes that species’ Companion Contract, and the captured Companion takes the Empty Contract’s Grade. A Grade I Empty Contract can be crafted from 5 pieces of supported wood and 1 Gel. The wood types can be mixed.',"Grade I～IV の未登録の契約。魔法弾で対応する敵を倒すと登録を試みる。成功するとその種族のコンパニオン契約になり、捕獲したコンパニオンには空の契約のGradeが適用される。Grade I の空の契約は、対応する木材を種類を混ぜて合計5個と、ジェル1個で作成できる。"],
      ['Registration','登録','The capture roll made when an Empty Contract’s bolt defeats an enemy. Base chance is 10% × the Contract’s Grade, minus 6/8/9 points when the species’ reference Grade is 1/2/3 or more higher; each failed attempt with the same Contract against that species adds +8 points (+4 when below the reference Grade), up to 100%. The chance is checked before the current hit adds its bonus.',"空の契約の魔法弾で敵を倒した際の捕獲抽選。基本確率は10% × 契約のGrade。種族の基準Gradeが1、2、または3以上高い場合は、それぞれ6、8、9パーセントポイントを引く。同じ契約で同じ種族への登録に失敗するたびに8パーセントポイント、契約が基準Grade未満なら4パーセントポイントを加え、上限は100%となる。抽選は今回のヒットによる加算の前に行う。"],
      ['Companion','コンパニオン','An enemy registered as an ally through an individual Contract. Its combat stats depend on its species profile, acquisition, Grade, training, and Factors.',"個別の契約を通じて味方として登録した敵。戦闘能力値は種族プロファイル、取得時の条件、Grade、育成、因子によって決まる。"],
      ['Contract scholar','契約学者','A town NPC who gives advice and sells books and Contracts. Contracts and Factors are recorded automatically once obtained. Speaking to the scholar and choosing Reward after meeting the requirements grants Medallions. Medallions obtained once can also be bought from the shop.',"助言を行い、本や契約を販売するタウンNPC。契約や因子は入手時に自動で記録される。条件を満たしてから学者に話しかけ、Reward を選ぶとメダリオンを受け取れる。一度入手したメダリオンはショップでも購入できる。"]
    ]],
    [['Growth','成長'],[
      ['Grade','Grade','A Companion Contract’s growth tier. Ten combined training uses promote it to the next Grade; Grades I–IV are currently supported (Grade V and beyond are not implemented). Grade also sets an Empty Contract’s base registration chance and unlocks Factor sockets.',"コンパニオン契約の成長段階。合計10回の育成で次のGradeに昇格する。現在はGrade I～IV に対応し、Grade V 以降は未実装。空の契約の基本登録確率と、因子スロットの解放もGradeで決まる。"],
      ['Training','育成','Raising a Companion’s HP, ATK and DEF with training items in Contract Tuning. Uses are shared across the three stats: the first gain for a stat is +16 HP, +1.6 ATK or +2.6 DEF, repeated gains to the same stat decay by 10%, and each use also grants 10% of the other two stats’ current gains. Promotion resets each stat’s decay, and HP training raises maximum HP without healing.',"契約調整で育成アイテムを使い、コンパニオンのHP、ATK、DEFを上げること。育成回数は3つの能力値で共有する。それぞれの初回育成量はHP +16、ATK +1.6、DEF +2.6で、同じ能力値を繰り返し育成すると増加量が10%ずつ減衰する。育成するたび、他の2つの能力値も、それぞれの現在の増加量の10%分上がる。昇格すると各能力値の減衰がリセットされる。HPの育成で最大HPは増えるが、HPは回復しない。"],
      ['Contract Tuning','契約調整','The screen opened by right-clicking a Companion Contract in the inventory: the Contract Summary, Factor sockets, training and promotion. If a training item is on the cursor, the right-click requests training instead.',"インベントリでコンパニオン契約を右クリックすると開く画面。契約サマリー、因子スロット、育成、昇格を扱う。カーソルで育成アイテムを持っている場合、右クリックで育成を試みる。"]
    ]],
    [['Factors','因子'],[
      ['Factor','因子',`An ability a Companion can hold, either innate or equipped, one per socket. Each Factor keeps its own identity and progression, and can be extracted, installed and transferred between Companions. ${data.factors.length} Factors are registered across six categories.`,`コンパニオンが持てる能力。生得因子と装備因子があり、1スロットに1個入る。因子ごとの識別情報と成長を維持したまま、取り外し、装着、コンパニオン間での移し替えができる。6カテゴリにわたり、${data.factors.length}種が登録されている。`],
      ['Innate Factor','生得因子','The Factor a Companion has by default for its species. It occupies the innate socket and can be extracted and transferred like any other Factor.',"コンパニオンが種族ごとに初めから持つ因子。生得因子用のスロットに入り、他の因子と同様に取り外しや移し替えができる。"],
      ['Factor socket','因子スロット','A slot on a Companion that holds one Factor. Including the innate socket, a Companion has three sockets at Grade III; a fourth is planned to unlock at Grade VI and is currently unavailable. Equipping checks the Factor’s Required Grade, an open socket and uniqueness separately, and aptitude 0 alone never prevents equipping.',"コンパニオンが因子を1個保持する枠。Grade III では生得因子用を含めて3枠ある。4枠目はGrade VI で解放予定で、現在は利用できない。装備時は因子の必要Grade、空きスロット、重複制限を個別に判定する。適性が0という理由だけで、装備できなくなることはない。"],
      ['Aptitude','適性','A Companion’s affinity, from 0 to 3, for each of the six Factor categories: Essence, Tactics, Technique, Body, Kin and Anomaly. Many Factor effects scale with the wearer’s aptitude in the Factor’s category.',"Essence、Tactics、Technique、Body、Kin、Anomaly の6カテゴリそれぞれに対して、コンパニオンが持つ0～3の値。多くの因子の効果量は、装備者の該当カテゴリの適性に応じて変わる。"],
      ['Rank','Rank','A Factor’s own growth stage: 1, 2, 3, then MASTER. Factor effects often scale with Rank. Some Factors have no Rank progression.',"因子ごとの成長段階。1、2、3、MASTER の順に進む。多くの因子はRankに応じて効果量が変わる。Rankが上がらない因子もある。"],
      ['AP','AP','Growth points a Factor earns, mainly when enemies drop loot coins; AP is granted once per Factor, not once per body. Accumulating AP raises the Factor’s Rank. Some Factors have no AP growth.',"因子が獲得する成長ポイント。主に敵がルートコインを落としたときに得られる。付与は身体ごとに行わず、因子ごとに1回行う。APがたまると因子のRankが上がる。APがたまらない因子もある。"]
    ]],
    [['Teams & combat','チームと戦闘'],[
      ['Team Contract','チーム契約','A Contract that registers several Companions as one team. Its default capacity is 3.0 Command cost, it has one Medallion socket, and team presets are saved to it. Using the Team Contract summons the team; right-clicking while holding it recalls the active members.',"複数のコンパニオンを1チームとして登録する契約。初期上限は指揮コスト3.0で、メダリオン用スロットが1枠ある。チームのプリセットはこの契約に保存される。使用するとチームを召喚し、手に持って右クリックすると活動中のメンバーを呼び戻す。"],
      ['Command cost','指揮コスト','The cost of fielding one Companion. The combined cost of a Team Contract’s members must fit within its capacity.',"コンパニオン1体を編成するためのコスト。チーム契約に登録するメンバーの合計コストは、チーム容量の上限以内に収める必要がある。"],
      ['Direct summon','Direct 召喚','Summoning Companions straight from their individual Contracts, up to three, instead of through a Team Contract. While any Direct Companion is active, Team summoning and Companion revival are blocked.',"チーム契約を介さず、個別の契約からコンパニオンを直接召喚すること。最大3体まで召喚できる。Direct 召喚したコンパニオンが1体でも活動中なら、チーム召喚とコンパニオンの復活はできない。"],
      ['Combat Command','Combat Command','The team orders screen. Three Custom Combat setups (1, 2 and 3) assign a role to each member; role bonuses apply during Team Boss Battles, and outside special battles Custom Combat 1 is selected automatically. Settings save automatically and cannot be edited during a Battle Session.',"チームへの指示を設定する画面。Custom Combat 1、2、3の各設定でメンバーごとにロールを割り当てる。チームボス戦ではロールボーナスが適用され、特殊なバトル以外では Custom Combat 1 が自動で選ばれる。設定は自動保存され、Battle Session 中は編集できない。"],
      ['Role','ロール','The battle assignment given to each team member: Attack, Defense or Apoyar. Attack members attack the target and add +5% team damage each; Defense members deal 25% damage, take 66% damage, taunt in turns, and reduce team damage taken by 5% each; Apoyar members keep their distance, deal 25% offensive Factor damage, and add +10% team Factor healing each. A Companion with the Command Factor behaves as Apoyar, but its selected role still counts toward role costs and team bonuses.',"チームの各メンバーに割り当てる戦闘上の役割。Attack は対象を攻撃し、1体につきチームが与えるダメージを5%増やす。Defense は与えるダメージが25%、受けるダメージが66%となり、交代で挑発し、1体につきチームが受けるダメージを5%減らす。Apoyar は距離を保ち、攻撃系因子のダメージが25%となり、1体につきチームの因子による回復量を10%増やす。Command 因子を持つコンパニオンは Apoyar として行動する。ロールコストとチームボーナスには、選択したロールが引き続き適用される。"],
      ['Team Boss Battle','チームボス戦','A special battle against a supported vanilla boss using a Companion Team. Combat Command role bonuses apply, and team settings and presets are locked while the battle lasts.',"コンパニオンのチームで対応するバニラボスと戦う、特殊な戦闘。Combat Command のロールボーナスが適用され、戦闘中はチーム設定とプリセットを変更できない。"],
      ['Preset','プリセット','A saved team setup stored on a Team Contract: its members and their roles for Custom Combat 1, 2 and 3. Applying a preset only changes the setup; summon the team to deploy it.',"チーム契約に保存した編成。メンバーと、Custom Combat 1、2、3それぞれのロールを保存する。プリセットの適用で変わるのは編成のみ。出撃させるにはチームを召喚する。"],
      ['Medallion','メダリオン','An item equipped in a Team Contract’s single Medallion socket, granting effects or reinforcements to the whole team. A Medallion is first obtained through the Contract scholar’s Reward, and afterwards can also be bought from the shop.',"チーム契約に1枠ある専用スロットに装着し、チーム全体に効果や援軍をもたらすアイテム。初回は契約学者の Reward で入手し、以降はショップでも購入できる。"]
    ]],
    [['Entities & other mechanics','召喚体とその他の仕組み'],[
      ['Token','トークン','A temporary entity summoned by a Factor’s effect, such as a Bee Token, Spider Token or Slime Token. Tokens are not Companions: they have no Contract, Factors or AP of their own, they follow their summoner’s Combat Command, and they disappear when the summoner is defeated or vanishes, or when the Factor is removed. Some Tokens have Hit HP instead of ordinary HP and DEF, and Tokens follow their own rules rather than Companions’ defeat and recovery rules.',"因子の効果で召喚する一時的な存在。例として Bee トークン、Spider トークン、Slime トークンがある。トークンはコンパニオンに含まれず、固有の契約、因子、APを持たない。召喚者の Combat Command に従い、召喚者が倒れるか消失した場合、または因子を取り外した場合に消える。通常のHPとDEFの代わりに Hit HP を持つトークンもある。敗北と復帰にはトークン独自のルールが適用される。"],
      ['Soul form','魂形態','The form Caster-type Companions travel in: they move as a soul and materialize to attack or cast.',"Caster 系コンパニオンの移動形態。魂として移動し、攻撃や詠唱の際に実体化する。"],
      ['Return cooldown','復帰クールダウン','The waiting time after a Companion is defeated before it can return. Defeated Companions are not lost; while a Direct Companion is active, revival is blocked entirely.',"コンパニオンが倒れてから復帰できるようになるまでの待ち時間。倒れてもコンパニオンは失われない。Direct 召喚したコンパニオンが活動中は復活できない。"],
      ['Bloody Capacity / Deadly Capacity','Bloody Capacity / Deadly Capacity','Status displays for summoned Companions. Bloody Capacity shows the used and maximum team capacity and information about summoned Companions. Deadly Capacity shows the number of Direct Companions, up to three; right-click its icon to dismiss all Direct Companions.',"召喚したコンパニオンの状態表示。Bloody Capacity はチーム容量の使用量と上限、召喚中のコンパニオンの情報を表示する。Deadly Capacity は Direct 召喚したコンパニオンの数を最大3体まで表示する。アイコンを右クリックすると、Direct 召喚したコンパニオンをすべて召喚解除する。"],
      ['Contract Documents / Factor Complete Collection','Contract Documents / Factor Complete Collection','Reference books used from the inventory to browse registered Companions and Factors. The Contract scholar sells books such as these.',"インベントリから使うと登録済みのコンパニオンや因子を閲覧できる資料。契約学者はこれらの本などを販売する。"]
    ]]
  ];
  function termSlug(en){return en.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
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
    const seen=new Set();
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
        if(!seen.has(slug)){seen.add(slug);link.dataset.term=slug;}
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
  function showTermPop(ref){if(!ref.dataset.term)return;const x=TERM_INDEX.find(t=>t.slug===ref.dataset.term);if(!x)return;const pop=ensureTermPop();pop.innerHTML=`<strong>${esc(lang==='ja'?x.ja:x.en)}</strong><p>${esc(lang==='ja'?x.dj:x.de)}</p><a href="#terms/${x.slug}">${pair('Open in the glossary →',"用語集の項目を開く →")}</a>`;pop.style.display='block';const r=ref.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;pop.style.left=Math.min(Math.max(4,r.left),Math.max(4,window.innerWidth-pw-4))+'px';const below=r.bottom+6;pop.style.top=(below+ph<=window.innerHeight-4?below:Math.max(4,r.top-ph-6))+'px'}
  function hideTermPop(){if(termPop)termPop.style.display='none'}
  function terms(focusId){content.innerHTML=pageTitle(t('terms'),pair('Terms specific to EaC:Re, following the in-game wording.',"ゲーム内表記に沿った EaC:Re 固有の用語。"))+TERM_SECTIONS.map(([h,rows])=>`<h2>${esc(lang==='ja'?h[1]:h[0])}</h2><div class="table-wrap"><table><tbody>${rows.map(([en,ja,de,dj])=>`<tr id="term-${termSlug(en)}"><td><b>${esc(lang==='ja'?ja:en)}</b></td><td>${esc(lang==='ja'?dj:de)}</td></tr>`).join('')}</tbody></table></div>`).join('');if(focusId){requestAnimationFrame(()=>{const el=document.getElementById('term-'+focusId);if(el){el.scrollIntoView({block:'center'});el.classList.add('term-flash');setTimeout(()=>el.classList.remove('term-flash'),1900);}})}}
  function factorIcon(category){return `<img class="factor-mini" src="assets/factor_${esc(category.toLowerCase())}.png" alt="">`}
  function makeFilters(type){return `<div class="filters"><input id="search" type="search" placeholder="${t('search')}" aria-label="${t('search')}">${type==='factors'?`<select id="category" aria-label="${t('category')}"><option value="">${t('all')}</option>${[...new Set(data.factors.map(x=>x.category))].sort().map(x=>`<option>${esc(x)}</option>`).join('')}</select><label class="sort-label" for="sort">${pair('Sort by','\u4e26\u3079\u66ff\u3048')}</label><select id="sort"><option value="name">${t('name')}</option><option value="category">${t('category')}</option><option value="grade">${t('grade')}</option><option value="ranks">${t('ranks')}</option></select><select id="direction" aria-label="${pair('Sort direction','\u4e26\u3073\u9806')}"><option value="asc">${pair('Ascending','\u6607\u9806')}</option><option value="desc">${pair('Descending','\u964d\u9806')}</option></select>`:`<label class="sort-label" for="companion-sort">${pair('Sort by','\u4e26\u3079\u66ff\u3048')}</label><select id="companion-sort"><option value="name">${t('name')}</option><option value="cost">${pair('Command cost: highest first','\u6307\u63ee\u30b3\u30b9\u30c8\u306e\u9ad8\u3044\u9806')}</option>${['Essence','Tactics','Technique','Body','Kin','Anomaly'].map(c=>`<option value="${c}">${esc(c)} ${pair('aptitude: highest first',"適性の高い順")}</option>`).join('')}</select>`}</div><p class="count" id="count"></p><div class="table-wrap"><table><thead id="head"></thead><tbody id="rows"></tbody></table></div>`}
  function profileCategory(body){return body==='RootedTurret'?'Caster':body}
  function statusCards(ids,factorKey){
    const statuses=window.WIKI_STATUSES||{};
    return `<div class="status-list">${ids.map(id=>{const e=statuses[id];if(!e)return '';const name=lang==='ja'?e.ja:e.en,description=lang==='ja'?e.descJa:e.desc,note=window.FACTOR_STATUS_NOTES?.[factorKey]?.[id];
      return `<article class="status-card">${e.icon?`<img class="status-icon" src="assets/status/${esc(e.icon)}" alt="">`:`<span class="status-no-icon" title="${pair('No separate in-game icon',"ゲーム内に個別アイコンなし")}" aria-hidden="true">—</span>`}<div><strong>${esc(name)}</strong> <span class="status-kind">${e.kind==='buff'?pair('Buff / beneficial effect','バフ・有利な効果'):pair('Debuff / harmful effect','デバフ・不利な効果')}</span><p>${esc(description)}</p>${note?`<p>${esc(lang==='ja'?note.ja:note.en)}</p>`:''}${e.icon?'':`<small>${pair('No separate in-game icon',"ゲーム内に個別アイコンなし")}</small>`}</div></article>`}).join('')}</div>`;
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
    return `<section class="status-section"><h2>${pair("Native status effects","固有の状態効果")}</h2><p>${pair('Regardless of Factors, this Companion’s own attacks apply the following status effects. Status effects from Factors are listed on each Factor’s page.',"このコンパニオン自身の攻撃は、因子に関係なく、以下の状態効果を付与する。因子による状態効果は、各因子のページに記載する。")}</p><ul>${items}</ul></section>`;
  }
  function factorAcquisition(factor){
    const special={
      flame:['Purchase from the Merchant for 2 gold 50 silver.',"Merchant から金貨2枚と銀貨50枚で購入できる。"],
      yo_yoyo:['Purchase from the Skeleton Merchant for 10 gold.',"Skeleton Merchant から金貨10枚で購入できる。"],
      nature:['Purchase from the Dryad for 15 gold.',"Dryad から金貨15枚で購入できる。"],
      hand_grenade:['Purchase from the Demolitionist for 10 gold.',"Demolitionist から金貨10枚で購入できる。"],
      a_brief_respite:['Talk to the Guide while receiving Cozy Fire. Once per character per Guide lifetime.',"Cozy Fire を受けている間に Guide と話すと入手できる。各キャラクターにつき、Guide の生存期間ごとに1回。"],
      first_aid:['Dropped when the Nurse dies.',"Nurse が死亡すると落とす。"],
      brightness:['A new Undead Miner Contract starts with this Factor equipped; it is separate from the innate Factor.',"新規の Undead Miner Contract に初めから装備されている。生得因子とは別枠である。"]
    };
    const companions=data.companions.filter(c=>c.innate===factor.id).sort((a,b)=>a.name.localeCompare(b.name,'en'));
    const list=companions.length?`<ul class="factor-companion-list">${companions.map(c=>`<li><a href="#companion/${encodeURIComponent(c.id)}">${c.icon?`<img class="mini" src="${esc(c.icon)}" alt="">`:''}${esc(c.name)}</a></li>`).join('')}</ul>`:`<p>${pair('No Companions are currently listed with this default innate Factor.',"この初期生得因子を持つコンパニオンは、現在掲載されていない。")}</p>`;
    const route=special[factor.id];
    return `<section class="factor-acquisition"><h2>${pair('Acquisition','入手方法')}</h2><h3>${pair('Default innate Companions',"初期生得因子として持つコンパニオン")}</h3><p>${pair("Companions that start with this Factor are listed below. It can be extracted and transferred.","以下のコンパニオンは初めからこの因子を持つ。因子は取り外しや移し替えができる。")}</p>${list}${route?`<h3>${pair('Other acquisition','その他の入手方法')}</h3><p>${esc(lang==='ja'?route[1]:route[0])}${factor.id==='brightness'?` <a href="#companion/undead_miner">${pair('Undead Miner profile',"Undead Miner のプロファイル")}</a>`:''}</p>`:''}</section>`;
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
      ${axes.map((key,i)=>{const [x,y]=point(i,112);return `<image class="aptitude-icon" href="assets/factor_${key.toLowerCase()}.png" x="${x-9}" y="${y-9}" width="18" height="18"/>`}).join('')}
      ${axes.map((key,i)=>{const [x,y]=point(i,140);const anchor=i===0||i===3?'middle':i<3?'start':'end';return `<text class="aptitude-label" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${esc(key)} <tspan class="aptitude-value">${values[i]}</tspan></text>`}).join('')}
      </svg></div></div>`;
  }
  function companionStatusPanel(x){
    const innate=data.factors.find(f=>f.id===x.innate);
    const name=x.innate?factorLink(x.innate):pair('None','なし');
    const category=innate?`${factorIcon(innate.category)}${esc(innate.category)}`:(x.innate?t('notAvailable'):pair('None','なし'));
    return `<section class="companion-aptitude" aria-label="${pair('Default aptitude','初期適性')}">${x.aptitude?aptitudeChart(x.aptitude):`<p>${t('notAvailable')}</p>`}</section>
      <aside class="default-factor-panel"><h3>${pair('Default Factor',"初期因子")}</h3><div class="default-factor-content"><dl><div><dt>${pair('Innate Factor',"生得因子")}</dt><dd>${name}</dd></div><div><dt>${pair('Category',"カテゴリ")}</dt><dd>${category}</dd></div><div><dt>Grade</dt><dd>I</dd></div></dl><p>${innateNote()}</p></div></aside>`;
  }
  function companionList(){content.innerHTML=pageTitle(t('companions'),pair("Profiles of supported enemies that can be registered as Companions.","コンパニオンとして登録できる敵のプロファイル。"))+`<div class="notice">${t('statsNote')} ${innateNote()}</div>`+makeFilters('companions');$('#head').innerHTML=`<tr>${['name','hp','atk','def','body','cost','innate'].map(x=>`<th>${t(x)}</th>`).join('')}</tr>`;function update(){const q=$('#search').value.toLowerCase(),sort=$('#companion-sort').value||'name',nameOf=x=>lang==='ja'?x.nameJa:x.name,locale=lang==='ja'?'ja':'en';const metric=x=>sort==='cost'?(x.cost==null?null:Number(x.cost)):(x.aptitude?.[sort]??null);let items=data.companions.filter(x=>(Object.values(x).join(' ')+' '+profileCategory(x.body)).toLowerCase().includes(q));items.sort((a,b)=>{if(sort!=='name'){const av=metric(a),bv=metric(b);if(av===null&&bv!==null)return 1;if(bv===null&&av!==null)return -1;if(av!==null&&bv!==null&&av!==bv)return bv-av}return nameOf(a).localeCompare(nameOf(b),locale)});$('#count').textContent=`${items.length} / ${data.companions.length} ${t('showing')}`;$('#rows').innerHTML=items.map(x=>`<tr><td><a href="#companion/${encodeURIComponent(x.id)}">${x.icon?`<img class="mini" src="${esc(x.icon)}" alt="">`:'<img class="mini" src="assets/mod_icon.png" alt="">'}${esc(nameOf(x))}</a>${sort!=='name'&&sort!=='cost'?`<br><span class="count">${esc(sort)}: ${metric(x)??t('notAvailable')}</span>`:''}</td><td>${esc(x.hp)}</td><td>${esc(x.atk)}</td><td>${esc(x.defense)}</td><td>${esc(profileCategory(x.body))}</td><td>${esc(x.cost||'\u2014')}</td><td>${factorLink(x.innate)}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">${t('noResults')}</td></tr>`;linkTerms($('#rows'))};$('#search').addEventListener('input',update);$('#companion-sort').addEventListener('change',update);update()}
  function factorList(){content.innerHTML=pageTitle(t('factors'),pair("Effects, requirements, and acquisition information for available Factors.","利用できる因子の効果、要件、入手方法。"))+`<div class="notice">${t('factorNote')}</div>`+makeFilters('factors');$('#head').innerHTML=`<tr>${['name','category','grade','ranks','effect'].map(x=>`<th>${t(x)}</th>`).join('')}</tr>`;$('#search').value=factorListState.search;$('#category').value=factorListState.category;$('#sort').value=factorListState.sort;$('#direction').value=factorListState.direction;function update(){factorListState.search=$('#search').value;factorListState.category=$('#category').value;factorListState.sort=$('#sort').value;factorListState.direction=$('#direction').value;const q=$('#search').value.toLowerCase(),cat=$('#category').value,sort=$('#sort').value||'name',direction=$('#direction').value==='desc'?-1:1;const nameOf=x=>factorDisplayName(lang==='ja'?x.nameJa:x.name);let items=data.factors.filter(x=>(!cat||x.category===cat)&&Object.values(x).join(' ').toLowerCase().includes(q));items.sort((a,b)=>{let result=sort==='name'?nameOf(a).localeCompare(nameOf(b),lang==='ja'?'ja':'en'):sort==='category'?a.category.localeCompare(b.category):a[sort]-b[sort];return direction*result||nameOf(a).localeCompare(nameOf(b),lang==='ja'?'ja':'en')});$('#count').textContent=`${items.length} / ${data.factors.length} ${t('showing')}`;$('#rows').innerHTML=items.map(x=>`<tr><td>${factorIcon(x.category)}<a href="#factor/${encodeURIComponent(x.key)}">${esc(nameOf(x))}</a></td><td>${esc(x.category)}</td><td>${x.grade}</td><td>${x.ranks===1?'\u2014':x.ranks}</td><td>${lang==='ja'&&!x.descriptionJa?'[English] ':''}${esc((lang==='ja'&&x.descriptionJa?x.descriptionJa:x.description).split('\n')[0])}</td></tr>`).join('')||`<tr><td colspan="5" class="empty">${t('noResults')}</td></tr>`;linkTerms($('#rows'))};$('#search').addEventListener('input',update);for(const id of ['category','sort','direction'])$('#'+id).addEventListener('change',update);update()}
  const CHANGE_HISTORY={
    factor:{
      BubbleShield:[{version:'0.152',changes:["When a protective bubble breaks, Bubble Shield restores half the damage taken from that hit, rounded down.","Bubble Shield の防護泡が割れると、そのヒットで受けたダメージの半分を回復する。端数は切り捨てる。"],rationale:["The recovery gives shielded hits a noticeable benefit while keeping the existing damage reduction and bubble limits to minimize disruption to combat balance.","防護泡の効果を体感しやすくする一方、従来のダメージ軽減と泡の上限を維持し、戦闘バランスへの影響を抑える意図がある。"]}],
      PredatoryFeeding:[{version:'0.152',changes:["During Feeding, incoming hit damage is multiplied by (100 + 5 × Grade)% and then increased by 2. This also applies to hits on worm segments.","Feeding 中は被弾ダメージに (100 + 5 × Grade)% を掛けたあと、2を加える。ワームの体節への命中にも適用される。"],rationale:["The flat Grade-based penalty introduced in 0.151 put worm Companions at too much risk, especially across repeated hits to their segments. Replacing it with a percentage-based increase plus a flat 2 preserves a cost for Feeding’s damage bonus while keeping worm Companions enjoyable to use.","0.151で導入したGrade依存の固定加算は、特に体節が繰り返し攻撃されるワーム系コンパニオンにとって負担が大きすぎた。割合による増加と固定の+2に置き換え、Feeding の火力ボーナスにリスクを残しつつ、ワーム系でも楽しく使えるようにした。"]}, {
        version:'0.151',
        changes:[
          'While Feeding is active, extra damage taken per hit increased from a flat +2 to 2 + 3 × the wearer’s Grade. The increase also applies to hits on worm segments.',
          'Feeding 中の被弾1回あたりの追加ダメージを、固定の +2 から 2 + 3 × 装備者の Grade に変更した。ワームの各部位への命中にも適用される。',
        ],
        rationale:[
          'Future updates could make Feeding’s damage bonus disproportionately strong and undermine combat balance. Scaling the extra damage taken with Grade is intended to keep the risk of taking hits commensurate with the reward of doubled damage on supported attacks.',
          '今後のアップデートで Feeding のダメージボーナスが突出し、戦闘バランスが崩れてゲームの楽しさを損なう可能性を考慮した。対象となる攻撃のダメージが2倍になる利点に見合うよう、被弾時のリスクを Grade に応じて引き上げた。',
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
  function companionDetail(id){let x=data.companions.find(a=>a.id===id);if(!x){companionList();return}let source=`https://terraria.wiki.gg/wiki/${encodeURIComponent(x.name.replaceAll(' ','_'))}`;let staticImage=!x.gif;let gif=x.gif||x.staticImage;content.innerHTML=`<a class="back" href="#companions">${t('back')}</a><h1>${x.icon?`<img class="mini" src="${esc(x.icon)}" alt="">`:''}${esc(lang==='ja'?x.nameJa:x.name)}</h1><p class="lede">${pair('Companion profile','コンパニオンのプロフィール')}</p><h2>${pair('Default aptitude','\u521d\u671f\u9069\u6027')}</h2><div class="companion-overview"><aside class="infobox"><h3>${esc(lang==='ja'?x.nameJa:x.name)}</h3><div class="sprite-stage"><img class="${staticImage?'wiki-static':''}" src="${esc(gif)}" alt="${esc(x.name)} ${staticImage?pair('Terraria Wiki image','Terraria Wikiの画像'):pair('animation','アニメーション')}" data-fallback="${esc(x.gifFallback)}" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;delete this.dataset.fallback}else{this.hidden=true;this.nextElementSibling.hidden=false}"><div class="sprite-fallback" hidden>${!staticImage&&x.icon?`<img src="${esc(x.icon)}" alt="">`:''}<span>${staticImage?pair('Wiki image unavailable',"Wiki画像を表示できない"):t('spriteMissing')}</span></div></div><dl>${[['hp',x.hp],['atk',x.atk],['def',x.defense],['body',profileCategory(x.body)],['cost',x.cost||'—'],['baseGrade',x.grade||'—'],['innate',x.innate?.replaceAll('_',' ')||'—']].map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${k==='innate'?(x.innate?factorLink(x.innate):pair('None','\u306a\u3057')):esc(v)}</dd></div>`).join('')}</dl><div class="sprite-credit"><a href="${source}" target="_blank" rel="noopener">${staticImage?pair('Terraria Wiki article',"Terraria Wikiの記事"):t('source')} </a>${staticImage?` | <a href="${esc(x.staticImage)}" target="_blank" rel="noopener">${pair('Wiki image',"Wiki画像")}</a>`:''}${x.gifFallback?` | <a href="${esc(x.gifFallback)}" target="_blank" rel="noopener">APNG</a>`:''}</div></aside>${companionStatusPanel(x)}</div><p class="companion-base-note">${t('statsNote')}</p>${window.COMPANION_NOTES?.[x.id]?`<h2>${pair('Behavior','\u884c\u52d5')}</h2><p>${esc(window.COMPANION_NOTES[x.id][lang==='ja'?1:0])}</p>`:''}${companionNativeStatuses(x)}${window.COMPANION_FLAVOR?.[x.id]?`<section class="flavor"><h2>${pair('Terraria trivia','\u30c6\u30e9\u30ea\u30a2\u306e\u8c46\u77e5\u8b58')}</h2><p class="count">${pair('About the original Terraria enemy',"Terraria本編の敵に関する情報")}</p><p>${esc(window.COMPANION_FLAVOR[x.id][lang==='ja'?'ja':'en'])}</p><a href="${esc(window.COMPANION_FLAVOR[x.id].source)}" target="_blank" rel="noopener">${pair("Terraria Wiki article","Terraria Wikiの記事")}</a></section>`:''}${changeHistory('companion',x.id)}`}
  const FACTOR_EFFECT_IMAGES={
    BubbleShield:["bubbleshield.png", "A Companion surrounded by Bubble Shield's blue protective arcs.", "Bubble Shield の青い弧に守られたコンパニオン。"],
    Cold:["cold.png", "A Companion with a pale frost coating from Cold.", "Cold による白い霜に覆われたコンパニオン。"],
    Double:["double.png", "Two matching Companions summoned by Double, shown side by side.", "Double で召喚された同じ姿のコンパニオン2体。"],
    Gigantism:["giant.png", "A Companion at its usual size (left) and enlarged by Gigantism (right).", "通常の大きさのコンパニオン（左）と、Gigantism で巨大化したコンパニオン（右）。"],
    Moisture:["moisture.png", "Blue droplets appear around a Companion affected by Moisture.", "Moisture が付与されたコンパニオンの周囲に青い水滴が見える。"],
    NightSight:["nightsight.png", "A Companion outlined in blue while Night Sight is active at night.", "夜間に Night Sight が発動し、青い輪郭が表示されたコンパニオン。"],
    QuickToAnger:["rage.png", "Red particles appear beside a Companion with rage from Quick to Anger.", "Quick to Anger による Rage が発動したコンパニオンのそばに赤い粒子が見える。"],
    Sandpit:["sand.png", "A Companion with Sandpit active in the desert, surrounded by a sandy haze.", "砂漠で Sandpit が発動し、砂ぼこりに包まれたコンパニオン。"],
    SharkronForm:["sharkron.png", "A Companion transformed into a flying Sharkron by the Shark Factor, above the player.", "Shark 因子で飛行する Sharkron に変身し、プレイヤーの上方にいるコンパニオン。"],
    Sunlight:["sunlight.png", "A Companion outlined in gold while Sunlight is active during the day.", "昼間に Sunlight が発動し、金色の輪郭が表示されたコンパニオン。"],
    Swarm:["bee.png", "A Bee Token from Swarm flies beside its summoner.", "Swarm が召喚した Bee トークンが、召喚者のそばを飛んでいる。"],
  };

  function factorEffectFigure(key){
    if(key==='MaggotManipulation')return maggotManipulationFigure();
    const effectImage=FACTOR_EFFECT_IMAGES[key];
    if(!effectImage)return '';
    const [file,en,ja]=effectImage;
    const caption=esc(pair(en,ja));
    return `<figure class="update-figure"><img src="assets/factor-effects/${file}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`;
  }

  function factorDetail(id){let x=data.factors.find(a=>a.key===id);if(!x){factorList();return}let name=factorDisplayName(lang==='ja'?x.nameJa:x.name),desc=lang==='ja'&&x.descriptionJa?x.descriptionJa:x.description;content.innerHTML=`<a class="back" href="#factors">${t('back')}</a>${pageTitle(name,pair('Factor reference',"因子の詳細情報"))}<aside class="infobox"><h3>${factorIcon(x.category)}${esc(name)}</h3><dl>${[['category',x.category],['grade',x.grade],['ranks',x.ranks===1?t('oneRank'):x.ranks+' '+t('rankMax')]].map(([k,v])=>`<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></aside>${x.masterName?`<div class="notice">${pair('At MASTER, its display name is',"MASTER時の表示名")}: <strong>${esc(factorDisplayName(lang==='ja'&&x.masterNameJa?x.masterNameJa:x.masterName))}</strong>.</div>`:''}<h2>${t('effect')}</h2>${x.formula?`<div class="factor-formula">${esc(x.formula)}</div>`:''}${lang==='ja'&&!x.descriptionJa?'<p class="notice">英語原文が更新されたため、翻訳を確認するまでは英語で表示する。</p>':''}<div class="effect">${effectHtml(desc,x.key)}</div>${factorEffectFigure(x.key)}${factorAcquisition(x)}<section class="status-section"><h2>${pair('Buffs and debuffs','\u30d0\u30d5\u30fb\u30c7\u30d0\u30d5')}</h2>${(window.FACTOR_STATUSES?.[x.key]||[]).length?`<p>${pair('Possible effects are shown below. See the Factor description above for activation conditions, targets, Rank and duration.',"以下は発生しうる効果である。発動条件、対象、Rank、持続時間は上の因子説明を参照。")}</p>${statusCards(window.FACTOR_STATUSES[x.key],x.key)}`:`<p>${pair('No named status effects are listed for this Factor.',"この因子に対応する名前付きの状態効果は掲載されていない。")}</p>`}</section>${changeHistory('factor',x.key)}`}
  function medallionRequirements(ids,bloodMoon=false){
    const links=ids.map(id=>{const companion=data.companions.find(c=>c.id===id);return companion?`<a class="medallion-companion-link" href="#companion/${encodeURIComponent(id)}">${companion.icon?`<img class="medallion-companion-icon" src="${esc(companion.icon)}" alt="">`:''}${esc(companion.name)}</a>`:esc(id.replaceAll('_',' '))}).join(', ');
    const text=bloodMoon?pair("Available through the Contract scholar Reward option during a Blood Moon after all listed Companions are registered in Contract Documents:","次のコンパニオンをすべて Contract Documents に登録すると、ブラッドムーン中に契約学者の Reward で受け取れる。対象は"):pair("Available through the Contract scholar Reward option after all listed Companions are registered in Contract Documents:","次のコンパニオンをすべて Contract Documents に登録すると、契約学者の Reward で受け取れる。対象は");
    return `<p><strong>${pair('Acquisition:','入手方法')}</strong> ${text} ${links}${pair('.','。')}</p>`;
  }
  function medallions(){content.innerHTML=pageTitle(t('medallions'),pair("Medallions are equipped in Team Contracts and provide team-wide effects.","メダリオンはチーム契約に装着し、チーム全体に効果をもたらす。"))+`
    <h2><span class="medallion-icon"><img src="assets/test_medallion.png" alt=""></span>First Medallion</h2><p>${pair('Grants Team Companions bonuses according to their role: Attack gains ATK +2, Defense gains DEF +4, and Apoyar gains maximum HP +20.',"チームのコンパニオンにロール別のボーナスを付与する。Attack はATK +2、Defense はDEF +4、Apoyar は最大HP +20。")}</p>${medallionRequirements(['green_slime','blue_slime'])}
    <h2><span class="medallion-icon"><img src="assets/bee_stinger_medallion.png" alt=""></span>Bee Stinger Medallion</h2><p>${pair("When an eligible Team Companion deals positive non-DoT damage, there is a 12% chance to release up to three Bee Tokens. Each Bee Token has 8 base ATK and can deal damage on up to three successful hits.","条件を満たしたチームのコンパニオンが、継続ダメージ以外で0を超えるダメージを与えると、12%の確率で Bee トークンを最大3体放つ。各 Bee トークンの基礎ATKは8で、最大3回のヒットでダメージを与えられる。")}</p>${medallionRequirements(['spiked_jungle_slime','hornet','man_eater'])}
    <h2><span class="medallion-icon"><img src="assets/slash_medallion.png" alt=""></span>Slash Medallion</h2><p>${pair('Direct attacks from the team share a counter. Every seventh direct hit releases a slash for 150% of the highest Companion ATK in the team.',"チーム内の直接攻撃はカウンターを共有する。直接攻撃が7回命中するたびに斬撃を放ち、チーム内で最も高いコンパニオンのATKの150%に相当するダメージを与える。")}</p>${medallionRequirements(['crawdad','antlion_charger','umbrella_slime'])}
    <h2><span class="medallion-icon eye"><img src="assets/eye_of_cthulhu_medallion.png" alt=""></span>Eye of Cthulhu Medallion</h2><p>${pair('Once per boss encounter, calls a single-player Eye reinforcement when encounter health falls to 95% or below. The Eye has 32 ATK; its afterimages have 16 ATK. It retreats after the Eye and afterimages deal damage equal to 20% of encounter maximum health. Servants have 16 ATK, explode after three successful hits and do not count toward the Eye’s retreat quota.',"ボス戦につき1回、戦闘の残りHPが95%以下になると、シングルプレイ用の Eye の援軍を呼ぶ。Eye のATKは32、残像のATKは16。Eye と残像が合わせて戦闘の最大HPの20%に相当するダメージを与えると、Eye は撤退する。Servant のATKは16で、3回命中すると爆発する。Servant は Eye の撤退に必要なダメージ量に数えない。")}</p><p>${pair('After defeating the Eye of Cthulhu, claim it from the Contract scholar using Reward.',"Eye of Cthulhu を倒した後、契約学者の Reward で受け取る。")}</p>
    <h2><span class="medallion-icon"><img src="assets/clock_up_medallion.png" alt=""></span>Clock Up Medallion</h2><p>${pair('<b>Clock Up</b> has a 24% chance to activate on eligible attacks, granting the attacker <b>Time Burn</b> for 4 seconds: speed +20%, acceleration +12%, ATK +8 and DEF -4.',"条件を満たす攻撃で <b>Clock Up</b> が24%の確率で発動し、攻撃者に <b>Time Burn</b> を4秒間付与する。速度 +20%、加速度 +12%、ATK +8、DEF -4。")}</p><p>${pair('When Time Burn ends, the first enemy hit by the triggering attack takes one non-critical extra hit if it remains a valid target. Another successful Clock Up roll ends Time Burn early without restarting it. Factor and Token projectiles cannot trigger Clock Up; the extra hit triggers no Factor hit effects or Medallion roll.',"Time Burn が終了すると、発動のきっかけとなった攻撃が最初に命中した敵に、その敵が引き続き有効な対象であれば、クリティカルにならない追加ヒットが1回発生する。Clock Up の抽選に再び当たると、Time Burn は再開せず早期に終了する。因子とトークンの飛び道具では Clock Up は発動しない。追加ヒットによる因子のヒット効果やメダリオンの抽選は発生しない。")}</p>${medallionRequirements(['ghost','cave_bat','piranha'])}
    <h2><span class="medallion-icon"><img src="assets/drug_medallion.png" alt=""></span>Drug Medallion</h2><p>${pair('Team Companions gain 16% maximum HP and ATK, but lose 12% DEF.',"チームのコンパニオンの最大HPとATKが16%増加し、DEFが12%減少する。")}</p>${medallionRequirements(['zombie','demon_eye','jungle_slime'])}
    <h2><span class="medallion-icon"><img src="assets/combustion_medallion.png" alt=""></span>Combustion Medallion</h2><p>${pair('Enemy deaths cause explosions dealing 100% of the highest active Team Companion ATK. Enemies killed by an explosion cause smaller explosions dealing 60% of that ATK.',"敵が死亡すると爆発し、活動中のチームメンバーのうち最も高いATKの100%に相当するダメージを与える。爆発で倒れた敵は小規模な爆発を起こし、そのATKの60%に相当するダメージを与える。")}</p>${medallionRequirements(['undead_miner','red_slime','black_slime','yellow_slime'])}
    <h2><span class="medallion-icon"><img src="assets/ravenous_bite_medallion.png" alt=""></span>Ravenous Bite Medallion</h2><p>${pair('When an eligible Team Companion deals damage, there is a 12% chance to heal living Team Companions for 4–9 HP. During a Blood Moon, the healing increases by 4 HP.',"条件を満たすチームのコンパニオンがダメージを与えると、12%の確率で生存中のチームメンバーのHPを4～9回復する。ブラッドムーン中は、回復量が4HP増加する。")}</p>${medallionRequirements(['blood_zombie'],true)}
    <h2><span class="medallion-icon"><img src="assets/rain_of_knives_medallion.png" alt=""></span>Rain of Knives Medallion</h2><p>${pair('Team Companions gain ATK +3. During a Blood Moon, three knives strike an available target approximately every 4 seconds; each deals 120% of the lowest active Team Companion ATK.',"チームのコンパニオンのATKが3増加する。ブラッドムーン中は、攻撃可能な対象に約4秒ごとにナイフ3本が当たる。各ナイフは、活動中のチームメンバーのうち最も低いATKの120%に相当するダメージを与える。")}</p>${medallionRequirements(['drippler'],true)}
    <h2><span class="medallion-icon"><img src="assets/sobbing_medallion.png" alt=""></span>Sobbing Medallion</h2><p>${pair('Summons a Zombie Token without HP or DEF. Its ATK comes from the active Team Companion with the highest DEF. During a Blood Moon, a Blood Zombie Token and a Drippler Token appear instead; the Blood Zombie periodically grants Rage to the team.',"HPとDEFを持たない Zombie トークンを召喚する。ATKには、活動中のチームメンバーのうちDEFが最も高いコンパニオンのATKを用いる。ブラッドムーン中は、代わりに Blood Zombie トークンと Drippler トークンが出現する。Blood Zombie は、一定間隔でチームに Rage を付与する。")}</p>${medallionRequirements(['blood_zombie','drippler'],true)}
    <div class="notice">${pair('After a Medallion has been obtained, the Contract scholar sells another for 25 gold.',"メダリオンを入手すると、契約学者が同じメダリオンを金貨25枚で販売する。")}</div>`}
  const savedScroll={};let prevPage='';const factorListState={search:'',category:'',sort:'name',direction:'asc'};function render(){let [page,id]=decodeURIComponent(location.hash.slice(1)||'home').split('/');if(prevPage==='companions'||prevPage==='factors')savedScroll[prevPage]=window.scrollY;let nav=page==='companion'?'companions':page==='factor'?'factors':page;if(!['home','update','systems','terms','companions','factors','medallions'].includes(nav))nav='home';setUI(nav);if(page==='companion')companionDetail(id);else if(page==='factor')factorDetail(id);else if(page==='terms')terms(id);else ({home,update,systems,companions:companionList,factors:factorList,medallions}[nav])();linkTerms(content);if(page==='companions'||page==='factors')window.scrollTo({top:savedScroll[page]||0,behavior:'instant'});else window.scrollTo(0,0);prevPage=page;}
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
