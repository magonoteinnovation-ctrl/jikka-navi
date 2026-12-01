/* 実家じまい やること診断のロジック（ブラウザとNodeの両方で動く）
 * 出典：法務省（相続登記の申請義務化）、国土交通省（管理不全空家と住宅用地特例）、
 *       国民生活センター（遺品整理サービスのトラブル）、横浜市（遺品回収の注意）、e-Gov法令検索（墓地、埋葬等に関する法律）
 */
(function (root) {
  var SRC = {
    moj: "https://www.moj.go.jp/MINJI/minji05_00471.html",
    mlit: "https://www.mlit.go.jp/jutakukentiku/house/akiya-taisaku/articles/2024020105.html",
    kokusen: "https://www.kokusen.go.jp/news/data/n-20180719_1.html",
    yokohama: "https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/chui/ihinkaisyuu_tyuui.html",
    bochi: "https://laws.e-gov.go.jp/law/323AC0000000048"
  };
  // A8.net 等の提携が承認されたら、ここに追加する（承認前は空のまま＝何も表示しない）
  // 例：{ key: "ihin", name: "サービス名", url: "提携リンク", note: "一言の説明" }
  var PARTNERS = [];

  function plan(a) {
    var s = [];
    if (a.parent === "dead") {
      s.push({ t: "期限のある手続きの日付を確認する",
        d: "相続放棄・準確定申告・相続登記などには期限があります。亡くなったことを知った日を入れて、自分の期限を一覧にしましょう。",
        links: [["期限カレンダーで日付を出す", "deadlines.html"]] });
      s.push({ t: "家と土地の名義を確認し、相続登記の準備をする",
        d: "相続した不動産の登記（名義の変更）は申請が義務になっています。売る・残すにかかわらず、まず登記簿で今の名義を確認します。",
        links: [["法務省：相続登記の申請義務化", SRC.moj]] });
    } else {
      s.push({ t: "親本人の意向と、家の名義を確認する",
        d: "親が存命のうちは、家を売る・貸すなどの契約は名義人である親本人の手続きになります。本人の希望と、判断や手続きに不安がないかを家族で確認しましょう。不安がある場合は専門家や市区町村の窓口に相談を。" });
    }
    if (a.stuff === "large") {
      s.push({ t: "片付け・遺品整理の見積もりを複数社から取る",
        d: "見積もりの2倍を請求された、処分しないよう頼んだ物を処分された、といった相談が国民生活センターに寄せられています。2〜3社から見積もりを取り、追加料金の条件を書面で確認しましょう。",
        links: [["見積もり比較シートで並べる", "quote-compare.html"], ["国民生活センター：遺品整理サービスのトラブル", SRC.kokusen]] });
      s.push({ t: "業者の許可を確認する",
        d: "お金を払って家庭のごみを処分してもらう場合は、市区町村の一般廃棄物収集運搬業の許可（または委託）がある業者か確認します。買取をする業者は古物商の許可が必要です。",
        links: [["横浜市：遺品回収の注意", SRC.yokohama]] });
    } else {
      s.push({ t: "自分たちで仕分けし、粗大ごみは自治体の方法で出す",
        d: "残す物・売る物・捨てる物に分けます。粗大ごみの出し方と料金は市区町村のホームページで確認できます。家電4品目（エアコン・テレビ・冷蔵庫・洗濯機）は家電リサイクルの手続きが別に必要です。" });
    }
    if (a.house === "sell") {
      s.push({ t: "売却の前に、名義と荷物を整える",
        d: "名義が亡くなった方のままでは売却の契約ができません。相続登記を済ませ、荷物を片付けてから査定を受けると話が進めやすくなります。相続した空き家を売る場合の特例は期限カレンダーで確認できます。",
        links: [["期限カレンダー（空き家の特例）", "deadlines.html"]] });
    } else if (a.house === "demolish") {
      s.push({ t: "解体の前に、補助金と特例を確認する",
        d: "多くの市区町村に空き家の解体費の補助制度がありますが、条件や受付期間は自治体ごとに違います。工事の契約前に、お住まいの市区町村の窓口かホームページで確認しましょう。" });
    } else {
      s.push({ t: "空き家にする場合は、管理の方法を決める",
        d: "管理されずに傷んだ空き家は「管理不全空家」として勧告を受けることがあり、勧告を受けると固定資産税の住宅用地特例が受けられなくなります。換気・通水・郵便物の確認など、誰がどのくらいの頻度で行くかを決めておきましょう。",
        links: [["国土交通省：管理不全空家と特定空家", SRC.mlit]] });
    }
    if (a.grave === "close") {
      s.push({ t: "墓じまいは、お墓のある市区町村の手続きを確認する",
        d: "遺骨を別の場所に移す（改葬）には、今のお墓がある市区町村の改葬許可が必要です。必要な書類は自治体ごとに違うので、窓口かホームページで確認し、墓地の管理者（お寺・霊園）にも早めに相談しましょう。",
        links: [["e-Gov法令検索：墓地、埋葬等に関する法律", SRC.bochi]] });
    }
    return s;
  }

  function partners(a) {
    var want = [];
    if (a.stuff === "large") want.push("ihin", "fuyouhin");
    if (a.grave === "close") want.push("haka");
    if (a.house === "sell") want.push("fudosan");
    return PARTNERS.filter(function (p) { return want.indexOf(p.key) >= 0; });
  }

  var api = { plan: plan, partners: partners, PARTNERS: PARTNERS, SRC: SRC };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.JikkaStart = api;
})(this);
