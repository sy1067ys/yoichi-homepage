import businessMatchingPhoto from "../assets/business-matching.jpg";
import ServicePage, { ServiceCards, ServiceQuestions, ServiceSteps } from "./ServicePage";

export const businessMatchingPath = "/business-matching/";
export type MatchingInquiry = "referral" | "partnership";

const categories = [
  ["内装・外構・設備", "店舗の改装、外構や設備工事、清掃・メンテナンスなど、現場の状況に合う依頼先をご相談いただけます。"],
  ["OEM・製造・包装", "制服・アパレル、パッケージや印刷物など、仕様・数量・納期に合わせて依頼先を検討します。"],
  ["業務改善ツール", "予約や問い合わせの管理など、業務に合うツールや導入支援先を探す際にご相談いただけます。"],
] as const;

const steps = [
  ["ご相談", "依頼したいこと、希望時期、予算の目安をお聞かせください。"],
  ["候補先を確認", "対応地域や作業範囲、納期などの条件を整理し、候補先を確認します。"],
  ["企業のご紹介", "ご紹介先と条件をご案内し、ご了承いただいた範囲で情報を共有します。"],
  ["見積もり・契約", "お見積もり・ご契約・お支払いは、ご依頼企業と紹介先の間で行います。YOICHIは必要に応じて進行を確認します。"],
] as const;

const questions = [
  ["発注の仕様や予算がまだ決まっていなくても相談できますか？", "はい。用途や希望時期など、決まっていることからお聞かせください。候補先に確認する条件を一緒に整理します。"],
  ["紹介の費用は、いつ分かりますか？", "費用がかかる場合は、ご紹介前に条件をご案内します。"],
] as const;

export default function BusinessMatchingPage({ onInquiry }: { onInquiry: (inquiry: MatchingInquiry) => void }) {
  return (
    <ServicePage
      name="ビジネスマッチング"
      title={<span className="service-wide-title">ビジネスマッチング</span>}
      audience="店舗・企業の発注や外注のご相談"
      introduction="依頼したいことや希望時期をお聞きし、条件に合う企業をご紹介します。外注先の選定から、紹介後の進行確認までお手伝いします。"
      photo={{ src: businessMatchingPhoto, alt: "打ち合わせで図面と素材サンプルを確認する様子", width: 770, height: 418 }}
      actions={
        <>
          <a className="hm-btn hm-btn-fill" href="#contact" onClick={() => onInquiry("referral")}>依頼先を相談する</a>
          <a className="hm-btn hm-btn-line" href="#contact" onClick={() => onInquiry("partnership")}>提携を相談する</a>
        </>
      }
    >
      <ServiceCards heading="ご相談いただける分野" items={categories} />
      <ServiceSteps heading="ご相談からご紹介まで" steps={steps} />
      <section className="service-section service-panel-section" aria-labelledby="partnership-title">
        <div className="hm-wrap">
          <div className="service-panel">
            <div>
              <h2 id="partnership-title" className="hm-h2">提携をご希望の企業へ</h2>
              <p>対応できる分野やエリアを伺い、条件の合うご依頼があればおつなぎします。</p>
              <a className="hm-btn hm-btn-fill" href="#contact" onClick={() => onInquiry("partnership")}>提携について問い合わせる</a>
            </div>
            <dl className="service-panel-details">
              <div><dt>事業内容</dt><dd>対応できるサービスと得意な案件</dd></div>
              <div><dt>対応地域</dt><dd>訪問や施工、納品などが可能なエリア</dd></div>
              <div><dt>取引条件</dt><dd>見積もりの流れや対応できる規模</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <ServiceQuestions items={questions} />
    </ServicePage>
  );
}
