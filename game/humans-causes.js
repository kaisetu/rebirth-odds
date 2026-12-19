/* 生まれる確率：人間の死因の名前（日本語・英語）。年齢帯・所得グループごとの割合は index.html の humanCauses にある。
   直すときの決まり：行の形（かっこ・カンマ・引用符）を崩さない。数値を直したら、出典と年をプルリクエストの説明に書く
   （ゲーム内の「データについて」は Claude が直す）。記号（左側）は index.html から使われているので変えない。 */
(window.RO_DATA = window.RO_DATA || {}).HCAUSE = {
  preterm: ['早産の合併症', 'Complications of preterm birth'], asph: ['出産時の合併症（仮死など）', 'Birth complications (asphyxia, trauma)'],
  sepsis: ['新生児の感染症', 'Newborn infection (sepsis etc.)'], cong: ['生まれつきの病気', 'Congenital condition'],
  lri: ['肺炎などの呼吸器の感染症', 'Pneumonia and other respiratory infections'], diarr: ['下痢症', 'Diarrhoeal disease'],
  malaria: ['マラリア', 'Malaria'], inj: ['事故（溺れる・やけどなど）', 'Injury (drowning, burns…)'], infx: ['その他の感染症（はしかなど）', 'Other infections (measles etc.)'],
  cancer: ['がん', 'Cancer'], road: ['交通事故', 'Road injury'], ext: ['その他の外因（暴力・事故など）', 'Other injuries (violence, accidents)'],
  hivtb: ['HIV・結核', 'HIV / tuberculosis'], mat: ['妊娠・出産の合併症', 'Pregnancy and childbirth'], cvd: ['心臓や脳の血管の病気', 'Heart disease or stroke'],
  liver: ['肝臓の病気', 'Liver disease'], ihd: ['虚血性心疾患（心筋梗塞など）', 'Ischaemic heart disease'], stroke: ['脳卒中', 'Stroke'],
  copd: ['慢性閉塞性肺疾患（COPD）', 'COPD'], diab: ['糖尿病', 'Diabetes'], tb: ['結核', 'Tuberculosis'], dementia: ['認知症', 'Dementia'],
  kidney: ['腎臓の病気', 'Kidney disease'], hhd: ['高血圧性心疾患', 'Hypertensive heart disease'], other: ['その他の原因', 'Other causes'], old: ['老衰', 'Old age']
};

/* 死因の名前は読み取り専用：1つの書き換えが表示や死因キー一覧へ波及しないよう、日英の組ごと凍結する。
   RO_DATA 本体は凍結しない（後続ファイルが項目を足すため）。読み取り・キー列挙は変わらない。 */
(function (ro) {
  var hc = ro && ro.HCAUSE;
  if (!hc || typeof hc !== 'object') return;
  Object.keys(hc).forEach(function (k) {
    if (Array.isArray(hc[k])) Object.freeze(hc[k]);
  });
  Object.freeze(hc);
})(window.RO_DATA);
