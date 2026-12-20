/* 生まれる確率：一生の出来事の表（その4：近づくものの文と、守り方の文）。書き方と全体の説明は events.js の先頭にある。
   warn：長押しで守る場面で、近づいてきたもの（表の死因の attacker の種類 → [日, 英]）。結果画面の「一生の物語」に、守りきった場面として入る。
   hold：長押しボタンの名前と、守り方の文。生き物の id → 「界.なかま」→ 「界」の順に探す。
         [ボタンの名前（日）, ボタンの名前（英）, 守り方（日。「〜やり過ごした」につながる形）, 守り方（英。「You 〜 and it passed」につながる形）]
   どちらも見せ方だけで、守ったときの確率（くじの割合・生存率）は変えていない。 */
(function () {
  var V = window.RO_EV, W = V.warn, Hd = V.hold;

  W.x = ['危険が近づいてきた', 'Danger closed in'];
  W.phage = ['ウイルスが取りつこうとした', 'A virus tried to latch on'];
  W.flag = ['鞭毛虫が近づいてきた', 'A flagellate glided closer'];
  W.cil = ['繊毛虫が近づいてきた', 'A ciliate swept closer'];
  W.cope = ['カイアシ類が泳いできた', 'A copepod swam over'];
  W.nema = ['線虫が近づいてきた', 'A nematode wriggled closer'];
  W.mite = ['ダニが近づいてきた', 'A mite crept closer'];
  W.trap = ['カビのわなが、のびてきた', 'A trapping fungus reached out'];
  W.immune = ['免疫細胞が見つけにきた', 'An immune cell came looking'];
  W.fish = ['魚が近づいてきた', 'A fish closed in'];
  W.jelly = ['クラゲの触手がゆれてきた', 'Jellyfish tentacles drifted close'];
  W.arrow = ['ヤムシがすっと近づいてきた', 'An arrow worm darted closer'];
  W.bird = ['鳥の影が近づいてきた', 'A bird’s shadow swooped closer'];
  W.hawk = ['タカが舞いおりてきた', 'A hawk swooped down'];
  W.owl = ['フクロウが音もなく近づいてきた', 'An owl drifted in silently'];
  W.penguin = ['ペンギンが泳いできた', 'A penguin came swimming'];
  W.bat = ['コウモリが飛んできた', 'A bat flew in'];
  W.cat = ['ネコが忍び寄ってきた', 'A cat crept closer'];
  W.snake = ['ヘビがはってきた', 'A snake slithered closer'];
  W.spider = ['クモが近づいてきた', 'A spider crept closer'];
  W.ant = ['アリが近づいてきた', 'An ant came marching'];
  W.beetle = ['甲虫が近づいてきた', 'A beetle closed in'];
  W.yago = ['ヤゴが水の中から迫ってきた', 'A dragonfly nymph lunged closer'];
  W.wasp = ['スズメバチが飛んできた', 'A hornet flew in'];
  W.crab = ['カニが近づいてきた', 'A crab scuttled closer'];
  W.squid = ['イカが近づいてきた', 'A squid slid closer'];
  W.big = ['大きな影が近づいてきた', 'A huge shape drew near'];
  W.hand = ['人の手がのびてきた', 'A hand reached out'];

  Hd.bac = ['膜をかためる', 'Harden up', '細胞の膜をかためて', 'hardened your cell wall'];
  Hd.arc = ['膜をかためる', 'Harden up', '細胞の膜をかためて', 'hardened your membrane'];
  Hd.pro = ['丸くなる', 'Curl up', '丸くなって', 'curled into a ball'];
  Hd.fun = ['殻にこもる', 'Shell up', '殻にこもって', 'shut yourself in'];
  Hd.pla = ['身をかためる', 'Brace', '身をかためて', 'braced yourself'];
  Hd['ani.nema'] = ['土にもぐる', 'Burrow', '土の奥にもぐって', 'burrowed deeper'];
  Hd['ani.crus'] = ['じっとひそむ', 'Lie low', 'じっとひそんで', 'lay low'];
  Hd['ani.arth'] = ['じっと動かない', 'Freeze', 'ぴたりと動かずに', 'froze still'];
  Hd['ani.fish'] = ['岩かげに隠れる', 'Hide', '岩かげにひそんで', 'hid among the rocks'];
  Hd['ani.moll'] = ['すみをはく', 'Ink', 'すみをはいて', 'squirted ink'];
  Hd['ani.amph'] = ['水にもぐる', 'Dive', '水にもぐって', 'dived under'];
  Hd['ani.bird'] = ['身をふせる', 'Crouch', '身をふせて', 'crouched low'];
  Hd['ani.mamm'] = ['巣にもぐる', 'Duck in', '巣穴にもぐって', 'ducked into the burrow'];
  Hd.bat = ['ぶら下がる', 'Hang still', 'じっとぶら下がって', 'hung perfectly still'];
  Hd.sheep = Hd.goat = Hd.cattle = Hd.pig = ['群れにまぎれる', 'Join the herd', '群れにまぎれて', 'melted into the herd'];
  Hd.ant = Hd.termite = ['巣にもどる', 'Retreat', '巣へかけこんで', 'ran back to the nest'];
  Hd.bee = ['巣にこもる', 'Stay in', '巣にこもって', 'stayed inside the hive'];
  Hd.turtle = ['海へもぐる', 'Dive', '海へもぐって', 'dived into the sea'];
  Hd.oyster = ['殻を閉じる', 'Shut your shell', '殻を固く閉じて', 'shut your shell tight'];
  Hd.coral = ['触手をしまう', 'Retract', '触手をしまって', 'retracted your tentacles'];
})();
