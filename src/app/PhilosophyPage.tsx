import representativePhoto from "../assets/representative.jpg";
import "./philosophy-page.css";

export const philosophyPath = "/philosophy/";

const pageLinks = [
  ["framework", "企業理念体系"],
  ["values", "10の価値観"],
  ["promises", "従業員への約束"],
  ["representative-message", "代表メッセージ"],
  ["principles", "経営三原則"],
] as const;

const framework = [
  {
    en: "MISSION",
    label: "私たちの使命",
    title: "想いをカタチに。",
    description: "人々の想いや夢を、発想と創造の力で価値あるものへと変えていく。",
  },
  {
    en: "VISION",
    label: "目指す未来",
    title: "人と企業の可能性を広げ、豊かな未来を創造する。",
    description: "お客様から信頼され、仲間から誇りに思われ、社会から必要とされる企業へ。",
  },
  {
    en: "PEOPLE",
    label: "人財理念",
    title: "仲間の可能性を信じ、仲間とともに成長する。",
    description: "一人ひとりが自分の仕事に誇りを持ち、夢や目標を実現できる企業をつくる。",
  },
  {
    en: "MANAGEMENT",
    label: "経営方針",
    title: "夢は大きく、経営は堅実に。",
    description: "健全な財務基盤を築き、持続的な成長と利益の還元を実現する。",
  },
] as const;

const values = [
  ["発想", "常識にとらわれず、新しい可能性を見つける。"],
  ["創造", "他社にはない独自の価値を生み出す。"],
  ["笑顔", "お客様、仲間、社会に喜びを届ける。"],
  ["挑戦", "現状に満足せず、失敗を恐れずに前進する。"],
  ["誠実", "嘘やごまかしのない、正直な経営を行う。"],
  ["信頼", "一つひとつの約束を守り、長く続く関係を築く。"],
  ["感謝", "支えてくれる人への感謝を忘れない。"],
  ["尊重", "一人ひとりの個性、意見、可能性を大切にする。"],
  ["責任", "自らの判断と行動に責任を持つ。"],
  ["共栄", "会社だけでなく、関わるすべての人の豊かさを目指す。"],
] as const;

const promises = [
  ["生活を守る", "安定した給与・適切な労働環境"],
  ["努力に応える", "公平な評価・昇給・成果報酬"],
  ["成長を支える", "教育・資格取得・キャリア支援"],
  ["挑戦を応援する", "新規事業への参加・提案制度"],
  ["意見を尊重する", "役職に関係なく発言できる環境"],
  ["家族も大切にする", "休暇・仕事と私生活の両立"],
  ["成功を分かち合う", "利益還元・福利厚生の充実"],
  ["誠実に向き合う", "経営状況や方針の適切な共有"],
] as const;

const principles = [
  ["一、人を大切にする。", "企業の成長は、人の成長から始まる。"],
  ["二、信頼を裏切らない。", "利益のために、誠実さを失わない。"],
  ["三、挑戦を諦めない。", "変化を恐れず、新しい可能性を切り拓く。"],
] as const;

function PhilosophyTable({ labels, entries }: {
  labels: readonly [string, string];
  entries: readonly (readonly [string, string])[];
}) {
  return (
    <table className="philosophy-table">
      <thead>
        <tr>
          {labels.map(label => <th scope="col" key={label}>{label}</th>)}
        </tr>
      </thead>
      <tbody>
        {entries.map(([label, description]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function PhilosophyPage() {
  return (
    <div className="philosophy-page">
      <section className="philosophy-hero" aria-labelledby="philosophy-title">
        <div className="hm-wrap">
          <nav className="philosophy-breadcrumb" aria-label="現在の位置">
            <a href="/">ホーム</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">企業理念</span>
          </nav>
          <div className="philosophy-hero-grid">
            <div>
              <h1 id="philosophy-title">YOICHIの企業理念</h1>
              <p className="philosophy-label">PHILOSOPHY <span>経営理念</span></p>
              <p className="philosophy-motto">
                <span>発想で豊かに、</span>
                <span>創造でユニークに、</span>
                <span>ひらめきで笑顔に。</span>
              </p>
            </div>
            <nav className="philosophy-index" aria-label="企業理念ページ内の目次">
              <p>このページの内容</p>
              <ul role="list">
                {pageLinks.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <section id="framework" className="philosophy-section hm-wrap" aria-labelledby="framework-title">
        <h2 className="hm-h2 philosophy-heading" id="framework-title">企業理念体系</h2>
        <div className="philosophy-framework">
          {framework.map(item => (
            <article key={item.en} className="philosophy-framework-card">
              <h3><span>{item.en}</span> {item.label}</h3>
              <p className="philosophy-framework-title">{item.title}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <a className="philosophy-framework-values" href="#values"><span>VALUES</span> 行動指針・10の価値観</a>
      </section>

      <section id="values" className="philosophy-section philosophy-band" aria-labelledby="values-title">
        <div className="hm-wrap">
          <p className="philosophy-label">VALUES <span>行動指針</span></p>
          <h2 className="hm-h2 philosophy-heading" id="values-title">YOICHIが大切にする10の価値観</h2>
          <PhilosophyTable labels={["価値観", "大切にすること"]} entries={values} />
        </div>
      </section>

      <section id="promises" className="philosophy-section hm-wrap" aria-labelledby="promises-title">
        <h2 className="hm-h2 philosophy-heading" id="promises-title">従業員に対する会社の約束</h2>
        <p className="philosophy-section-intro">会社の成長に合わせて、次の取り組みを段階的に制度化し、実行していきます。</p>
        <PhilosophyTable labels={["会社の約束", "具体的な取り組み"]} entries={promises} />
      </section>

      <section id="representative-message" className="philosophy-section philosophy-band" aria-labelledby="representative-title">
        <div className="hm-wrap">
          <h2 className="hm-h2 philosophy-heading" id="representative-title">代表メッセージ</h2>
          <div className="philosophy-message-grid">
            <article>
              <h3>仲間とともに、豊かな未来へ。</h3>
              <div className="philosophy-message">
                <p>私たちYOICHIは、単に利益を追求するだけの企業ではありません。</p>
                <p>発想で豊かに、創造でユニークに、ひらめきで笑顔に。</p>
                <p>この経営理念のもと、お客様の想いをカタチにし、社会に新たな価値を生み出すとともに、私たちとともに歩む仲間の人生も豊かにしていきたいと考えています。</p>
                <p>学歴や経歴だけで人を判断するのではなく、一人ひとりの可能性、努力、挑戦する姿勢を大切にします。</p>
                <p>会社の成長を代表一人の成功で終わらせることなく、仲間と喜びを分かち合い、全員が誇りを持てる企業を目指します。</p>
                <p>「この会社で働けて良かった」<br />「この人についてきて良かった」</p>
                <p>そう思ってもらえる会社をつくることが、私の代表としての責任です。</p>
                <p>どれだけ企業が成長しても、創業時の想いと、支えてくれた仲間への感謝を忘れません。</p>
                <p>夢を語るだけではなく、行動し、責任を果たし、結果で信頼に応えていきます。</p>
                <p><strong>想いをカタチに。</strong></p>
                <p><strong>YOICHIは、人とともに成長し、人とともに未来を創造する企業であり続けます。</strong></p>
              </div>
            </article>
            <figure className="philosophy-portrait">
              <img src={representativePhoto} width="800" height="800" alt="YOICHI 代表 横山 真一郎" loading="lazy" />
              <figcaption><span>YOICHI</span> 代表　横山 真一郎</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="principles" className="philosophy-section philosophy-principles" aria-labelledby="principles-title">
        <div className="hm-wrap">
          <h2 className="hm-h2 philosophy-heading" id="principles-title">YOICHI 経営三原則</h2>
          <p className="philosophy-section-intro">会社が成長しても守り続ける、経営の原則です。</p>
          <ol role="list">
            {principles.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
