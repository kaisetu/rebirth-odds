/* 生まれる確率：一生の出来事の表（その1：海・深海・土・地下・胃・腸・空気・海底）。2026-12-09 から（大きな変更・第2段）。
   段階に入ると、その生き物のすみか（env）に合った出来事が、短い文と演出で知らされます。見せ方だけで、死亡の割合や確率には関わりません（simulate の結果も変わりません）。
   表は events.js・events-2.js・events-3.js（出来事）、events-4.js（近づくものと守り方の文）、演出は events-fx.js、動きと画面は events-ui.js、実績は events-ach.js。
   書き方：var S = V.at('すみか');  S('名前', '演出', '種類', '日本語', 'English', { k: なかま, e: 0|1, ag: [下, 上], w: 重み })
   記号 id は「すみか:名前」で、実績のために保存される（inochikuji.meta）ので、あとから変えない。
   演出：rain storm current wind bloom shadow school glow snow heat dust leaves rays night bubbles ripple spark fog（events-fx.js）
   種類 c：wx 天気・季節／food えさ／move 流れ・運ばれる／crowd 仲間／big 大きな影／light 光と時間／earth 地面と水／life からだと暮らし
   k：'bac arc' のように、なかまの記号を空白で区切る（なければすべて）　e：0＝卵・種・胞子の段階には出さない（えさの出来事は初めから 0）、1＝その段階だけ
   ag：人間の年齢の範囲 [下, 上)（人間の出来事には必ず付ける） */
(function () {
  var V = window.RO_EV = window.RO_EV || { list: [], by: {}, warn: {}, hold: {}, fx: {}, cats: ['wx', 'food', 'move', 'crowd', 'big', 'light', 'earth', 'life'] };
  V.at = function (env) {
    return function (id, fx, c, ja, en, o) {
      var r = o || {}; r.id = env + ':' + id; r.env = env; r.fx = fx; r.c = c; r.t = [ja, en];
      if (c === 'food' && r.e === undefined) r.e = 0;
      V.list.push(r); V.by[r.id] = r;
    };
  };
  var S;

  S = V.at('sea');
  S('storm', 'storm', 'wx', '嵐で海面があれ、水が深くまでかき混ぜられた', 'A storm roughened the surface and stirred the water deep down');
  S('bloom', 'bloom', 'food', '栄養が流れこみ、えさがぐんと増えた', 'Nutrients washed in and food suddenly grew plentiful');
  S('current', 'current', 'move', '海流に乗って、遠くへ運ばれていった', 'A current carried you far away');
  S('sunrise', 'rays', 'light', '日がのぼり、光が海の中まで差しこんだ', 'The sun rose and light poured into the water');
  S('night', 'night', 'light', '日がしずみ、あたりが暗くなっていった', 'The sun set and the water slowly darkened');
  S('foam', 'bubbles', 'wx', '波がくだけ、細かい泡の雲が通りすぎた', 'Breaking waves sent a cloud of tiny bubbles past');
  S('warm', 'heat', 'wx', '暑い日がつづき、海面の水があたたまった', 'A hot spell warmed the surface water');
  S('crowd', 'spark', 'crowd', 'まわりに、同じ仲間の細胞がびっしり集まっていた', 'Countless cells of your own kind crowded around you', { k: 'bac arc pro' });
  S('dust', 'dust', 'earth', '風がはこぶ砂ぼこりが、海に鉄分をふりまいた', 'Wind-blown dust sprinkled iron over the sea');

  S = V.at('deep');
  S('snow', 'snow', 'food', '上から、マリンスノーがゆっくり降ってきた', 'Marine snow drifted down out of the dark');
  S('glow', 'glow', 'light', '遠くで、生き物の光がちらちらまたたいた', 'Far away, living lights flickered in the dark');
  S('current', 'current', 'move', '深い海の、ゆっくりした流れに運ばれた', 'The slow deep current carried you along');
  S('shadow', 'shadow', 'big', '暗やみの上を、大きな影がゆっくり通りすぎた', 'A huge shape glided past overhead in the dark');
  S('fall', 'bloom', 'food', '大きな生き物のなきがらが沈んできて、えさがあふれた', 'A great carcass sank down and food spilled out');
  S('quiet', 'night', 'light', '何も起こらない、静かな暗やみがつづいた', 'Nothing happened in the quiet dark');
  S('press', 'fog', 'earth', '重い水圧が、四方から押してきた', 'Heavy water pressed in from all sides');

  S = V.at('soil');
  S('rain', 'rain', 'wx', '雨がしみこみ、土がしめった', 'Rain soaked in and the soil turned damp');
  S('dry', 'dust', 'wx', '日照りがつづき、土がかわいていった', 'A dry spell baked the soil');
  S('root', 'bloom', 'food', '根のそばから、栄養たっぷりの汁がしみ出してきた', 'Roots leaked a nutrient-rich juice nearby');
  S('worm', 'dust', 'earth', 'ミミズが通り、土がかき混ぜられた', 'A worm passed through and churned the soil');
  S('leaf', 'leaves', 'food', '落ち葉がくずれて、新しいえさになった', 'A fallen leaf crumbled into fresh food');
  S('frost', 'snow', 'wx', '寒い夜、土の中の水がこおった', 'A cold night froze the water in the soil');
  S('steps', 'dust', 'big', '頭の上で、土がふるえた（だれかが歩いている）', 'The soil trembled as something walked overhead');

  S = V.at('sub');
  S('still', 'night', 'light', 'ほとんど何も変わらないまま、長い時間がすぎた', 'Long ages passed and almost nothing changed');
  S('seep', 'current', 'move', '岩のすきまを、水がゆっくりしみ出していった', 'Water seeped slowly through the cracks in the rock');
  S('quake', 'dust', 'earth', '遠くの地震で、地層がかすかにゆれた', 'A distant earthquake faintly shook the layers');
  S('gas', 'bubbles', 'food', 'メタンの泡が、下からゆっくり上がってきた', 'Bubbles of methane rose slowly from below');
  S('hot', 'heat', 'earth', '岩の奥から、地熱のぬくもりが伝わってきた', 'Warmth from deep in the earth reached through the rock');
  S('crowd', 'spark', 'crowd', '岩の表面に、仲間の細胞がうっすら膜をつくっていた', 'A thin film of fellow cells coated the rock', { k: 'bac arc' });
  S('crystal', 'spark', 'earth', '鉱物の結晶が育ち、岩のすきまがせまくなった', 'Mineral crystals grew, narrowing the pore');

  S = V.at('rumen');
  S('grass', 'bloom', 'food', 'ウシが草をたくさん食べて、えさがどっと届いた', 'The cow ate plenty of grass and the food poured in');
  S('chew', 'current', 'move', 'ウシが反すうして、胃の中がゆっくり混ざった', 'The cow chewed its cud and the stomach slowly churned');
  S('gas', 'bubbles', 'life', '発酵で出たガスの泡が、あたりを通りすぎた', 'Bubbles of fermentation gas drifted past');
  S('warm', 'heat', 'life', 'からだの中は、ちょうどよいあたたかさだった', 'It was snug and warm inside');
  S('acid', 'bubbles', 'life', '発酵が進んで、あたりが少し酸っぱくなった', 'Fermentation went on and the surroundings turned a little sour');
  S('drink', 'current', 'move', 'ウシが水を飲んで、胃の中に流れが起きた', 'The cow drank water and a current stirred the stomach');

  S = V.at('gut');
  S('meal', 'bloom', 'food', '食べ物がどっと運ばれてきた', 'A meal arrived all at once');
  S('squeeze', 'current', 'move', '腸がうごき、ぐいぐいと運ばれていった', 'The gut squeezed and swept you along');
  S('crowd', 'spark', 'crowd', '仲間の細菌でぎゅうぎゅうの、にぎやかな腸のなか', 'The gut was packed with countless bacteria');
  S('fast', 'night', 'life', '食べ物がとだえ、ひもじい時間がつづいた', 'Food stopped coming and hungry hours passed');
  S('mucus', 'fog', 'life', '腸の粘液の層に、ふわりと包まれた', 'A soft layer of gut mucus wrapped around you');
  S('bile', 'bubbles', 'life', '胆汁が流れてきて、あたりの様子が変わった', 'Bile flowed in and changed the surroundings');

  S = V.at('air');
  S('wind', 'wind', 'move', '風にのって、遠くまで飛ばされた', 'The wind lifted you far away');
  S('cloud', 'fog', 'wx', '雲の中を、ふわりと通りぬけた', 'You drifted through a cloud');
  S('sun', 'heat', 'wx', '強い日ざしが、あたりにふりそそいだ', 'Strong sunlight beat down');
  S('rain', 'rain', 'wx', '雨つぶにとらえられて、落ちはじめた', 'A raindrop caught you and you began to fall');
  S('dust', 'dust', 'earth', '砂ぼこりの粒と一緒に、空をただよった', 'You drifted through the sky with grains of dust');
  S('night', 'night', 'light', '夜になり、冷たい空気の中をただよった', 'Night fell and you drifted in the cold air');
  S('updraft', 'wind', 'move', '上昇気流に、高く押しあげられた', 'Carried high on an updraft');

  S = V.at('seafloor');
  S('mud', 'dust', 'earth', '海底の泥が、ふわっと舞い上がった', 'A puff of mud billowed up from the seabed');
  S('snow', 'snow', 'food', '上から、マリンスノーが積もっていった', 'Marine snow settled in a soft layer');
  S('crawl', 'shadow', 'big', '大きな生き物が、泥の上を通りすぎた', 'Something big crawled over the mud');
  S('current', 'current', 'move', '底の流れが、泥の表面をなでていった', 'A bottom current stroked the surface of the mud');
  S('burrow', 'dust', 'big', '泥を掘る生き物が、すぐそばを通りすぎた', 'A burrowing creature passed close by in the mud');
  S('glow', 'glow', 'light', '泥の上の生き物が、ぼんやり光った', 'A creature on the mud glowed faintly');
  S('vent', 'bubbles', 'earth', '海底の割れ目から、熱水がわきだした', 'Hot water gushed from a seabed crack');
})();

