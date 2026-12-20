/* 生まれる確率：一生の出来事の表（その2：外洋・極地・水槽・巣・空・池・街・ハチの巣・浜・鳥の巣）。書き方は events.js の先頭にある。 */
(function () {
  var V = window.RO_EV, S;

  S = V.at('ocean');
  S('school', 'school', 'crowd', '魚の群れが、すぐそばをすれちがった', 'A school of fish swept past close by', { k: 'ani' });
  S('storm', 'storm', 'wx', '嵐で、海が大きくあれた', 'A storm roughened the sea');
  S('current', 'current', 'move', '潮の流れに、ぐんぐん運ばれた', 'The tide swept you along');
  S('bloom', 'bloom', 'food', 'プランクトンが大発生して、えさが増えた', 'A plankton bloom made food plentiful');
  S('whale', 'shadow', 'big', '大きなクジラの影が、頭の上を通った', 'The shadow of a great whale passed overhead');
  S('glow', 'glow', 'light', '夜の海で、光る生き物がきらめいた', 'Glowing creatures sparkled in the night sea');
  S('sun', 'rays', 'light', '日がのぼり、光が海の中まで差しこんだ', 'Sunlight reached deep into the water');
  S('upwell', 'bubbles', 'food', '冷たい水がわき上がり、栄養も運ばれてきた', 'Cold water welled up and brought nutrients');

  S = V.at('polar');
  S('ice', 'snow', 'wx', '氷がきしみ、音が海の中まで伝わってきた', 'The ice creaked and the sound carried through the water');
  S('algae', 'bloom', 'food', '氷の裏の藻が、ふえてきた', 'Algae thickened on the underside of the ice');
  S('penguin', 'shadow', 'big', 'ペンギンが、すぐそばを泳ぎすぎた', 'A penguin shot past through the water');
  S('night', 'night', 'light', '長い夜がつづき、光がほとんど届かなくなった', 'The long night came and almost no light reached down');
  S('swarm', 'school', 'crowd', '何億もの仲間の群れに、ぐるりと囲まれた', 'You were surrounded by a swarm of billions', { k: 'ani' });
  S('melt', 'bubbles', 'wx', '氷のはしが、少しずつとけていった', 'The edge of the ice slowly melted away');
  S('seal', 'shadow', 'big', 'アザラシの影が、氷の下を横切った', 'A seal’s shadow crossed beneath the ice');

  S = V.at('tank');
  S('feed', 'bloom', 'food', 'えさの粒が、ぱらぱらと降ってきた', 'Pellets of feed rained down');
  S('bubbles', 'bubbles', 'life', '空気の泡が、たえまなく上がっていた', 'Streams of air bubbles kept rising');
  S('crowd', 'school', 'crowd', 'まわりは、仲間でぎゅうぎゅうだった', 'You were packed in among your own kind');
  S('light', 'rays', 'light', '電灯がともり、水面がきらめいた', 'The lights came on and the surface glittered');
  S('net', 'shadow', 'big', '人の影が、水面の上をゆっくりよぎった', 'A person’s shadow slid slowly over the water');
  S('clean', 'current', 'life', '水が取り替えられて、すっきりした', 'The water was changed and felt fresh again');
  S('glass', 'spark', 'big', 'ガラスの向こうで、人の顔がのぞきこんだ', 'A face peered in from beyond the glass');

  S = V.at('colony');
  S('march', 'herd', 'crowd', '仲間たちが、行列をつくって進んでいった', 'Nestmates marched past in a long line');
  S('rain', 'rain', 'wx', '雨が地面をたたき、巣の中まで湿ってきた', 'Rain pounded the ground and dampness seeped into the nest');
  S('food', 'bloom', 'food', 'えさを見つけた仲間が、巣へ運びこんでいた', 'Nestmates carried a find of food back to the nest');
  S('dig', 'dust', 'earth', '仲間が、新しいトンネルを掘りはじめた', 'Nestmates began digging a new tunnel');
  S('heat', 'heat', 'wx', '暑い日ざしで、地面があたたまった', 'The sun warmed the ground above the nest');
  S('flight', 'spark', 'life', '羽のある仲間が、巣から飛び立つ日がきた', 'The day came for the winged ones to fly from the nest');
  S('carry', 'dust', 'move', '巣のおくへ、たまごが運ばれていった', 'Eggs were carried deeper into the nest');

  S = V.at('sky');
  S('wind', 'wind', 'wx', '強い風にあおられた', 'A gust pushed you sideways');
  S('flock', 'flock', 'crowd', '仲間の群れと、いっしょに飛んだ', 'You flew along with a flock of your own kind');
  S('cloud', 'fog', 'wx', '雲の中を、つっきった', 'You flew through a cloud');
  S('rain', 'rain', 'wx', '雨雲の下を、ぬけていった', 'You passed beneath a rain cloud');
  S('sunset', 'rays', 'light', '夕焼けで、空が赤くそまった', 'The sky glowed red at sunset');
  S('thermal', 'current', 'move', '上昇気流にのって、すうっと高く舞い上がった', 'You rode a thermal high up');
  S('river', 'rays', 'earth', 'ずっと下に、川がほそくつづいていた', 'Far below, a thin river stretched across the land');

  S = V.at('pond');
  S('rain', 'ripple', 'wx', '雨つぶが、水面にいくつも輪をえがいた', 'Raindrops drew rings across the surface');
  S('sun', 'rays', 'light', '日ざしで、水がぬるくなった', 'The sun warmed the water');
  S('chorus', 'ripple', 'crowd', 'まわりじゅうで、カエルの合唱がはじまった', 'A chorus of frogs struck up all around', { k: 'ani' });
  S('leaf', 'leaves', 'life', '枯れ葉が、水面にふわりと落ちた', 'A dead leaf settled on the water');
  S('dry', 'dust', 'wx', '日照りで、池の水がへってきた', 'A drought shrank the pond');
  S('night', 'night', 'light', '夜になり、水辺が静まりかえった', 'Night fell and the waterside went still');
  S('bubble', 'bubbles', 'earth', '水の底のどろから、あわがぽこぽこうかんだ', 'Small bubbles rose from the muddy bottom');

  S = V.at('town');
  S('rain', 'rain', 'wx', 'ざあざあと、街に雨がふった', 'Rain hammered the town');
  S('lights', 'spark', 'light', '日がくれて、街じゅうの明かりがともった', 'Dusk came and the town lit up');
  S('crowd', 'herd', 'crowd', '人通りが、にぎやかに行きかっていた', 'People bustled back and forth');
  S('wind', 'wind', 'wx', 'ビルのあいだを、強い風がふきぬけた', 'A strong wind funneled between the buildings');
  S('snow', 'snow', 'wx', '雪が、屋根をうっすらとおおった', 'Snow dusted the rooftops');
  S('heat', 'heat', 'wx', '夏の日ざしで、アスファルトが熱くなった', 'Summer sun heated the asphalt');
  S('dawn', 'rays', 'light', '夜明けとともに、街が目を覚ましはじめた', 'At dawn the town began to wake');

  S = V.at('hive');
  S('honey', 'bloom', 'food', '花のみつが、巣に運びこまれてきた', 'Nectar came pouring into the hive');
  S('fan', 'wind', 'life', '仲間が羽ばたいて、巣に風を送っていた', 'Nestmates fanned their wings to cool the hive');
  S('dance', 'spark', 'crowd', '仲間が、花のありかを教えるダンスをおどっていた', 'A nestmate danced to show where the flowers were');
  S('heat', 'heat', 'wx', '暑い日で、巣の中がむっと熱くなった', 'A hot day made the hive stuffy');
  S('winter', 'snow', 'wx', '冬になり、みんなで身をよせあってあたためあった', 'Winter came and the bees huddled together for warmth');
  S('rain', 'rain', 'wx', '雨の日は、みんな巣の中で待っていた', 'On a rainy day everyone waited inside the hive');
  S('guard', 'spark', 'crowd', '入口では、見張りの仲間が目を光らせていた', 'Guard bees kept watch at the entrance');

  S = V.at('beach');
  S('wave', 'current', 'move', '波がうち寄せて、砂をさらっていった', 'A wave rolled in and swept the sand away');
  S('moon', 'night', 'light', '月の光が、砂浜を白く照らした', 'Moonlight turned the beach white');
  S('tracks', 'spark', 'crowd', '浜には、ほかのウミガメたちの足あとが続いていた', 'Tracks of other sea turtles ran across the sand');
  S('storm', 'storm', 'wx', '嵐の波が、浜のずっと上まで届いた', 'Storm waves reached far up the beach');
  S('sun', 'heat', 'wx', '砂が、焼けるように熱くなった', 'The sand grew scorching hot');
  S('crab', 'spark', 'big', 'カニが、砂の上を横歩きで通りすぎた', 'A crab sidled across the sand');
  S('dawn', 'rays', 'light', '夜明けの光が、波打ち際を金色にそめた', 'Dawn light gilded the water’s edge');

  S = V.at('nest');
  S('chicks', 'spark', 'crowd', 'きょうだいが、いっせいに口を開けて親を待った', 'Siblings opened their beaks wide for their parents', { e: 0 });
  S('rain', 'rain', 'wx', '雨がふって、巣がしめってきた', 'Rain fell and the nest grew damp');
  S('parent', 'bloom', 'food', '親鳥が、えさをくわえて戻ってきた', 'A parent returned with food in its beak');
  S('wind', 'wind', 'wx', '強い風で、巣がゆれた', 'A gust rocked the nest');
  S('dawn', 'rays', 'light', '夜明けの光が、巣にさしこんだ', 'Dawn light reached the nest');
  S('warm', 'heat', 'life', '親のおなかの下は、あたたかかった', 'It was warm beneath your parent');
  S('shadow', 'shadow', 'big', '大きな影がよぎり、巣のあたりがしずまった', 'A large shadow swept past, and everything around the nest fell silent');
})();
