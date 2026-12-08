import digitalSupportPhoto from "../assets/digital-support.webp";
import "./digital-support.css";

export const digitalSupportPath = "/digital-support/";

const services = [
  {
    title: "販促お助け",
    description: "新メニューやイベントに合わせて、写真・文章・レイアウトを一緒に選び、SNSに使える告知画像を作ります。",
  },
  {
    title: "パソコン個別レッスン",
    description: "Excelの売上表やCanvaでの画像づくりを、お店の仕事で練習します。ひな形や、あとから見返せる手順を用意します。",
  },
  {
    title: "お店の事務改善",
    description: "予約・見積もり・問い合わせの管理から一つ選び、普段お使いのツールで管理表と作業手順を整えます。",
  },
];

const steps = [
  ["ご相談", "店舗の所在地と、手伝ってほしい作業をお聞かせください。"],
  ["内容・日程の確認", "訪問先、作業範囲、料金、納品日を事前に確認します。"],
  ["対面で作業", "画面を見ながら作業し、仕上がりと次の手順を確認します。"],
  ["データのお渡し", "ご依頼に応じて、画像や管理表などをお渡しします。"],
];

const questions = [
  ["何を頼めばいいか決まっていなくても相談できますか？", "はい。毎回時間がかかる作業や、作りたいものをお聞かせください。最初に取り組む内容を一緒に決めます。"],
  ["普段使っているパソコンで教えてもらえますか？", "普段お使いのパソコンやソフトを活用できるよう、機器や作業内容を事前に確認します。"],
  ["画像の投稿方法も教えてもらえますか？", "はい。Instagramに画像を掲載する手順を一緒に確認します。投稿はお店の方に操作していただきます。"],
];

export default function DigitalSupportPage() {
  return (
    <div className="digital-support">
      <section className="ds-hero" aria-labelledby="ds-title">
        <div className="hm-wrap">
          <nav className="ds-breadcrumb" aria-label="現在の位置">
            <a href="/">ホーム</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">デジタルサポート事業</span>
          </nav>
          <div className="ds-hero-grid">
            <div>
              <p className="ds-kicker">宇都宮市周辺の店舗へ・対面サポート</p>
              <h1 id="ds-title">店舗向け<br />デジタルサポート</h1>
              <p className="ds-lead">Instagramの告知画像づくりや、パソコン操作、予約の管理まで。飲食店・美容室など、小規模店舗の実際の作業を、画面を見ながら一緒に進めます。</p>
              <div className="ds-actions">
                <a className="hm-btn hm-btn-fill" href="#contact">サポートについて相談する</a>
                <a className="hm-btn hm-btn-line" href="#initial-menu">初回メニューを見る</a>
              </div>
            </div>
            <figure className="ds-photo">
              <img src={digitalSupportPhoto} width="1280" height="960" alt="店舗の方と担当者がノートパソコンの画面を一緒に確認するイメージ" fetchPriority="high" />
            </figure>
          </div>
        </div>
      </section>

      <section className="ds-section hm-wrap" aria-labelledby="ds-services-title">
        <h2 id="ds-services-title" className="hm-h2 ds-heading">お手伝いできること</h2>
        <ul className="ds-services" role="list">
          {services.map(({ title, description }, index) => (
            <li key={title} className="ds-service">
              <h3>{title}</h3>
              <p>{description}</p>
              {index === 0
                ? <a className="ds-status" href="#initial-menu">初回メニューの詳細</a>
                : <span className="ds-status">個別相談</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="ds-section ds-menu" id="initial-menu" aria-labelledby="ds-menu-title">
        <div className="hm-wrap">
          <h2 id="ds-menu-title" className="hm-h2 ds-heading">初回メニューと料金</h2>
          <article className="ds-menu-panel" aria-labelledby="ds-menu-name">
            <div>
              <h3 id="ds-menu-name">対面60分 ＋ SNS告知画像1枚</h3>
              <p>誰に何を伝えるかを決め、画面を見ながら告知画像を作成。店名・日時・価格などを一緒に確認します。</p>
              <p className="ds-price"><strong>8,000円</strong><span>試験価格</span></p>
              <a className="hm-btn hm-btn-fill" href="#contact">このメニューを相談する</a>
            </div>
            <dl className="ds-menu-details">
              <div><dt>納品</dt><dd>Instagram投稿用の画像データ1枚</dd></div>
              <div><dt>修正</dt><dd>1回まで</dd></div>
              <div><dt>ご準備</dt><dd>使用できる写真・ロゴ・掲載したい文章</dd></div>
              <div><dt>訪問費用</dt><dd>費用がかかる場合は事前にお伝えします。</dd></div>
            </dl>
          </article>
        </div>
      </section>

      <section className="ds-section hm-wrap" aria-labelledby="ds-flow-title">
        <h2 id="ds-flow-title" className="hm-h2 ds-heading">ご利用の流れ</h2>
        <ol className="ds-steps" role="list">
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span className="ds-step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ds-section ds-faq hm-wrap" aria-labelledby="ds-faq-title">
        <h2 id="ds-faq-title" className="hm-h2 ds-heading">よくある質問</h2>
        <div className="ds-questions">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
