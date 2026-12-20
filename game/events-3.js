/* 生まれる確率：一生の出来事の表（その3：森・野原・田んぼ・納屋・家畜小屋・巣穴・洞くつ・夜・人間）。書き方は events.js の先頭にある。
   人間の出来事は ag（年齢の範囲）つき。どの国の人にもありそうな、ささやかな場面だけにしている（国や暮らしを決めつけない）。 */
(function () {
  var V = window.RO_EV, S;

  S = V.at('forest');
  S('rain', 'rain', 'wx', 'しとしとと、雨がふりだした', 'A steady rain began to fall');
  S('gale', 'storm', 'wx', '強い風がふき、木々が大きくゆれた', 'A strong wind shook the trees');
  S('leaves', 'leaves', 'life', '木の葉が、ひらひらと舞い落ちた', 'Leaves came fluttering down');
  S('sun', 'rays', 'light', '木もれ日が、さしこんできた', 'Sunbeams slanted through the canopy');
  S('night', 'night', 'light', '日がくれて、森が暗くなった', 'Dusk fell and the forest grew dark');
  S('mist', 'fog', 'wx', '朝もやが、森をつつんだ', 'Morning mist wrapped the forest');
  S('snow', 'snow', 'wx', '雪が、ちらちらと降ってきた', 'Snow began to flutter down');

  S = V.at('field');
  S('rain', 'rain', 'wx', '雨がふって、野原がしっとりぬれた', 'Rain fell and the field turned damp');
  S('dry', 'heat', 'wx', 'かんかん照りで、地面がかわいていった', 'The sun blazed and the ground dried out');
  S('wind', 'wind', 'wx', '強い風が、草をなぎ倒すようにふいた', 'A strong wind swept across the grass');
  S('sun', 'rays', 'light', '朝日が、野原いっぱいにあふれた', 'Morning sun spilled over the field');
  S('insects', 'spark', 'life', '花のあいだを、虫たちが飛びかっていた', 'Insects buzzed between the flowers');
  S('frost', 'snow', 'wx', '霜がおりて、あたりが白くなった', 'Frost turned everything white');
  S('thunder', 'storm', 'wx', '遠くで雷が鳴り、空が暗くなった', 'Thunder rumbled and the sky darkened');
  S('hawk', 'shadow', 'big', '大きな鳥の影が、野原をすべっていった', 'The shadow of a large bird slid across the field');

  S = V.at('paddy');
  S('rain', 'rain', 'wx', '梅雨の雨が、田んぼをぬらした', 'The rains of the wet season soaked the paddy');
  S('frogs', 'ripple', 'life', 'カエルの声が、田んぼじゅうにひろがった', 'Frogs began to call across the paddy');
  S('wind', 'wind', 'wx', '風がふくたび、稲穂がゆれた', 'The ears of rice rippled in the wind');
  S('typhoon', 'storm', 'wx', '台風が近づき、風と雨がつよまった', 'A typhoon drew near and the wind and rain grew strong');
  S('sun', 'rays', 'light', '夏の日ざしが、田んぼをてらした', 'Summer sun shone over the paddy');
  S('dragonfly', 'spark', 'life', 'トンボが、水面すれすれを飛んでいった', 'A dragonfly skimmed over the water');
  S('dusk', 'night', 'light', '夕やけが、田んぼの水面にうつった', 'The sunset glowed on the paddy water');

  S = V.at('barn');
  S('dark', 'night', 'light', '暗い納屋の中で、静かな時間がすぎた', 'Quiet hours passed in the dark barn');
  S('mice', 'shadow', 'big', '屋根裏で、ネズミの足音がした', 'Mice pattered in the rafters');
  S('cold', 'snow', 'wx', '冬の冷えこみが、納屋にまでしのびこんだ', 'Winter cold crept into the barn');
  S('door', 'rays', 'light', '戸が開いて、光がさっと差しこんだ', 'The door opened and light flooded in');
  S('hay', 'bloom', 'food', '干し草の、甘いにおいがした', 'The sweet smell of hay hung in the air');
  S('rain', 'rain', 'wx', '屋根をたたく雨音が、納屋にひびいた', 'Rain pattered on the barn roof');
  S('dust', 'dust', 'earth', '土ぼこりが、そっとただよった', 'Fine dust drifted softly');

  S = V.at('farm');
  S('feed', 'bloom', 'food', 'えさの時間になり、みんなが集まってきた', 'It was feeding time and everyone crowded in');
  S('crowd', 'herd', 'crowd', 'まわりは、仲間でいっぱいだった', 'You were surrounded by your own kind');
  S('lights', 'rays', 'light', '朝になり、小屋に明かりがついた', 'Morning came and the lights came on in the shed');
  S('rain', 'rain', 'wx', '屋根をたたく雨の音が、ずっと聞こえていた', 'Rain drummed on the roof');
  S('hot', 'heat', 'wx', '暑い日がつづき、みんなぐったりした', 'A hot spell left everyone listless');
  S('visit', 'shadow', 'big', '人の影が、小屋の中をゆっくり通りすぎた', 'A person’s shadow moved slowly down the shed');

  S = V.at('burrow');
  S('pack', 'dust', 'life', '巣穴の壁を、前足でかためた', 'You packed the walls of the burrow with your paws', { e: 0 });
  S('rain', 'rain', 'wx', '外は雨。巣穴の中も、しめってきた', 'It rained outside and the burrow grew damp');
  S('seeds', 'bloom', 'food', 'たくわえた木の実で、おなかを満たした', 'You filled up on the nuts you had stored');
  S('winter', 'snow', 'wx', '寒さをさけて、巣穴で丸くなった', 'You curled up in the burrow against the cold');
  S('steps', 'shadow', 'big', '頭の上を、大きなものが通る足音がひびいた', 'Heavy footsteps thudded overhead');
  S('dawn', 'rays', 'light', '巣穴の入口から、朝の光がさした', 'Morning light reached the burrow entrance');
  S('breath', 'spark', 'life', '仲間の寝息が、そばで聞こえた', 'You heard your companions breathing beside you');

  S = V.at('cave');
  S('colony', 'night', 'crowd', '洞くつの天井に、仲間がびっしりぶらさがっていた', 'Bats hung packed together from the cave roof');
  S('drip', 'ripple', 'earth', 'しずくが、ぽつんと落ちる音がひびいた', 'A single drip echoed through the cave');
  S('dusk', 'night', 'light', '夕やみがせまり、飛び立つ時間になった', 'Dusk fell and it was time to fly out');
  S('calls', 'spark', 'life', 'あたりに、超音波の声がとびかっていた', 'Ultrasonic calls filled the air');
  S('insects', 'bloom', 'food', '夜空に、虫の群れが飛びかっていた', 'A swarm of insects filled the night air');
  S('wind', 'wind', 'wx', '洞くつの入口から、冷たい風が吹きこんだ', 'A cold wind blew in from the cave mouth');
  S('return', 'night', 'crowd', '夜明け前に、仲間が次々と帰ってきた', 'Before dawn the others came streaming back');

  S = V.at('night');
  S('stars', 'night', 'light', '満天の星が、またたいていた', 'Stars twinkled across the whole sky');
  S('moon', 'rays', 'light', '月がのぼり、あたりがほんのり明るくなった', 'The moon rose and softly lit the world');
  S('cold', 'fog', 'wx', '夜の冷えこみで、霧がたちこめた', 'The night cooled and mist drifted in');
  S('insects', 'spark', 'crowd', '虫の声が、あたりに満ちていた', 'The sound of insects filled the night');
  S('owl', 'shadow', 'big', 'フクロウの声が、遠くで聞こえた', 'An owl called in the distance');
  S('dawn', 'rays', 'light', '空が白みはじめ、夜が明けていった', 'The sky paled and night gave way to dawn');
  S('flock', 'shadow', 'move', '鳥のむれが、夜空をわたった', 'A flock crossed the night sky');

  S = V.at('human');
  S('smile', 'spark', 'life', 'はじめて、にっこりと笑った', 'You smiled for the first time', { ag: [0, 1] });
  S('roll', 'current', 'life', '寝返りが、うてるようになった', 'You learned to roll over', { ag: [0, 1] });
  S('lullaby', 'night', 'light', '子守歌を聞きながら、眠りについた', 'You fell asleep to a lullaby', { ag: [0, 2] });
  S('walk', 'spark', 'life', 'はじめの一歩を、ふみ出した', 'You took your first steps', { ag: [1, 5] });
  S('words', 'spark', 'life', 'はじめてのことばが、口からこぼれた', 'Your first words tumbled out', { ag: [1, 5] });
  S('puddle', 'ripple', 'wx', '雨あがりの水たまりで、はしゃいだ', 'You splashed in a puddle after the rain', { ag: [1, 15] });
  S('friends', 'spark', 'crowd', '友だちと、日がくれるまで遊んだ', 'You played with friends until dusk', { ag: [5, 20] });
  S('learn', 'rays', 'life', '新しいことを、ひとつ覚えた', 'You learned something new', { ag: [5, 30] });
  S('festival', 'spark', 'crowd', 'にぎやかなお祭りの音が、聞こえてきた', 'The sounds of a lively festival drifted over', { ag: [5, 80] });
  S('future', 'night', 'life', '将来のことを、夜ふけまで考えた', 'You lay awake late thinking about the future', { ag: [15, 30] });
  S('journey', 'current', 'move', 'はじめて、遠くの町へ旅をした', 'You traveled to a faraway town for the first time', { ag: [15, 30] });
  S('busy', 'rays', 'life', 'いそがしい毎日が、あっという間にすぎた', 'Busy days slipped by in a blink', { ag: [30, 65] });
  S('storm', 'storm', 'wx', '大きな嵐が、町を通りすぎた', 'A big storm swept through town', { ag: [5, 100] });
  S('memory', 'spark', 'life', '昔の思い出が、ふとよみがえった', 'An old memory came back to you', { ag: [50, 120] });
  S('season', 'leaves', 'wx', '季節がめぐり、また秋がきた', 'The seasons turned and autumn came again', { ag: [30, 120] });
  S('young', 'spark', 'crowd', '若い人たちの笑い声が、まわりにひびいた', 'The laughter of younger people rang around you', { ag: [65, 120] });
  S('sunset', 'rays', 'light', 'ゆっくりと、夕日をながめた', 'You watched the sunset slowly', { ag: [50, 120] });
  S('century', 'spark', 'life', '100年ぶんの季節を、思い返した', 'You looked back on a hundred years of seasons', { ag: [100, 120] });
  S('rain', 'rain', 'wx', 'しとしとと、雨がふった', 'Soft rain fell', { ag: [5, 120] });
  S('snow', 'snow', 'wx', '雪が、しんしんとふりつもった', 'Snow piled up quietly', { ag: [1, 120] });
})();
