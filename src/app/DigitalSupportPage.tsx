import digitalSupportPhoto from "../assets/digital-support.webp";
import ServicePage, { ServiceCards, ServiceQuestions, ServiceSteps } from "./ServicePage";

export const digitalSupportPath = "/digital-support/";

const services = [
  ["SNS告知画像の制作", "新メニューやイベントに合わせて、写真・文章・レイアウトを一緒に選び、SNSに使える告知画像を作ります。"],
  ["パソコン個別レッスン", "Excelの売上表やCanvaでの画像づくりを、お店の仕事で練習します。ひな形や、あとから見返せる手順を用意します。"],
  ["お店の事務改善", "予約・見積もり・問い合わせの管理から一つ選び、普段お使いのツールで管理表と作業手順を整えます。"],
] as const;

const steps = [
  ["ご相談", "店舗の所在地と、手伝ってほしい作業をお聞かせください。"],
  ["内容・日程の確認", "対応する作業と実施方法を決め、日程や費用を事前にご案内します。"],
  ["対面で作業", "画面を見ながら作業し、仕上がりと次の手順を確認します。"],
  ["データのお渡し", "ご依頼に応じて、画像や管理表などをお渡しします。"],
] as const;

const questions = [
  ["何を頼めばいいか決まっていなくても相談できますか？", "はい。毎回時間がかかる作業や、作りたいものをお聞かせください。最初に取り組む内容を一緒に決めます。"],
  ["普段使っているパソコンで教えてもらえますか？", "普段お使いのパソコンやソフトを活用できるよう、機器や作業内容を事前に確認します。"],
  ["画像の投稿方法も教えてもらえますか？", "はい。Instagramに画像を掲載する手順を一緒に確認します。投稿はお店の方に操作していただきます。"],
] as const;

export default function DigitalSupportPage() {
  return (
    <ServicePage
      name="デジタルサポート事業"
      title={<>店舗向け<br />デジタルサポート</>}
      audience="宇都宮市周辺の店舗へ・対面サポート"
      introduction="Instagramの告知画像づくりや、パソコン操作、予約の管理まで。飲食店・美容室など、小規模店舗の実際の作業を、画面を見ながら一緒に進めます。"
      photo={{ src: digitalSupportPhoto, width: 1280, height: 960, alt: "店舗の方と担当者がノートパソコンの画面を一緒に確認するイメージ" }}
      actions={
        <>
          <a className="hm-btn hm-btn-fill" href="#contact">サポートについて相談する</a>
          <a className="hm-btn hm-btn-line" href="#initial-menu">対応範囲と費用について</a>
        </>
      }
    >
      <ServiceCards heading="お手伝いできること" items={services} />
      <section className="service-section service-panel-section" id="initial-menu" aria-labelledby="digital-consultation">
        <div className="hm-wrap">
          <div className="service-panel">
            <div>
              <h2 id="digital-consultation" className="hm-h2">対応範囲と費用は個別にご相談</h2>
              <p>お店の状況やご希望を伺い、必要な作業の範囲や実施方法、費用をご案内します。</p>
              <a className="hm-btn hm-btn-fill" href="#contact">相談内容を伝える</a>
            </div>
            <dl className="service-panel-details">
              <div><dt>店舗の所在地</dt><dd>店舗名と市町村をお聞かせください。</dd></div>
              <div><dt>お困りごと</dt><dd>改善したい作業や作りたいものをお伝えください。</dd></div>
              <div><dt>希望時期</dt><dd>納品や訪問の希望時期があればお知らせください。</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <ServiceSteps heading="ご利用の流れ" steps={steps} />
      <ServiceQuestions items={questions} />
    </ServicePage>
  );
}
