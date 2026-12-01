/* 実家じまいの期限計算（目安）。ブラウザとNodeの両方で使う */
(function (root) {
  function addMonths(d, m) {
    // 民法の期間計算：月で定めた期間は、起算日に応当する日の前日に満了。
    // 初日不算入（翌日起算）の場合、満了日は「起算日（知った日）と同じ日付」になる。応当日がない月は月末。
    var y = d.getFullYear(), mo = d.getMonth() + m, day = d.getDate();
    var last = new Date(y, mo + 1, 0).getDate();
    return new Date(y, mo, Math.min(day, last));
  }
  function addYears(d, n) { return addMonths(d, n * 12); }
  function fmt(d) {
    var w = ['日', '月', '火', '水', '木', '金', '土'][d.getDay()];
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + w + '）';
  }
  function compute(knownDate, opts) {
    opts = opts || {};
    var items = [
      { key: 'houki', title: '相続放棄・限定承認の申述（家庭裁判所）', due: addMonths(knownDate, 3),
        rule: '相続の開始があったことを知った時から3か月以内（熟慮期間）。延長の申立てができます。',
        src: 'https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_25/index.html', srcName: '裁判所' },
      { key: 'junkaku', title: '準確定申告（亡くなった方の所得税）', due: addMonths(knownDate, 4),
        rule: '相続の開始があったことを知った日の翌日から4か月以内。確定申告が必要だった方の場合。期限が土日祝日なら翌平日。',
        src: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2022.htm', srcName: '国税庁' }
    ];
    if (opts.realEstate) {
      items.push({ key: 'touki', title: '相続登記の申請（法務局）', due: addYears(knownDate, 3),
        rule: '不動産を相続で取得したことを知った日から3年以内。正当な理由なく怠ると10万円以下の過料の可能性。遺産分割がまとまらない場合は相続人申告登記で義務を果たせます。',
        src: 'https://www.moj.go.jp/MINJI/minji05_00565.html', srcName: '法務省' });
    }
    if (opts.vacantHome && opts.deathDate) {
      var dd = opts.deathDate, y3 = new Date(dd.getFullYear() + 3, 11, 31);
      var cap = new Date(2027, 11, 31);
      var due = y3 < cap ? y3 : cap;
      items.push({ key: 'akiya', title: '空き家の譲渡所得3,000万円特別控除（売却する場合）', due: due,
        rule: '相続日から3年を経過する日の属する年の12月31日まで、かつ制度の期限（2027年12月31日までの譲渡）。耐震・取壊し等の要件あり。相続人3人以上は2,000万円。',
        src: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3306.htm', srcName: '国税庁' });
    }
    items.sort(function (a, b) { return a.due - b.due; });
    return items;
  }
  var api = { addMonths: addMonths, compute: compute, fmt: fmt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.JikkaDeadlines = api;
})(this);
