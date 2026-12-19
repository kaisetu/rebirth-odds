/* 生まれる確率：人間の身長（cm）
   HG_AGE・HG：WHO の中央値（年齢＝年）。0〜2歳は寝かせて測る身長（子どもの成長基準 2006）、2〜5歳は立って測る身長（同）、
              5〜19歳は成長参照値 2007。M 男性、F 女性。
   HHT：19歳の平均身長 [男性, 女性]（NCD-RisC、Lancet 2020 の2019年の推計）。見出しは国・地域の英語名（humans-countries-*.js と同じ）。
   HHT_NEAR：NCD-RisC の推計がない地域は、近い国・地域の値を使う。
   直すときの決まり：行の形（かっこ・カンマ・引用符）を崩さない。数値を直したら、出典と年をプルリクエストの説明に書く
   （ゲーム内の「データについて」は Claude が直す）。国・地域の英語名は humans-countries-*.js と同じにする。 */
(window.RO_DATA = window.RO_DATA || {}).HG_AGE = [0, 1 / 12, 2 / 12, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
(window.RO_DATA = window.RO_DATA || {}).HG = {
  M: [49.9, 54.7, 58.4, 61.4, 67.6, 72.0, 75.7, 82.3, 87.1, 91.9, 96.1, 99.9, 103.3, 106.7, 110.0, 116.0, 121.7, 127.3, 132.6, 137.8, 143.1, 149.1, 156.0, 163.2, 169.0, 172.9, 175.2, 176.1, 176.5],
  F: [49.1, 53.7, 57.1, 59.8, 65.7, 70.1, 74.0, 80.7, 85.7, 90.7, 95.1, 99.0, 102.7, 106.2, 109.4, 115.1, 120.8, 126.6, 132.5, 138.6, 145.0, 151.2, 156.4, 159.8, 161.7, 162.5, 162.9, 163.1, 163.2]
};
(window.RO_DATA = window.RO_DATA || {}).HHT = {
  'India': [166.5, 155.2], 'China': [175.7, 163.5], 'Nigeria': [171.6, 158.1], 'Pakistan': [167.3, 154.8], 'DR Congo': [168.6, 156.3], 'Indonesia': [166.3, 154.4], 'Ethiopia': [168.8, 157.2],
  'United States': [176.9, 163.3], 'Bangladesh': [165.1, 152.4], 'Brazil': [175.7, 162.4], 'Tanzania': [167.0, 156.9], 'Egypt': [174.6, 160.9], 'Mexico': [170.3, 157.9],
  'Philippines': [165.2, 154.1], 'Uganda': [168.7, 158.5], 'Sudan': [172.1, 160.4], 'Kenya': [170.5, 159.4], 'Afghanistan': [168.5, 156.1], 'Angola': [168.5, 158.1], 'Yemen': [164.4, 154.8],
  'Mozambique': [164.3, 155.4], 'Viet Nam': [168.9, 158.4], 'Russia': [176.6, 164.5], 'Iraq': [173.8, 158.7], 'South Africa': [169.6, 158.6], 'Niger': [170.3, 159.8], 'Iran': [175.6, 161.2],
  'Türkiye': [176.4, 161.8], 'Madagascar': [165.2, 153.1], 'Côte d’Ivoire': [168.2, 158.7], 'Mali': [175.0, 162.0], 'Cameroon': [172.1, 160.4], 'Chad': [171.8, 162.1], 'Ghana': [170.3, 158.9],
  'Uzbekistan': [170.9, 160.3], 'Myanmar': [166.7, 154.7], 'Somalia': [171.2, 159.9], 'Algeria': [175.0, 162.3], 'Burkina Faso': [171.9, 161.3], 'Japan': [172.1, 158.5], 'Zambia': [167.6, 157.3],
  'Malawi': [165.7, 156.1], 'Germany': [180.3, 166.2], 'Colombia': [171.9, 158.0], 'United Kingdom': [178.2, 163.9], 'France': [178.6, 164.5], 'Syria': [171.6, 159.4], 'Morocco': [176.4, 161.2],
  'Saudi Arabia': [170.7, 158.8], 'Thailand': [171.6, 159.4], 'Senegal': [176.2, 163.9], 'Nepal': [164.4, 152.4], 'Peru': [166.8, 154.4], 'Argentina': [174.8, 161.2], 'Zimbabwe': [170.7, 159.8],
  'Guinea': [170.7, 158.8], 'Benin': [168.4, 158.4], 'Burundi': [167.3, 155.1], 'Malaysia': [169.2, 157.1], 'Venezuela': [173.5, 160.0], 'Rwanda': [166.0, 156.7], 'Kazakhstan': [175.5, 161.7],
  'Guatemala': [164.4, 150.9], 'Italy': [174.4, 161.8], 'Canada': [178.7, 164.7], 'Cambodia': [165.3, 154.7], 'North Korea': [174.7, 161.2], 'Spain': [176.1, 162.0], 'Sri Lanka': [168.1, 155.9],
  'Australia': [178.8, 164.7], 'Togo': [170.1, 159.1], 'Poland': [180.7, 165.8], 'Ecuador': [167.3, 155.2], 'Tajikistan': [168.4, 158.1], 'Bolivia': [168.1, 155.6], 'Sierra Leone': [166.4, 157.3],
  'Papua New Guinea': [163.1, 156.9], 'Haiti': [172.2, 160.6], 'Central African Republic': [169.0, 159.7], 'South Korea': [175.5, 163.2], 'Ukraine': [181.0, 166.6], 'Honduras': [169.6, 155.2],
  'Jordan': [174.8, 159.5], 'Republic of the Congo': [171.2, 158.8], 'Dominican Republic': [174.6, 161.2], 'Mauritania': [165.5, 160.1], 'Romania': [177.8, 164.7], 'Netherlands': [183.8, 170.4],
  'Liberia': [165.5, 156.5], 'Israel': [176.0, 162.2], 'Chile': [172.9, 159.4], 'Laos': [162.8, 153.1], 'Tunisia': [176.9, 161.7], 'Kyrgyzstan': [171.7, 160.2], 'Turkmenistan': [174.4, 162.8],
  'Palestine': [175.0, 161.3], 'Paraguay': [173.8, 159.8], 'Nicaragua': [169.9, 155.6], 'Taiwan': [173.5, 160.7], 'Azerbaijan': [174.0, 161.4], 'United Arab Emirates': [174.1, 160.5],
  'Libya': [176.4, 162.6], 'Eritrea': [170.6, 157.6], 'Belgium': [179.1, 163.4], 'El Salvador': [170.7, 156.4], 'Sweden': [180.5, 166.7], 'Lebanon': [179.0, 163.7], 'Cuba': [173.6, 160.1],
  'Oman': [171.7, 158.4], 'Portugal': [174.4, 161.2], 'Czechia': [181.2, 168.0], 'Hungary': [176.6, 162.5], 'Gambia': [168.4, 161.7], 'Switzerland': [178.7, 164.3], 'Namibia': [169.7, 160.3],
  'Austria': [178.5, 166.9], 'Panama': [170.2, 158.2], 'Gabon': [170.5, 160.0], 'Greece': [179.3, 165.8], 'Guinea-Bissau': [168.2, 158.7], 'Belarus': [178.7, 166.9], 'Botswana': [173.2, 162.1],
  'Mongolia': [170.7, 159.9], 'Denmark': [181.9, 169.5], 'Bulgaria': [174.2, 164.6], 'New Zealand': [177.7, 164.7], 'Equatorial Guinea': [168.2, 158.0], 'Serbia': [180.7, 168.3],
  'Lesotho': [167.9, 156.7], 'Norway': [180.5, 166.4], 'Ireland': [179.0, 164.5], 'Singapore': [173.5, 161.3], 'Costa Rica': [174.0, 160.4], 'Kuwait': [175.0, 160.1], 'Slovakia': [181.0, 167.1],
  'Finland': [180.6, 166.5], 'Georgia': [176.0, 163.2], 'Hong Kong': [174.8, 160.6], 'Armenia': [173.7, 159.9], 'Uruguay': [174.3, 161.6], 'Jamaica': [177.0, 164.3], 'Qatar': [173.3, 160.7],
  'Timor-Leste': [160.1, 152.7], 'Croatia': [180.8, 166.8], 'Moldova': [175.6, 163.0], 'Eswatini': [169.4, 158.9], 'Albania': [174.1, 162.2], 'Comoros': [167.7, 156.5], 'Djibouti': [170.8, 159.8],
  'Bosnia and Herzegovina': [182.5, 167.5], 'Solomon Islands': [163.1, 156.8], 'Lithuania': [180.7, 167.6], 'Bahrain': [172.8, 158.3], 'Kosovo': [179.5, 165.7], 'Puerto Rico': [179.5, 163.1],
  'Slovenia': [181.0, 167.2], 'Fiji': [174.0, 164.3], 'Guyana': [172.2, 159.6], 'North Macedonia': [176.4, 160.9], 'Trinidad and Tobago': [176.0, 163.4], 'Cyprus': [172.7, 160.6],
  'Latvia': [181.2, 168.8], 'Mauritius': [173.0, 158.9], 'Suriname': [174.5, 162.3], 'Estonia': [182.8, 168.7], 'Bhutan': [167.0, 155.2], 'Vanuatu': [168.3, 160.5], 'Belize': [170.5, 158.1],
  'Luxembourg': [178.5, 165.1], 'São Tomé and Príncipe': [170.4, 159.8], 'Montenegro': [183.3, 170.0], 'Cape Verde': [176.3, 163.1], 'Brunei': [166.3, 154.9], 'Samoa': [174.4, 163.8],
  'Maldives': [167.9, 154.3], 'Iceland': [182.1, 168.9], 'Bahamas': [174.4, 163.5], 'Malta': [174.4, 163.0], 'Kiribati': [170.1, 161.0], 'Barbados': [177.0, 165.7],
  'French Polynesia': [178.3, 166.5], 'Micronesia': [169.6, 159.7], 'Tonga': [175.1, 166.1], 'Saint Lucia': [176.4, 165.5], 'Seychelles': [175.9, 162.5], 'Grenada': [178.7, 166.0],
  'Saint Vincent and the Grenadines': [177.5, 165.3], 'Antigua and Barbuda': [178.8, 165.7], 'Greenland': [173.8, 161.4], 'Dominica': [180.2, 166.9], 'Andorra': [178.8, 165.5],
  'Bermuda': [179.7, 166.1]
};
(window.RO_DATA = window.RO_DATA || {}).HHT_NEAR = { 'South Sudan': 'Sudan', 'Mayotte': 'Comoros', 'Réunion': 'Mauritius', 'Western Sahara': 'Morocco', 'French Guiana': 'Suriname', 'Macao': 'Hong Kong',
  'New Caledonia': 'Fiji', 'Guadeloupe': 'Dominica', 'Martinique': 'Saint Lucia', 'Guam': 'Micronesia', 'Curaçao': 'Venezuela', 'Aruba': 'Venezuela',
  'United States Virgin Islands': 'Puerto Rico', 'Jersey': 'United Kingdom', 'Cayman Islands': 'Jamaica', 'Faroe Islands': 'Denmark', 'Isle of Man': 'United Kingdom', 'Guernsey': 'United Kingdom' };

/* 身長の表は読み取り専用：1要素の書き換えが世界平均や成長の補間へ波及しないよう、子配列ごと凍結する。
   RO_DATA 本体は凍結しない（後続ファイルが項目を足すため）。読み取り・キー列挙・長さは変わらない。 */
(function () {
  var D = window.RO_DATA;
  function freezeTable(o) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      if (o[k] && typeof o[k] === 'object') Object.freeze(o[k]);
    });
    Object.freeze(o);
  }
  if (D.HG_AGE) Object.freeze(D.HG_AGE);
  freezeTable(D.HG);
  freezeTable(D.HHT);
  if (D.HHT_NEAR) Object.freeze(D.HHT_NEAR);
})();
