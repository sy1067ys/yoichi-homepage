import { useState, useEffect, useRef } from "react";
import yoichiLogo from "../assets/yoichi-logo.png";
import meishiImg from "../assets/brand-kasane-card.jpg";
import sakuraBoxImg from "../assets/package-sakura-concept.jpg";
import cosmeticsPackageImg from "../assets/package-cosmetics-concept.jpg";
import meishiSampleImg from "../assets/brand-mori-card.jpg";
import samplesHeroImg from "../assets/samples-hero.png";
import bannerCafe from "../assets/ad-concept-cafe.jpg";
import bannerRestaurant from "../assets/ad-concept-restaurant.jpg";
import bannerSalon from "../assets/ad-concept-salon.jpg";
import bannerEc from "../assets/ad-concept-cosmetics.jpg";
import logo01 from "../assets/logo-concept-komore.jpg";
import logo02 from "../assets/logo-concept-lumea.jpg";
import logo03 from "../assets/logo-concept-axis.jpg";
import logo04 from "../assets/logo-concept-mori.jpg";
import brandIdentity from "../assets/brand-identity-concept.jpg";
import uiux01 from "../assets/uiux-01.png";
import uiux02 from "../assets/uiux-02.png";
import uiux03 from "../assets/uiux-03.png";
import uiux04 from "../assets/uiux-04.png";
import uiux05 from "../assets/uiux-05.png";
import sample01 from "../assets/sample-01.png";
import sample02 from "../assets/sample-02.png";
import sample03 from "../assets/sample-03.png";
import sample04 from "../assets/sample-04.png";
import sample05 from "../assets/sample-05.png";
import sample06 from "../assets/sample-06.png";
import sample07 from "../assets/sample-07.png";
import sample08 from "../assets/sample-08.png";
import sample09 from "../assets/sample-09.png";
import sample10 from "../assets/sample-10.png";
import web01 from "../assets/web-01.png";
import web02 from "../assets/web-02.png";
import web03 from "../assets/web-03.png";
import web04 from "../assets/web-04.png";
import web05 from "../assets/web-05.png";
import app01 from "../assets/app-01.png";
import app02 from "../assets/app-02.png";
import app03 from "../assets/app-03.png";
import app04 from "../assets/app-04.png";
import app05 from "../assets/app-05.png";
import tmpl01 from "../assets/tmpl-01.png";
import tmpl02 from "../assets/tmpl-02.png";
import tmpl03 from "../assets/tmpl-03.png";
import tmpl04 from "../assets/tmpl-04.png";
import tmpl05 from "../assets/tmpl-05.png";
import keychainPhoto from "../assets/keychain-photo.jpg";
import goodsCollage from "../assets/goods-modern-concept.jpg";
import layout01 from "../assets/layout-01.png";
import layout02 from "../assets/layout-02.png";
import layout03 from "../assets/layout-03.png";
import layout04 from "../assets/layout-04.png";
import layout05 from "../assets/layout-05.png";
import diagram01 from "../assets/diagram-01.png";
import diagram02 from "../assets/diagram-02.png";
import diagram03 from "../assets/diagram-03.png";
import diagram04 from "../assets/diagram-04.png";
import diagram05 from "../assets/diagram-05.png";
import focusLogo from "../assets/focus-logo.png";
import focusSymbol from "../assets/focus-symbol.png";
import representativePhoto from "../assets/representative.jpg";
import heroProducts from "../assets/hero-products.jpg";
import serviceBrand from "../assets/brand-collection-concept.jpg";
import serviceWeb from "../assets/service-web.jpg";
import servicePackage from "../assets/package-collection-concept.jpg";
import serviceDocument from "../assets/service-document.jpg";
import sampleCard from "../assets/brand-kasane-card.jpg";
import sampleWeb from "../assets/sample-web.jpg";
import samplePackage from "../assets/package-sakura-concept.jpg";
import focusProducts from "../assets/focus-products.jpg";
import businessMatchingImg from "../assets/business-matching.jpg";
import digitalSupportPhoto from "../assets/digital-support.webp";
import DigitalSupportPage, { digitalSupportPath } from "./DigitalSupportPage";
import BusinessMatchingPage, { businessMatchingPath, type MatchingInquiry } from "./BusinessMatchingPage";
import ServiceNavigation from "./ServiceNavigation";
import PhilosophyPage, { philosophyPath } from "./PhilosophyPage";
import "./sample-gallery.css";

const IconArrowRight = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>);
const IconArrowLeft = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>);
const IconMail = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>);
const IconPhone = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>);
const IconMapPin = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>);
const IconInstagram = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);
const IconTwitter = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>);
const IconTikTok = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>);
const IconLine = ({ color = "currentColor", size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 5.81 2 10.5c0 3.77 3.05 6.93 7.16 7.94-.1.56-.64 3.37-.67 3.56 0 0-.01.11.05.15.07.05.14.02.14.02.19-.03 2.19-1.44 3.1-2.12.73.1 1.48.15 2.22.15 5.52 0 10-3.81 10-8.5S17.52 2 12 2z"/></svg>);
const IconMenu = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>);
const IconX = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>);
const IconExternalLink = ({ size = 13 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>);

const C = { bg:"#f5f2ed", white:"#ffffff", dark:"#3a3230", primary:"#8b4f47", accent:"#c4504a", deep:"#6d3d37", border:"#d4c5b0", textMuted:"#6b7280" };


function YagasuriBg({ className = "" }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <defs>
        <pattern id="yagasuri" x="0" y="0" width="40" height="80" patternUnits="userSpaceOnUse">
          <rect width="40" height="80" fill="transparent"/>
          <path d="M 20 0 L 10 20 L 20 20 L 30 20 Z" fill="currentColor" opacity="0.15"/>
          <path d="M 20 20 L 10 40 L 20 40 L 30 40 Z" fill="currentColor" opacity="0.08"/>
          <path d="M 20 40 L 10 60 L 20 60 L 30 60 Z" fill="currentColor" opacity="0.15"/>
          <path d="M 20 60 L 10 80 L 20 80 L 30 80 Z" fill="currentColor" opacity="0.08"/>
          <path d="M 0 0 L 10 20 L 0 20 Z" fill="currentColor" opacity="0.1"/>
          <path d="M 0 20 L 10 40 L 0 40 Z" fill="currentColor" opacity="0.05"/>
          <path d="M 0 40 L 10 60 L 0 60 Z" fill="currentColor" opacity="0.1"/>
          <path d="M 0 60 L 10 80 L 0 80 Z" fill="currentColor" opacity="0.05"/>
          <path d="M 40 0 L 30 20 L 40 20 Z" fill="currentColor" opacity="0.1"/>
          <path d="M 40 20 L 30 40 L 40 40 Z" fill="currentColor" opacity="0.05"/>
          <path d="M 40 40 L 30 60 L 40 60 Z" fill="currentColor" opacity="0.1"/>
          <path d="M 40 60 L 30 80 L 40 80 Z" fill="currentColor" opacity="0.05"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#yagasuri)"/>
    </svg>
  );
}

function YoichiMark({ size = 48, dark = false }) {
  return <img src={yoichiLogo} alt="YOICHI" width={size} height={size} style={{ objectFit:"contain", display:"block" }} />;
}

function SectionHeading({ en, ja }) {
  return (
    <div style={{ textAlign:"center", marginBottom:"4rem", position:"relative" }}>
      <div style={{ position:"absolute", left:"50%", transform:"translateX(-50%)", top:-16, width:128, height:128, color:C.accent, opacity:0.1, pointerEvents:"none" }}><YagasuriBg /></div>
      <p style={{ fontSize:"0.75rem", color:C.textMuted, marginBottom:"0.5rem", letterSpacing:"0.25em", position:"relative" }}>{en}</p>
      <h2 style={{ fontSize:"clamp(2rem,5vw,3rem)", marginBottom:"1rem", fontFamily:"serif", position:"relative", fontWeight:400 }}>{ja}</h2>
      <div style={{ width:64, height:4, background:C.accent, margin:"0 auto", position:"relative" }} />
    </div>
  );
}

function ContactCard({ icon: Icon, title, children }) {
  return (
    <div style={{ display:"flex", gap:"1rem", background:C.white, padding:"1.5rem", border:`1px solid ${C.border}`, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, right:0, width:96, height:96, color:C.primary, opacity:0.05, pointerEvents:"none" }}><YagasuriBg /></div>
      <div style={{ width:48, height:48, background:C.primary, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Icon color="#fff" size={20} /></div>
      <div><h3 style={{ fontSize:"1.1rem", marginBottom:"0.5rem", letterSpacing:"0.1em" }}>{title}</h3>{children}</div>
    </div>
  );
}

// ── FOCUSブランド紹介ページ ──
function FocusPage({ onBack }) {
  const font = "'Helvetica Neue',Arial,'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
  const ink = "#111";
  const sub = "#777";
  const line = "#e5e5e5";
  const points = [
    { no:"01", title:"ミニマル", desc:"白と黒、余白、細い線。引き算で、着る人そのものが際立つ服を目指します。" },
    { no:"02", title:"集点", desc:"数ある選択肢の中から、本当に大切な一点に意識を向ける。FOCUSはそのきっかけになる服です。" },
    { no:"03", title:"日常に", desc:"特別な日だけでなく、毎日の中で自然に着られること。静かに寄り添うデザインです。" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:"#fff", fontFamily:font, color:ink }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:"rgba(255,255,255,0.94)", backdropFilter:"blur(8px)", borderBottom:`1px solid ${line}` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:ink, fontSize:"0.85rem", letterSpacing:"0.12em", fontFamily:font }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:line }} />
          <img src={focusLogo} alt="FOCUS" style={{ height:28, width:"auto", display:"block" }} />
          <span style={{ color:sub, fontSize:"0.8rem", letterSpacing:"0.15em" }}>/ OUR BRAND</span>
        </nav>
      </header>

      <div style={{ paddingTop:"5rem" }}>
        {/* ヒーロー */}
        <div style={{ padding:"6rem 1.5rem 5rem", textAlign:"center" }}>
          <p style={{ fontSize:"0.7rem", color:sub, letterSpacing:"0.4em", marginBottom:"3rem" }}>APPAREL BRAND</p>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:"2rem" }}>
            <img src={focusLogo} alt="FOCUS" style={{ width:"min(520px,88%)", height:"auto", display:"block" }} />
          </div>
          <div style={{ width:1, height:48, background:ink, margin:"0 auto 2rem" }} />
          <p style={{ fontSize:"clamp(1rem,2.4vw,1.3rem)", fontWeight:300, letterSpacing:"0.2em", lineHeight:2 }}>Focus point on life…</p>
        </div>

        {/* コンセプト */}
        <div style={{ borderTop:`1px solid ${line}`, padding:"5rem 1.5rem" }}>
          <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
            <p style={{ fontSize:"0.7rem", color:sub, letterSpacing:"0.4em", marginBottom:"1.5rem" }}>CONCEPT</p>
            <h2 style={{ fontSize:"clamp(1.3rem,3vw,1.8rem)", fontWeight:300, letterSpacing:"0.15em", marginBottom:"2.5rem" }}>Focus point on life…</h2>
            <p style={{ color:"#444", lineHeight:2.4, fontSize:"0.95rem", fontWeight:300 }}>
              FOCUSは、アパレルブランドです。<br />
              余計なものを削ぎ落とし、大切なものに意識を向ける。<br />
              そんな毎日を、服からはじめるブランドです。
            </p>
          </div>
        </div>

        {/* ロゴ */}
        <div style={{ borderTop:`1px solid ${line}`, background:"#fafafa", padding:"5rem 1.5rem" }}>
          <div style={{ maxWidth:900, margin:"0 auto" }}>
            <p style={{ textAlign:"center", fontSize:"0.7rem", color:sub, letterSpacing:"0.4em", marginBottom:"3rem" }}>LOGO</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))", gap:"1.5rem" }}>
              <div style={{ background:"#fff", border:`1px solid ${line}`, padding:"3rem 1.5rem", display:"flex", flexDirection:"column", alignItems:"center", gap:"1.5rem" }}>
                <img src={focusLogo} alt="FOCUS ロゴタイプ" style={{ width:"min(320px,90%)", height:"auto", display:"block" }} />
                <p style={{ fontSize:"0.75rem", color:sub, letterSpacing:"0.15em" }}>ロゴタイプ</p>
              </div>
              <div style={{ background:"#fff", border:`1px solid ${line}`, padding:"3rem 1.5rem", display:"flex", flexDirection:"column", alignItems:"center", gap:"1.5rem" }}>
                <img src={focusSymbol} alt="FOCUS シンボルマーク" style={{ width:140, height:"auto", display:"block" }} />
                <p style={{ fontSize:"0.75rem", color:sub, letterSpacing:"0.15em" }}>シンボルマーク</p>
              </div>
            </div>
            <p style={{ textAlign:"center", color:sub, fontSize:"0.85rem", lineHeight:2, marginTop:"2.5rem", fontWeight:300 }}>
              「O」に重なる照準の十字線。<br />視線が一点に定まる瞬間を、ロゴにしています。
            </p>
          </div>
        </div>

        {/* 3つのポイント */}
        <div style={{ borderTop:`1px solid ${line}`, padding:"5rem 1.5rem" }}>
          <div style={{ maxWidth:900, margin:"0 auto" }}>
            <p style={{ textAlign:"center", fontSize:"0.7rem", color:sub, letterSpacing:"0.4em", marginBottom:"3rem" }}>PHILOSOPHY</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"2.5rem" }}>
              {points.map(p => (
                <div key={p.no} style={{ borderTop:`1px solid ${ink}`, paddingTop:"1.5rem" }}>
                  <p style={{ fontSize:"0.75rem", color:sub, letterSpacing:"0.2em", marginBottom:"1rem" }}>{p.no}</p>
                  <h3 style={{ fontSize:"1.1rem", fontWeight:400, letterSpacing:"0.2em", marginBottom:"1rem" }}>{p.title}</h3>
                  <p style={{ fontSize:"0.88rem", color:"#555", lineHeight:2, fontWeight:300 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 商品 */}
        <div style={{ borderTop:`1px solid ${line}`, background:"#fafafa", padding:"5rem 1.5rem" }}>
          <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
            <p style={{ fontSize:"0.7rem", color:sub, letterSpacing:"0.4em", marginBottom:"1.5rem" }}>COLLECTION</p>
            <p style={{ fontSize:"1.2rem", fontWeight:200, letterSpacing:"0.4em", marginBottom:"1.5rem" }}>COMING SOON</p>
            <p style={{ color:sub, fontSize:"0.88rem", lineHeight:2, fontWeight:300 }}>商品情報は準備中です。公開までしばらくお待ちください。</p>
          </div>
        </div>

        {/* CTA */}
        <div style={{ background:ink, padding:"4rem 1.5rem", textAlign:"center" }}>
          <p style={{ color:"#fff", fontSize:"1.05rem", fontWeight:300, letterSpacing:"0.2em", marginBottom:"0.6rem" }}>FOCUSについてのお問い合わせ</p>
          <p style={{ color:"#aaa", fontSize:"0.82rem", marginBottom:"2rem" }}>ブランドに関するご相談はお気軽にどうぞ</p>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:"#fff", color:ink, border:"none", cursor:"pointer", fontSize:"0.9rem", letterSpacing:"0.2em", fontFamily:font }}>お問い合わせはこちら →</button>
        </div>

        <footer style={{ background:"#000", padding:"2rem 1.5rem", textAlign:"center" }}>
          <p style={{ fontSize:"0.75rem", color:"#777", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
        </footer>
      </div>
    </div>
  );
}

// ── 雑貨デザインサンプルページ ──
function GoodsSamplesPage({ onBack }) {
  const goodsItems = [
    { icon:"🔑", title:"アクリルキーホルダー", desc:"丸型・四角型の2パターン。桜モチーフやブランドロゴを入れたオリジナルデザイン。透明アクリルで軽量&高発色。ノベルティや記念品に人気です。", tag:"キーホルダー" },
    { icon:"👜", title:"トートバッグ", desc:"ナチュラルなキャンバス地に和柄やロゴをあしらったデザイン案。イベント配布やショップバッグ向けにご提案します。", tag:"トートバッグ" },
    { icon:"☕", title:"マグカップ", desc:"青海波や麻の葉など、和柄と色の組み合わせをご提案。オリジナルメッセージやロゴをあしらったデザインもご相談いただけます。", tag:"マグカップ" },
    { icon:"🏷️", title:"丸型ステッカー", desc:"桜や麻の葉をモチーフにした、上品な和モダンデザイン案。ノートPC・スマホ・手帳など用途に合わせてご提案します。", tag:"ステッカー" },
    { icon:"📱", title:"スマホケース", desc:"和柄や幾何学模様を取り入れたデザイン案。機種やケース素材に応じてご相談いただけます。", tag:"スマホケース" },
  ];

  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ GOODS DESIGN</span>
        </nav>
      </header>

      <div style={{ paddingTop:"5rem" }}>
        <div style={{ background:C.dark, padding:"4rem 1.5rem", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", inset:0, color:C.primary, opacity:0.06 }}><YagasuriBg /></div>
          <div style={{ maxWidth:1100, margin:"0 auto", position:"relative", zIndex:1 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))", gap:"3rem", alignItems:"center" }}>
              <div>
                <p style={{ fontSize:"0.75rem", color:C.accent, letterSpacing:"0.3em", marginBottom:"1rem" }}>GOODS DESIGN</p>
                <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", fontFamily:"serif", fontWeight:400, color:C.bg, lineHeight:1.7, marginBottom:"1.5rem" }}>想いを込めた<br />オリジナル雑貨</h2>
                <div style={{ width:48, height:3, background:C.accent, marginBottom:"1.5rem" }} />
                <p style={{ color:"rgba(255,255,255,0.8)", lineHeight:2.2, fontSize:"0.95rem", marginBottom:"1rem" }}>YOICHIでは、キーホルダーやトートバッグなどのオリジナル雑貨のデザインを制作しています。</p>
                <p style={{ color:"rgba(255,255,255,0.8)", lineHeight:2.2, fontSize:"0.95rem", marginBottom:"1rem" }}>写真はYOICHIが実際に制作したアクリルキーホルダーです。矢絣（やがすり）模様をあしらったYOICHIロゴデザインと、ゴールドの高級感あるデザインの2種類をご用意しました。</p>
                <p style={{ color:"rgba(255,255,255,0.6)", lineHeight:2, fontSize:"0.88rem" }}>ノベルティ・販促品・記念品・オリジナルグッズなど、用途に合わせたデザインをご提案いたします。</p>
              </div>
              <div style={{ position:"relative" }}>
                <div style={{ position:"absolute", top:-8, left:-8, right:8, bottom:8, border:"2px solid rgba(196,80,74,0.4)" }} />
                <img src={keychainPhoto} alt="YOICHIオリジナルアクリルキーホルダー" style={{ width:"100%", display:"block", position:"relative" }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ background:C.white, padding:"4rem 1.5rem" }}>
          <div style={{ maxWidth:900, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"3rem" }}>
              <p style={{ fontSize:"0.75rem", color:C.textMuted, letterSpacing:"0.3em", marginBottom:"0.5rem" }}>ACTUAL PRODUCT</p>
              <h3 style={{ fontSize:"clamp(1.4rem,3vw,2rem)", fontFamily:"serif", fontWeight:400, color:C.dark, marginBottom:"1rem" }}>制作実績：アクリルキーホルダー</h3>
              <div style={{ width:48, height:3, background:C.accent, margin:"0 auto" }} />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,250px),1fr))", gap:"1.5rem", marginBottom:"3rem" }}>
              {[
                { title:"矢絣×YOICHIロゴ（丸型）", desc:"日本の伝統文様「矢絣」を背景に、YOICHIのブランドロゴを配置。和モダンな雰囲気を演出しています。" },
                { title:"ゴールド×YOICHIロゴ（角型）", desc:"黒地にゴールドの矢絣模様とYOICHIロゴを組み合わせた高級感あるデザイン。特別なノベルティに最適です。" },
                { title:"アクリル素材の特徴", desc:"透明度の高いアクリル素材を使用。軽くて丈夫なため、カバンやポーチ、鍵につけて日常使いできます。" },
              ].map((item, i) => (
                <div key={i} style={{ background:C.bg, border:`1px solid ${C.border}`, padding:"1.5rem", position:"relative" }}>
                  <div style={{ width:28, height:3, background:C.accent, marginBottom:"1rem" }} />
                  <h4 style={{ fontSize:"1rem", fontFamily:"serif", fontWeight:400, color:C.dark, marginBottom:"0.6rem" }}>{item.title}</h4>
                  <p style={{ fontSize:"0.85rem", color:"#777", lineHeight:1.8 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background:C.bg, padding:"4rem 1.5rem" }}>
          <div style={{ maxWidth:1100, margin:"0 auto" }}>
            <SectionHeading en="DESIGN SAMPLES" ja="雑貨デザインサンプル" />
            <p style={{ textAlign:"center", color:"#555", marginBottom:"3rem", lineHeight:1.9 }}>キーホルダー以外にも、さまざまな雑貨のデザインに対応しています。<br />下記は和モダンのデザイン提案イメージです（AIによる試作イメージ・現物ではありません）。</p>

            <div className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", marginBottom:"3rem" }}>
              <img src={goodsCollage} alt="和柄のトートバッグ・マグカップ・キーホルダー・ステッカー・スマホケースのデザインイメージ" style={{ width:"100%", display:"block" }} />
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,280px),1fr))", gap:"1.5rem" }}>
              {goodsItems.map((item, i) => (
                <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, padding:"1.5rem", transition:"all 0.3s", position:"relative", overflow:"hidden" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=C.accent; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 32px rgba(0,0,0,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
                >
                  <div style={{ position:"absolute", top:0, right:0, width:80, height:80, color:C.primary, opacity:0.05, pointerEvents:"none" }}><YagasuriBg /></div>
                  <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", marginBottom:"0.8rem" }}>
                    <span style={{ fontSize:"1.5rem" }}>{item.icon}</span>
                    <span style={{ background:C.accent, color:"#fff", fontSize:"0.65rem", padding:"0.15rem 0.5rem", letterSpacing:"0.08em" }}>{item.tag}</span>
                  </div>
                  <h3 style={{ fontSize:"1.05rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem", color:C.dark }}>{item.title}</h3>
                  <p style={{ fontSize:"0.85rem", color:"#777", lineHeight:1.8 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background:C.white, padding:"4rem 1.5rem" }}>
          <div style={{ maxWidth:900, margin:"0 auto", textAlign:"center" }}>
            <p style={{ fontSize:"0.75rem", color:C.textMuted, letterSpacing:"0.3em", marginBottom:"0.5rem" }}>AVAILABLE ITEMS</p>
            <h3 style={{ fontSize:"clamp(1.4rem,3vw,2rem)", fontFamily:"serif", fontWeight:400, color:C.dark, marginBottom:"1rem" }}>対応可能な雑貨アイテム</h3>
            <div style={{ width:48, height:3, background:C.accent, margin:"0 auto", marginBottom:"2rem" }} />
            <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:"0.75rem", marginBottom:"2rem" }}>
              {["アクリルキーホルダー","トートバッグ","マグカップ","ステッカー","スマホケース","缶バッジ","ポストカード","クリアファイル","Tシャツ","タオル","エコバッグ","ノート・手帳"].map(item => (
                <span key={item} style={{ padding:"0.5rem 1.2rem", border:`1px solid ${C.border}`, fontSize:"0.85rem", letterSpacing:"0.08em", background:C.bg }}>{item}</span>
              ))}
            </div>
            <p style={{ color:"#777", fontSize:"0.88rem", lineHeight:1.8 }}>上記以外のアイテムもご相談ください。素材やサイズ、ロット数に合わせて最適なデザインをご提案いたします。</p>
          </div>
        </div>

        <div style={{ background:C.primary, padding:"3rem 1.5rem", textAlign:"center", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", inset:0, color:"#fff", opacity:0.06 }}><YagasuriBg /></div>
          <div style={{ position:"relative" }}>
            <p style={{ color:"#fff", fontSize:"1.2rem", fontFamily:"serif", marginBottom:"0.5rem" }}>オリジナル雑貨、作りませんか？</p>
            <p style={{ color:"rgba(255,255,255,0.7)", fontSize:"0.88rem", marginBottom:"1.5rem" }}>ノベルティ・販促品・記念品など、お気軽にご相談ください</p>
            <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:"#fff", color:C.primary, border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", fontWeight:700 }}>雑貨デザインのご相談はこちら →</button>
          </div>
        </div>

        <footer style={{ background:C.dark, padding:"2rem 1.5rem", textAlign:"center" }}>
          <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
        </footer>
      </div>
    </div>
  );
}

// ── テンプレートサンプルページ ──
function TemplateSamplesPage({ onBack }) {
  const samples = [
    { img: tmpl01, title:"請求書テンプレート", desc:"ネイビーのヘッダーで品格ある請求書。品目・数量・金額を見やすく整理したレイアウト。", tag:"ビジネス書類" },
    { img: tmpl02, title:"履歴書テンプレート", desc:"グリーンのアクセントカラーで爽やかな印象。学歴・職歴・資格を整理しやすい構成。", tag:"就職・転職" },
    { img: tmpl03, title:"プレゼン表紙テンプレート", desc:"ダークな背景にブルーのアクセント。事業計画書・提案資料の表紙に最適。", tag:"プレゼン資料" },
    { img: tmpl04, title:"ショップカードテンプレート", desc:"表面にお店情報、裏面にスタンプカード。カフェ・飲食店に人気のデザイン。", tag:"ショップカード" },
    { img: tmpl05, title:"SNS投稿テンプレート", desc:"Instagram・X(Twitter)の投稿用テンプレート。セール告知や新商品紹介に活用。", tag:"SNS運用" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ TEMPLATE SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1000, margin:"0 auto" }}>
        <SectionHeading en="TEMPLATE DESIGN SAMPLES" ja="テンプレートデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>請求書・履歴書・プレゼン資料・ショップカードなど、<br />すぐに使えるテンプレートデザインのサンプルです。</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"3rem" }}>
          {samples.map((s, i) => (
            <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
            >
              <div style={{ padding:"1rem", background:"#f8f8f8" }}>
                <img src={s.img} alt={s.title} style={{ width:"100%", display:"block", maxHeight:600, objectFit:"contain" }} />
              </div>
              <div style={{ padding:"1.5rem 2rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.7rem", padding:"0.2rem 0.6rem", letterSpacing:"0.1em" }}>{s.tag}</span>
                  <span style={{ fontSize:"0.75rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize:"0.9rem", color:"#777", lineHeight:1.8 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>テンプレート制作のご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── アプリサンプルページ ──
function AppSamplesPage({ onBack }) {
  const samples = [
    { img: app01, title:"フードデリバリーアプリ", desc:"お店検索・カテゴリ分類・配達時間表示。直感的に注文できるUI設計。", tag:"フードデリバリー" },
    { img: app02, title:"家計簿アプリ", desc:"収支グラフ・カテゴリ別支出・予算管理。お金の流れを一目で把握。", tag:"ファイナンス" },
    { img: app03, title:"SNSアプリ", desc:"ストーリーズ・フィード投稿・リアクション。つながりを楽しむソーシャルアプリ。", tag:"SNS" },
    { img: app04, title:"タスク管理アプリ", desc:"チェックリスト・優先度管理・進捗表示。仕事の効率を最大化するUI。", tag:"ビジネス" },
    { img: app05, title:"天気アプリ", desc:"現在の天気・週間予報・気象情報。美しいグラデーションで見やすく表示。", tag:"ユーティリティ" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ APP SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1100, margin:"0 auto" }}>
        <SectionHeading en="APP DESIGN SAMPLES" ja="アプリデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>モバイルアプリのUIデザインサンプルです。<br />iOS・Android両対応のデザインを制作いたします。</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,280px),1fr))", gap:"2rem" }}>
          {samples.map((s, i) => (
            <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=C.accent; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 32px rgba(0,0,0,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
            >
              <div style={{ padding:"1rem", background:"#f8f8f8" }}>
                <img src={s.img} alt={s.title} style={{ width:"100%", display:"block", maxHeight:500, objectFit:"contain" }} />
              </div>
              <div style={{ padding:"1.2rem 1.5rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.4rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.65rem", padding:"0.15rem 0.5rem", letterSpacing:"0.08em" }}>{s.tag}</span>
                  <span style={{ fontSize:"0.7rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.3rem" }}>{s.title}</h3>
                <p style={{ fontSize:"0.82rem", color:"#888", lineHeight:1.6 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>アプリ制作のご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── Webサイトサンプルページ ──
function WebSamplesPage({ onBack }) {
  const samples = [
    { img: web01, title:"コーポレートサイト", desc:"信頼感と先進性を両立した企業サイト。事業内容を分かりやすくカード形式で紹介するデザイン。", tag:"企業サイト" },
    { img: web02, title:"旅行予約サイト", desc:"旅行先の魅力を写真とアイコンで伝える予約サイト。検索UIで快適なユーザー体験を実現。", tag:"予約サイト" },
    { img: web03, title:"クリニックサイト", desc:"安心感と清潔感を大切にした医療機関サイト。診療科目と予約導線を分かりやすく配置。", tag:"医療" },
    { img: web04, title:"ファッションECサイト", desc:"モノトーンで洗練されたファッションECサイト。商品の魅力を最大限引き出すレイアウト。", tag:"ECサイト" },
    { img: web05, title:"教育プラットフォーム", desc:"学びやすさを重視したオンライン学習サイト。講座カテゴリを直感的に探せるデザイン。", tag:"教育" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ WEB SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1000, margin:"0 auto" }}>
        <SectionHeading en="WEB DESIGN SAMPLES" ja="Webサイトデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>企業サイト・ECサイト・予約サイトなど、<br />幅広いジャンルのWebデザインサンプルです。</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"3rem" }}>
          {samples.map((s, i) => (
            <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
            >
              <img src={s.img} alt={s.title} style={{ width:"100%", display:"block" }} />
              <div style={{ padding:"1.5rem 2rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.7rem", padding:"0.2rem 0.6rem", letterSpacing:"0.1em" }}>{s.tag}</span>
                  <span style={{ fontSize:"0.75rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize:"0.9rem", color:"#777", lineHeight:1.8 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>Webサイト制作のご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── UI/UXサンプルページ ──
function UiuxSamplesPage({ onBack }) {
  const samples = [
    { img: uiux01, title: "ECサイト管理画面", desc: "売上分析ダッシュボード。直感的なグラフとKPIカードで、ビジネスの状況を一目で把握できるデザイン。", tag: "Web管理画面" },
    { img: uiux02, title: "レストラン予約アプリ", desc: "和食レストランの予約画面。日付・時間・人数を簡単に選択できるモバイルUIデザイン。", tag: "モバイルアプリ" },
    { img: uiux03, title: "旅館サイト LP", desc: "老舗旅館のランディングページ。和の雰囲気を大切にしながら、予約への動線を分かりやすく設計。", tag: "ランディングページ" },
    { img: uiux04, title: "フィットネスアプリ", desc: "トレーニング管理アプリ。ダークモードで視認性を確保し、達成率をプログレスバーで可視化。", tag: "モバイルアプリ" },
    { img: uiux05, title: "美容院予約サイト", desc: "スタイリスト一覧から直接予約できるUI。洗練されたデザインでサロンのブランドイメージを表現。", tag: "予約サイト" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ UI/UX SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1000, margin:"0 auto" }}>
        <SectionHeading en="UI/UX DESIGN SAMPLES" ja="UI/UXデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>使いやすさと美しさを両立したUI/UXデザインのサンプルです。<br />Webサイト・アプリ・管理画面など幅広く対応いたします。</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"3rem" }}>
          {samples.map((s, i) => (
            <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
            >
              <img src={s.img} alt={s.title} style={{ width:"100%", display:"block" }} />
              <div style={{ padding:"1.5rem 2rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.7rem", padding:"0.2rem 0.6rem", letterSpacing:"0.1em" }}>{s.tag}</span>
                  <span style={{ fontSize:"0.75rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize:"0.9rem", color:"#777", lineHeight:1.8 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>UI/UXデザインのご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── ロゴサンプルページ ──
function LogoSamplesPage({ onBack }) {
  const logos = [
    { img: logo01, title: "ナチュラル・和モダン", desc: "日本茶・自然食品向けのリーフモチーフ。", tag: "ナチュラル" },
    { img: logo02, title: "エレガント・ゴールド", desc: "美容・ライフスタイルブランド向けの繊細なシンボル。", tag: "美容" },
    { img: logo03, title: "モダン・ジオメトリック", desc: "建築・不動産・企業向けのシャープなロゴ。", tag: "企業" },
    { img: logo04, title: "温もりのあるサークル", desc: "カフェ・飲食店向けの親しみやすいマーク。", tag: "飲食店" },
    { img: brandIdentity, title: "トータル・ブランドデザイン", desc: "ロゴから名刺・看板まで統一した世界観の提案。", tag: "ブランディング" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ LOGO SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1200, margin:"0 auto" }}>
        <SectionHeading en="LOGO DESIGN SAMPLES" ja="ロゴデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>AIによるロゴデザインの提案イメージです（実際の制作実績ではありません）。<br />お客様のブランドに合わせたオリジナルロゴを制作いたします。</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,280px),1fr))", gap:"2rem" }}>
          {logos.map((l, i) => (
            <div key={i} style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=C.accent; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 32px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
            >
              <div style={{ padding:"1rem", background:"#fafafa" }}>
                <img src={l.img} alt={l.title} style={{ width:"100%", display:"block" }} />
              </div>
              <div style={{ padding:"1.2rem 1.5rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.4rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.65rem", padding:"0.15rem 0.5rem", letterSpacing:"0.08em" }}>{l.tag}</span>
                  <span style={{ fontSize:"0.7rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.3rem" }}>{l.title}</h3>
                <p style={{ fontSize:"0.82rem", color:"#888", lineHeight:1.6 }}>{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>ロゴ制作のご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── バナーサンプルページ ──
function BannerSamplesPage({ onBack }) {
  const banners = [
    { img: bannerCafe, title: "カフェ・オープン告知", desc: "木漏れ日とコーヒーの写真で、足を運びたくなる空間を表現。", tag: "飲食店" },
    { img: bannerRestaurant, title: "和食・季節のメニュー", desc: "料理の魅力と季節感を引き立てる、上品な広告デザイン。", tag: "飲食店" },
    { img: bannerSalon, title: "ヘアサロン・スタイル提案", desc: "自然な質感と余白を活かし、新しいヘアスタイルを訴求。", tag: "美容" },
    { img: bannerEc, title: "コスメ・新商品告知", desc: "光と質感で商品の上質さを伝えるEC・SNS広告イメージ。", tag: "EC" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ BANNER SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1000, margin:"0 auto" }}>
        <SectionHeading en="BANNER DESIGN SAMPLES" ja="バナーデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>AIによる広告バナーの提案イメージです（実際の制作実績ではありません）。<br />お客様のご要望に合わせてオリジナルデザインを制作いたします。</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"3rem" }}>
          {banners.map((b, i) => (
            <div key={i} style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
            >
              <img src={b.img} alt={b.title} style={{ width:"100%", display:"block" }} />
              <div style={{ padding:"1.5rem 2rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.7rem", padding:"0.2rem 0.6rem", letterSpacing:"0.1em" }}>{b.tag}</span>
                  <span style={{ fontSize:"0.75rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem" }}>{b.title}</h3>
                <p style={{ fontSize:"0.9rem", color:"#777", lineHeight:1.8 }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>バナー制作のご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── サンプルページ ──
function SamplesPage({ onBack, onContact }: { onBack: () => void; onContact: () => void }) {
  const [category, setCategory] = useState("すべて");
  const categories: { label: string; tags: string[] }[] = [
    { label:"すべて", tags:[] },
    { label:"名刺・カード", tags:["名刺", "ショップカード", "招待状"] },
    { label:"チラシ・ポスター", tags:["チラシ", "フライヤー", "ポスター", "メニュー"] },
    { label:"パッケージ・ブランド", tags:["パッケージ", "ブランディング"] },
  ];
  const allSamples = [
    { img: meishiSampleImg, tag:"名刺", title:"温もりを伝えるカフェカード", desc:"生成りとテラコッタの配色を使ったカフェ向けカードのデザインイメージ。" },
    { img: sakuraBoxImg, tag:"パッケージ", title:"桜が届ける、春の贈りもの", desc:"桜模様と金箔風の装飾を組み合わせたギフトボックスのデザインイメージ。" },
    { img: cosmeticsPackageImg, tag:"パッケージ", title:"上質さを伝えるコスメパッケージ", desc:"黒・生成り・金を基調とした化粧品のパッケージデザインイメージ。" },
    { img: sample01, tag:"招待状", title:"ウェディング招待状", desc:"上品なゴールドのフレームで特別な日を演出する招待状デザイン。" },
    { img: sample02, tag:"ショップカード", title:"和菓子ショップカード", desc:"伝統的な和の雰囲気を活かした老舗和菓子店のショップカード。" },
    { img: sample03, tag:"ポスター", title:"スポーツイベントポスター", desc:"ダイナミックなレイアウトでイベントの活力を伝えるポスター。" },
    { img: brandIdentity, tag:"ブランディング", title:"統一感のあるブランドデザイン", desc:"名刺・ロゴ・看板まで統一したブランドのデザインイメージ。" },
    { img: bannerCafe, tag:"ポスター", title:"カフェのオープン告知", desc:"光とコーヒーの質感を活かした広告イメージ。" },
    { img: bannerRestaurant, tag:"メニュー", title:"季節の和食メニュー", desc:"料理の魅力を引き立てる広告イメージ。" },
    { img: bannerSalon, tag:"ポスター", title:"ヘアサロン広告", desc:"自然な質感と余白を活かした広告イメージ。" },
    { img: bannerEc, tag:"ポスター", title:"新商品の広告", desc:"光と質感でコスメの上質さを伝える広告イメージ。" },
    { img: sample05, tag:"チラシ", title:"音楽教室チラシ", desc:"楽しさと本格的なレッスン内容を伝える音楽教室のチラシ。" },
    { img: sample06, tag:"チラシ", title:"不動産チラシ", desc:"物件の魅力を分かりやすく伝える不動産広告デザイン。" },
    { img: sample07, tag:"メニュー", title:"カフェメニューデザイン", desc:"木漏れ日のような温かさを感じるカフェのメニュー表。" },
    { img: sample08, tag:"フライヤー", title:"ヨガスタジオフライヤー", desc:"穏やかで心地よい雰囲気を伝えるヨガスタジオのフライヤー。" },
    { img: sample09, tag:"ポスター", title:"テックカンファレンス", desc:"先進的なテクノロジーイベントのポスターデザイン。" },
    { img: sample10, tag:"チラシ", title:"ペットサロンチラシ", desc:"かわいさと信頼感を両立したペットサロンの広告デザイン。" },
    { img: meishiImg, tag:"名刺", title:"黒と金の上質な名刺", desc:"金箔風の幾何学模様を使った名刺のデザインイメージ。" },
  ];
  const activeTags = categories.find(item => item.label === category)?.tags;
  const samples = activeTags?.length ? allSamples.filter(sample => activeTags.includes(sample.tag)) : allSamples;
  return (
    <div className="sample-gallery">
      <header className="sample-gallery-header">
        <nav className="sample-gallery-wrap" aria-label="制作サンプルのナビゲーション">
          <div className="sample-gallery-brand"><YoichiMark size={36} /><span>YOICHI</span></div>
          <button type="button" onClick={onBack}>ホームに戻る</button>
        </nav>
      </header>
      <main className="sample-gallery-wrap sample-gallery-main">
        <h1>制作サンプル</h1>
        <p className="sample-gallery-intro">名刺、販促物、パッケージなどの制作イメージをご覧いただけます。</p>
        <div className="sample-gallery-filters" role="group" aria-label="制作物の種類">
          {categories.map(({ label }) => (
            <button type="button" key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
          ))}
        </div>
        <div className="sample-gallery-grid">
          {samples.map(sample => (
            <article className="sample-gallery-card" key={sample.title}>
              <img src={sample.img} alt={sample.title} loading="lazy" />
              <div>
                <p className="sample-gallery-tag">{sample.tag}</p>
                <h2>{sample.title}</h2>
                <p>{sample.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <button type="button" className="sample-gallery-contact" onClick={onContact}>制作について相談する</button>
      </main>
    </div>
  );
}

// ── パッケージデザインページ ──
function PackagePage({ onBack, onContact }) {
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:"#fdf5f0", fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:"#3a3230" }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:"rgba(253,245,240,0.95)", backdropFilter:"blur(8px)", borderBottom:"2px solid #e8c0cc" }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:"#8b4f47", fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:"#e8c0cc" }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:"#c4504a" }}>.</span></span></div>
          <span style={{ color:"#aaa", fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ PACKAGE DESIGN</span>
        </nav>
      </header>

      <div style={{ paddingTop:"5rem" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", padding:"2rem 1.5rem" }}>
          <p style={{ textAlign:"center", fontSize:"0.8rem", color:"#777", letterSpacing:"0.12em", marginBottom:"1.4rem" }}>DESIGN CONCEPTS ｜ AIによる制作イメージ（現物ではありません）</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,340px),1fr))", gap:"1.5rem" }}>
            {[
              { img:sakuraBoxImg, title:"桜が届ける、春の贈りもの", desc:"季節感と上品さを表現したギフトボックス" },
              { img:cosmeticsPackageImg, title:"上質さを伝える、コスメパッケージ", desc:"素材の質感と金箔風のアクセントを活かした化粧品パッケージ" },
            ].map(sample => (
              <figure key={sample.title} style={{ margin:0, background:"#fff", overflow:"hidden", boxShadow:"0 8px 30px rgba(0,0,0,0.08)" }}>
                <img src={sample.img} alt={sample.title + "のデザインイメージ"} style={{ width:"100%", display:"block", aspectRatio:"16/10", objectFit:"cover" }} />
                <figcaption style={{ padding:"1rem 1.2rem" }}><h3 style={{ fontSize:"1.05rem", fontWeight:500, color:C.dark }}>{sample.title}</h3><p style={{ fontSize:"0.85rem", color:"#777", marginTop:"0.4rem", lineHeight:1.8 }}>{sample.desc}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div style={{ background:"#fff", padding:"5rem 1.5rem", position:"relative" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(to right,#e8a0b0,#c4504a)" }} />
          <div style={{ maxWidth:900, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"4rem" }}>
              <p style={{ fontSize:"0.75rem", color:"#aaa", letterSpacing:"0.3em", marginBottom:"0.5rem" }}>PACKAGE DESIGN</p>
              <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", fontFamily:"serif", fontWeight:400, color:"#3a3230", lineHeight:1.7, marginBottom:"1rem" }}>想いを包む、特別なデザイン</h2>
              <div style={{ width:64, height:4, background:"#c4504a", margin:"0 auto" }} />
            </div>

            <p style={{ color:"#555", lineHeight:2.2, fontSize:"1rem", textAlign:"center", maxWidth:700, margin:"0 auto 3rem" }}>
              パッケージは商品の第一印象を決める大切な要素です。<br />
              YOICHIでは、お客様のブランドや想いを丁寧にヒアリングし、<br />
              心に残るパッケージデザインを制作いたします。
            </p>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,260px),1fr))", gap:"1.5rem", marginBottom:"4rem" }}>
              {[
                { title:"オリジナルデザイン", desc:"ブランドの世界観を表現した唯一無二のパッケージをご提案します。" },
                { title:"用途に合わせた提案", desc:"ギフト・食品・雑貨など、用途に応じた最適なデザインをご提案。" },
                { title:"印刷データ納品", desc:"印刷に対応したデータを納品。印刷会社への入稿もサポートします。" },
                { title:"小ロット対応", desc:"少量からでもご相談可能。試作品のデザインも承ります。" },
              ].map((item, i) => (
                <div key={i} style={{ background:"#fdf5f0", border:"1px solid #e8c0cc", padding:"2rem", position:"relative", overflow:"hidden" }}>
                  <div style={{ width:32, height:3, background:"#c4504a", marginBottom:"1rem" }} />
                  <h4 style={{ fontSize:"1.1rem", fontFamily:"serif", fontWeight:400, color:"#3a3230", marginBottom:"0.75rem" }}>{item.title}</h4>
                  <p style={{ fontSize:"0.9rem", color:"#666", lineHeight:1.8 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign:"center" }}>
              <button
                onClick={onContact}
                style={{ padding:"1rem 2.5rem", background:"#8b4f47", color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", transition:"background 0.2s", display:"inline-flex", alignItems:"center", gap:"0.5rem", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}
                onMouseEnter={e => e.currentTarget.style.background="#6d3d37"}
                onMouseLeave={e => e.currentTarget.style.background="#8b4f47"}
              >パッケージデザインのご相談はこちら →</button>
            </div>
          </div>
        </div>

        <footer style={{ background:"#3a3230", padding:"2rem 1.5rem", textAlign:"center" }}>
          <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
        </footer>
      </div>
    </div>
  );
}

// ── 名刺作成ページ ──
function MeishiPage({ onBack, onContact }) {
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.dark, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.bg }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.dark}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.accent}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.accent, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:"rgba(255,255,255,0.2)" }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em", color:C.bg }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ BUSINESS CARD</span>
        </nav>
      </header>

      <div style={{ paddingTop:"6rem" }}>
        <div style={{ maxWidth:800, margin:"0 auto", padding:"2rem 1.5rem 4rem" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))", gap:"1.5rem" }}>
            {[
              { img:meishiImg, label:"黒と金の上質な名刺" },
              { img:meishiSampleImg, label:"温もりを伝えるカフェカード" },
            ].map(item => <figure key={item.label} style={{ margin:0 }}>
              <img src={item.img} alt={item.label} style={{ width:"100%", display:"block" }} />
              <figcaption style={{ color:C.bg, fontSize:"0.9rem", marginTop:"0.7rem", textAlign:"center" }}>{item.label}</figcaption>
            </figure>)}
          </div>
          <p style={{ color:C.bg, textAlign:"center", fontSize:"0.8rem", marginTop:"1rem" }}>AIによるデザイン提案イメージ（現物・実績ではありません）</p>
        </div>

        <div style={{ background:C.bg, padding:"5rem 1.5rem", position:"relative" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(to right,${C.accent},${C.primary})` }} />
          <div style={{ maxWidth:900, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"4rem" }}>
              <p style={{ fontSize:"0.75rem", color:C.textMuted, letterSpacing:"0.3em", marginBottom:"0.5rem" }}>BUSINESS CARD DESIGN</p>
              <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", fontFamily:"serif", fontWeight:400, color:C.dark, lineHeight:1.7, marginBottom:"1rem" }}>あなたの想いを、この一枚に</h2>
              <div style={{ width:64, height:4, background:C.accent, margin:"0 auto" }} />
            </div>

            <p style={{ color:"#555", lineHeight:2.2, fontSize:"1rem", textAlign:"center", maxWidth:700, margin:"0 auto 3rem" }}>
              名刺はあなたの第一印象を決める大切なツールです。<br />
              YOICHIでは、お客様のブランドや想いを丁寧にヒアリングし、<br />
              こだわりの一枚を制作いたします。
            </p>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,260px),1fr))", gap:"1.5rem", marginBottom:"4rem" }}>
              {[
                { title:"オリジナルデザイン", desc:"テンプレートではなく、お客様だけの唯一無二のデザインをご提案します。" },
                { title:"レイアウト提案", desc:"用途・業種に合わせた最適なレイアウトをご提案いたします。" },
                { title:"印刷データ納品", desc:"印刷データの作成・納品まで一貫して対応いたします。" },
                { title:"小ロット対応", desc:"少量からでもお気軽にご相談ください。個人の方も大歓迎です。" },
              ].map((item, i) => (
                <div key={i} style={{ background:C.white, border:`1px solid ${C.border}`, padding:"2rem", position:"relative", overflow:"hidden" }}>
                  <div style={{ position:"absolute", bottom:-20, right:-20, width:100, height:100, color:C.primary, opacity:0.04 }}><YagasuriBg /></div>
                  <div style={{ width:32, height:3, background:C.accent, marginBottom:"1rem" }} />
                  <h4 style={{ fontSize:"1.1rem", fontFamily:"serif", fontWeight:400, color:C.dark, marginBottom:"0.75rem" }}>{item.title}</h4>
                  <p style={{ fontSize:"0.9rem", color:"#666", lineHeight:1.8 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign:"center" }}>
              <button
                onClick={onContact}
                style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", transition:"background 0.2s", display:"inline-flex", alignItems:"center", gap:"0.5rem", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}
                onMouseEnter={e => e.currentTarget.style.background=C.deep}
                onMouseLeave={e => e.currentTarget.style.background=C.primary}
              >名刺制作のご相談はこちら →</button>
            </div>
          </div>
        </div>

        <footer style={{ background:C.dark, padding:"2rem 1.5rem", textAlign:"center", borderTop:`1px solid rgba(255,255,255,0.1)` }}>
          <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
        </footer>
      </div>
    </div>
  );
}

// ── レイアウトデザインサンプルページ ──
function LayoutSamplesPage({ onBack }) {
  const samples = [
    { img: layout01, title:"マガジンレイアウト", desc:"ヒーロー画像・サイドバー・3カラムグリッドを組み合わせた雑誌風レイアウト。ビジュアルと文章のバランスを重視した構成です。", tag:"マガジン" },
    { img: layout02, title:"コーポレートブロシュア", desc:"企業パンフレット向けの信頼感あるレイアウト。ミッション・サービス・実績を整理して伝える2カラム構成。", tag:"会社案内" },
    { img: layout03, title:"イベントフライヤー", desc:"ダーク背景×アクセントカラーで目を引くイベント告知レイアウト。日時・場所・CTAを分かりやすく配置。", tag:"イベント" },
    { img: layout04, title:"プロダクトカタログ", desc:"商品を大きく見せるメインビジュアルと、スペック・価格を整理したサイドパネル。商品一覧グリッド付き。", tag:"カタログ" },
    { img: layout05, title:"ニュースレター・レポート", desc:"リード記事・統計データ・3カラム記事を組み合わせた情報量の多いレイアウト。社内報や定期レポートに最適。", tag:"レポート" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ LAYOUT SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1000, margin:"0 auto" }}>
        <SectionHeading en="LAYOUT DESIGN SAMPLES" ja="レイアウトデザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>マガジン・カタログ・フライヤー・レポートなど、<br />用途に合わせた情報整理と視覚的な構成をご提案いたします。</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"3rem" }}>
          {samples.map((s, i) => (
            <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
            >
              <div style={{ padding:"1rem", background:"#f8f8f8" }}>
                <img src={s.img} alt={s.title} style={{ width:"100%", display:"block", maxHeight:600, objectFit:"contain" }} />
              </div>
              <div style={{ padding:"1.5rem 2rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.7rem", padding:"0.2rem 0.6rem", letterSpacing:"0.1em" }}>{s.tag}</span>
                  <span style={{ fontSize:"0.75rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize:"0.9rem", color:"#777", lineHeight:1.8 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>レイアウトデザインのご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

// ── 図解デザインサンプルページ ──
function DiagramSamplesPage({ onBack }) {
  const samples = [
    { img: diagram01, title:"プロセスフロー図解", desc:"サービス提供やプロジェクト進行のステップを視覚的に表現。矢印と番号で流れを一目で把握できるフロー図です。", tag:"フロー図" },
    { img: diagram02, title:"比較チャート図解", desc:"プラン・商品・サービスの違いを横並びで比較。バーグラフとドット評価で定量的に差を見せるインフォグラフィック。", tag:"比較図" },
    { img: diagram03, title:"組織図・体制図", desc:"企業や団体の組織構造を階層的に表現。チーム構成・人員数・担当領域を一覧で把握できるデザイン。", tag:"組織図" },
    { img: diagram04, title:"タイムライン図解", desc:"プロジェクトのロードマップやスケジュールを時系列で表現。四半期ごとのマイルストーンを視覚化。", tag:"タイムライン" },
    { img: diagram05, title:"データダッシュボード", desc:"KPI・棒グラフ・ドーナツチャート・進捗バー・トレンドラインを組み合わせた総合的なデータ可視化デザイン。", tag:"データ可視化" },
  ];
  return (
    <div className="page-animate" style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Georgia','Hiragino Mincho ProN',serif", color:C.dark }}>
      <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:`${C.bg}f5`, backdropFilter:"blur(8px)", borderBottom:`2px solid ${C.primary}33` }}>
        <nav style={{ maxWidth:1200, margin:"0 auto", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem", color:C.primary, fontSize:"0.9rem", letterSpacing:"0.1em" }}><IconArrowLeft /> ホームに戻る</button>
          <div style={{ width:1, height:20, background:C.border }} />
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}><YoichiMark size={36} /><span style={{ fontSize:"1.2rem", fontWeight:700, letterSpacing:"0.2em" }}>YOICHI<span style={{ color:C.accent }}>.</span></span></div>
          <span style={{ color:C.textMuted, fontSize:"0.85rem", letterSpacing:"0.15em" }}>/ DIAGRAM SAMPLES</span>
        </nav>
      </header>
      <div style={{ padding:"7rem 1.5rem 5rem", maxWidth:1000, margin:"0 auto" }}>
        <SectionHeading en="DIAGRAM DESIGN SAMPLES" ja="図解デザインサンプル" />
        <p style={{ textAlign:"center", color:"#555", marginBottom:"4rem", lineHeight:1.9 }}>複雑な情報をわかりやすく伝える図解・インフォグラフィックのデザインサンプルです。<br />フロー図・比較表・組織図・タイムラインなど、用途に合わせてご提案いたします。</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"3rem" }}>
          {samples.map((s, i) => (
            <div key={i} className="anim-item" style={{ background:C.white, border:`1px solid ${C.border}`, overflow:"hidden", transition:"all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
            >
              <div style={{ padding:"1rem", background:"#f8f8f8" }}>
                <img src={s.img} alt={s.title} style={{ width:"100%", display:"block", maxHeight:600, objectFit:"contain" }} />
              </div>
              <div style={{ padding:"1.5rem 2rem" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
                  <span style={{ background:C.accent, color:"#fff", fontSize:"0.7rem", padding:"0.2rem 0.6rem", letterSpacing:"0.1em" }}>{s.tag}</span>
                  <span style={{ fontSize:"0.75rem", color:C.textMuted }}>SAMPLE {String(i+1).padStart(2,"0")}</span>
                </div>
                <h3 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, marginBottom:"0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize:"0.9rem", color:"#777", lineHeight:1.8 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"4rem" }}>
          <button onClick={() => { onBack(); setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" }), 100); }} style={{ padding:"1rem 2.5rem", background:C.primary, color:"#fff", border:"none", cursor:"pointer", fontSize:"1rem", letterSpacing:"0.12em", fontFamily:"inherit", boxShadow:"0 4px 20px rgba(139,79,71,0.3)" }}>図解デザインのご相談はこちら →</button>
        </div>
      </div>
      <footer style={{ borderTop:`1px solid ${C.border}`, padding:"2rem 1.5rem", textAlign:"center", background:C.dark, color:C.bg }}>
        <p style={{ fontSize:"0.8rem", color:"#9ca3af", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
      </footer>
    </div>
  );
}

type NavigationLink = { label: string; id: string; main?: boolean };
type SitePage = "home" | "digital-support" | "business-matching" | "philosophy";

const webAndAppServicesAvailable = false;
// Resume the brand introduction by setting this flag to true.
const focusBrandAvailable = false;
// Resume the document and diagram service by setting this flag to true.
const documentDesignAvailable = false;

const navLinks: NavigationLink[] = [
  { label:"サービス", id:"services", main:true },
  { label:"制作サンプル", id:"works", main:true },
  ...(focusBrandAvailable ? [{ label:"自社ブランド", id:"brands" }] : []),
  { label:"ご依頼の流れ", id:"flow" },
  { label:"会社概要", id:"about", main:true },
  { label:"由来", id:"origin" },
  { label:"SNS", id:"sns" },
];
const contactNavLink = { label:"お問い合わせ", id:"contact" };
const matchingInquiryOptions: Record<MatchingInquiry, { label: string; placeholder: string }> = {
  referral: { label:"紹介のご相談", placeholder:"依頼したい内容・地域・希望時期をご記入ください" },
  partnership: { label:"提携のご相談", placeholder:"対応できる分野や地域をご記入ください" },
};
const contactCopy = {
  home: { title:"お問い合わせ", intro:"ご相談、お見積もりなど、お気軽にお問い合わせくださいませ", subject:"YOICHI" },
  "digital-support": { title:"デジタルサポートのご相談", intro:"店舗名・所在地・お手伝いしてほしいことをお知らせください。", subject:"YOICHI・デジタルサポート事業" },
  "business-matching": { title:"ビジネスマッチングのご相談", intro:"依頼先の紹介、または企業間の提携についてご相談いただけます。", subject:"YOICHI・ビジネスマッチング" },
};

function HomeHeading({ en, ja }) {
  return (
    <div className="hm-head">
      <p className="hm-en">{en}</p>
      <h2 className="hm-h2">{ja}</h2>
    </div>
  );
}

export default function App({ sitePage = "home" }: { sitePage?: SitePage }) {
  const isHome = sitePage === "home";
  const isDigitalSupport = sitePage === "digital-support";
  const isBusinessMatching = sitePage === "business-matching";
  const isPhilosophy = sitePage === "philosophy";
  const [page, setPage] = useState("home");
  const requestedSection = useRef<string | null>(null);
  const goToPage = (p) => { setPage(p); };
  const openHomeSection = (id: string) => {
    requestedSection.current = id;
    setPage("home");
  };
  useEffect(() => {
    const sectionId = requestedSection.current ?? window.location.hash.slice(1);
    requestedSection.current = null;
    const section = page === "home" ? document.getElementById(sectionId) : null;
    if (section) {
      section.scrollIntoView({ behavior:"instant" as ScrollBehavior });
      return;
    }
    window.scrollTo({ top:0, left:0, behavior:"instant" as ScrollBehavior });
  }, [page]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredWork, setHoveredWork] = useState(null);
  const [hoveredSns, setHoveredSns] = useState(null);
  const [formData, setFormData] = useState({ name:"", furigana:"", company:"", email:"", message:"" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | sent | error
  const [matchingInquiry, setMatchingInquiry] = useState<MatchingInquiry>("referral");
  const { title: contactTitle, intro: contactIntro, subject: contactSubject } = contactCopy[isPhilosophy ? "home" : sitePage];
  const matchingOption = matchingInquiryOptions[matchingInquiry];
  const handleFormChange = (key, val) => setFormData(p => ({ ...p, [key]: val }));
  const handleFormSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) { alert("お名前・メールアドレス・お問い合わせ内容は必須です。"); return; }
    setFormStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/yoichi08107@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: `【${contactSubject}${isBusinessMatching ? `・${matchingOption.label}` : ""}】${formData.name}様からのお問い合わせ`,
          "お名前": formData.name,
          "フリガナ": formData.furigana,
          "会社名": formData.company,
          "メールアドレス": formData.email,
          "お問い合わせ内容": formData.message,
        }),
      });
      if (res.ok) { setFormStatus("sent"); setFormData({ name:"", furigana:"", company:"", email:"", message:"" }); }
      else setFormStatus("error");
    } catch { setFormStatus("error"); }
  };

  if (page === "samples") return <SamplesPage onBack={() => openHomeSection("works")} onContact={() => openHomeSection("contact")} />;
  if (page === "banners") return <BannerSamplesPage onBack={() => goToPage("home")} />;
  if (page === "logos") return <LogoSamplesPage onBack={() => goToPage("home")} />;
  if (webAndAppServicesAvailable) {
    if (page === "uiux") return <UiuxSamplesPage onBack={() => goToPage("home")} />;
    if (page === "websamples") return <WebSamplesPage onBack={() => goToPage("home")} />;
    if (page === "appsamples") return <AppSamplesPage onBack={() => goToPage("home")} />;
  }
  if (documentDesignAvailable && page === "templates") return <TemplateSamplesPage onBack={() => goToPage("home")} />;
  if (page === "goods") return <GoodsSamplesPage onBack={() => goToPage("home")} />;
  if (documentDesignAvailable && page === "layouts") return <LayoutSamplesPage onBack={() => goToPage("home")} />;
  if (documentDesignAvailable && page === "diagrams") return <DiagramSamplesPage onBack={() => goToPage("home")} />;
  if (page === "meishi") return <MeishiPage onBack={() => goToPage("home")} onContact={() => openHomeSection("contact")} />;
  if (page === "package") return <PackagePage onBack={() => goToPage("home")} onContact={() => openHomeSection("contact")} />;
  if (focusBrandAvailable && page === "focus") return <FocusPage onBack={() => goToPage("home")} />;

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setMenuOpen(false); };
  const renderNavLink = (link: NavigationLink, className: string) => {
    if (!isHome && (link.id !== "contact" || isPhilosophy)) {
      return <a key={link.id} className={className} href={`/#${link.id}`}>{link.label}</a>;
    }
    return <button key={link.id} type="button" className={className} onClick={() => scrollTo(link.id)}>{link.label}</button>;
  };
  const renderHeaderLink = (link: NavigationLink, className: string) => {
    if (link.id === "services") {
      return <ServiceNavigation key={link.id} currentPage={sitePage} summaryClassName={className} onSelect={() => setMenuOpen(false)} />;
    }
    return renderNavLink(link, className);
  };

  const originItems = [
    { letter:"Y", word:"Yume（夢）", desc:"お客様の夢やビジョンを共に描き、デザインの力で現実へと近づける存在でありたいという想いを込めています。" },
    { letter:"O", word:"Omoi（想い）", desc:"「想いをカタチに」というモットーの根幹。お客様一人ひとりの想いを丁寧に受け取り、形にすることを大切にしています。" },
    { letter:"I", word:"Ito（縁・糸）", desc:"人と人、人とデザインを結ぶ縁を大切に。日本の伝統文化における「縁」の概念をブランドの精神に取り入れています。" },
    { letter:"C", word:"Create（創造）", desc:"伝統と革新を融合させ、唯一無二の価値を創り出す。お客様とともに新しいものを生み出す創造の喜びを共有します。" },
    { letter:"H", word:"Harmony（調和）", desc:"美しさとは調和から生まれる。日本の美意識「和」を現代のデザインに昇華させ、すべての要素が響き合う作品を目指します。" },
    { letter:"I", word:"Ichi（一・市）", desc:"「一期一会」の精神で、お客様との出会いを唯一無二のものとして大切にします。すべての出会いが新たな物語の始まりです。" },
  ];

  const serviceCards = [
    { title:"ブランド・広告デザイン", img:serviceBrand, pos:"center", desc:"事業の想いを、視覚的に伝えるブランドデザインを制作します。", links:[["ロゴ","logos"],["名刺","meishi"],["バナー","banners"]] },
    ...(webAndAppServicesAvailable ? [{ title:"Web・アプリ", img:serviceWeb, pos:"center", desc:"伝わる構成と美しいデザインで、使いやすいWeb・アプリを制作します。", links:[["Webサイト","websamples"],["UI/UX","uiux"],["アプリ","appsamples"]] }] : []),
    { title:"パッケージ・商品デザイン", img:servicePackage, pos:"center", desc:"商品の魅力を引き立てる、オリジナルのパッケージや雑貨をデザインします。", links:[["パッケージ","package"],["雑貨","goods"]] },
    ...(documentDesignAvailable ? [{ title:"資料・図解デザイン", img:serviceDocument, pos:"center", desc:"複雑な情報を、わかりやすく美しく伝える資料・図解を制作します。", links:[["レイアウト","layouts"],["テンプレート","templates"],["図解","diagrams"]] }] : []),
  ];
  const sampleCards = [
    { label:"名刺デザイン", img:sampleCard, pos:"center", page:"meishi" },
    { label:"パッケージ", img:samplePackage, pos:"center", page:"package" },
    ...(documentDesignAvailable ? [{ label:"図解デザイン", img:diagram01, pos:"center", page:"diagrams" }] : []),
    ...(webAndAppServicesAvailable ? [{ label:"Webサイト", img:sampleWeb, pos:"center", page:"websamples" }] : []),
  ];
  const serviceLinks = [
    { id:"matching", title:"ビジネスマッチング", url:businessMatchingPath, img:businessMatchingImg, description:"発注や外注の条件を伺い、対応できる企業をご紹介します。提携のご相談も承ります。" },
    { id:"support", title:"デジタルサポート事業", url:digitalSupportPath, img:digitalSupportPhoto, description:"宇都宮市周辺の店舗で、SNSの告知画像づくり、パソコン操作、予約管理を対面でお手伝いします。" },
  ];
  const infoItems = [
    { title:"料金", text:"内容に応じてお見積もり", icon:(<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>) },
    { title:"納期", text:"ご依頼時にご案内", icon:(<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>) },
    { title:"納品形式", text:"用途に合わせてご提案", icon:(<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>) },
  ];
  const flowSteps = [
    { no:"01", title:"ご相談", desc:"まずはお気軽にご相談ください。目的やご要望をお聞きします。" },
    { no:"02", title:"お見積もり", desc:"内容を整理し、お見積もりとラフ案をご提示します。" },
    { no:"03", title:"制作・確認", desc:"デザイン制作を進め、確認・調整を行います。（修正は最大4回まで）" },
    { no:"04", title:"ご納品", desc:"最終確認後、ご希望の形式で納品いたします。" },
  ];

  return (
    <div className="hm" style={{ minHeight:"100vh", background:"#faf8f4", color:C.dark, overflowX:"hidden" }}>

      {/* ── ヘッダー ── */}
      <header className="hm-header">
        <nav className="hm-wrap hm-nav" aria-label="メインメニュー">
          <a className="hm-logo" href="/" aria-label="YOICHI ホーム" onClick={event => {
            if (isHome && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              event.preventDefault();
              scrollTo("hero");
            }
          }}>
            <YoichiMark size={50} />
            <span>YOICHI</span>
          </a>
          <div className="nav-desktop">
            {navLinks.filter(link => link.main).map(link => renderHeaderLink(link, "hm-navlink"))}
            {renderNavLink(contactNavLink, "hm-btn hm-btn-fill hm-btn-sm")}
          </div>
          <button type="button" className="nav-hamburger" aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} style={{ background:"none", border:"none", cursor:"pointer", color:C.dark }}>
            {menuOpen ? <IconX /> : <IconMenu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="hm-mobile-menu">
            {[...navLinks, contactNavLink].map(link => renderHeaderLink(link, "hm-mobile-link"))}
          </div>
        )}
      </header>

      <main>
      {isDigitalSupport && <DigitalSupportPage />}
      {isBusinessMatching && <BusinessMatchingPage onInquiry={setMatchingInquiry} />}
      {isPhilosophy && <PhilosophyPage />}
      {isHome && <>
      {/* ── ヒーロー ── */}
      <section id="hero" className="hm-hero">
        <div className="hm-hero-pattern"><YagasuriBg /></div>
        <div className="hm-wrap hm-hero-grid">
          <div className="hm-hero-text">
            <p className="hm-eyebrow">OUR SERVICES<span /></p>
            <p className="hm-hero-kicker">YOICHIのお仕事</p>
            <h1 className="hm-hero-title">想いをカタチに。</h1>
            <p className="hm-hero-lead">デザイン制作、店舗向けデジタルサポート、条件に合う企業のご紹介。</p>
            <div className="hm-hero-btns cta-group">
              <button className="hm-btn hm-btn-fill" onClick={() => scrollTo("services")}>サービスを見る</button>
              <button className="hm-btn hm-btn-line" onClick={() => scrollTo("contact")}>お問い合わせ</button>
            </div>
          </div>
          <div className="hm-hero-visual">
            <img src={heroProducts} alt="YOICHIが手がけるパッケージ・名刺・冊子のイメージ" />
          </div>
        </div>
      </section>

      {/* ── お手伝いできること ── */}
      <section id="services" className="hm-section">
        <div className="hm-wrap">
          <HomeHeading en="SERVICES" ja="YOICHIのサービス" />
          <div className="hm-svc-grid">
            {serviceCards.map(s => (
              <article key={s.title} className="hm-svc" onClick={() => goToPage(s.links[0][1])}>
                <div className="hm-svc-img"><img src={s.img} alt="" style={{ objectPosition:s.pos }} loading="lazy" /></div>
                <div className="hm-svc-body">
                  <h3>{s.title}</h3>
                  <p className="hm-svc-tags">
                    {s.links.map(([label, page], i) => (
                      <span key={page}>{i > 0 && "・"}<button onClick={e => { e.stopPropagation(); goToPage(page); }}>{label}</button></span>
                    ))}
                  </p>
                  <p className="hm-svc-desc">{s.desc}</p>
                  <button type="button" className="hm-more hm-svc-more" onClick={event => { event.stopPropagation(); goToPage(s.links[0][1]); }}>サンプルを見る</button>
                </div>
              </article>
            ))}
          </div>
          <div className="hm-svc-grid hm-service-links">
            {serviceLinks.map(service => (
              <a key={service.id} className="hm-svc" id={service.id} href={service.url}>
                <div className="hm-svc-img"><img src={service.img} alt="" loading="lazy" /></div>
                <div className="hm-svc-body">
                  <h3>{service.title}</h3>
                  <p className="hm-svc-desc">{service.description}</p>
                  <span className="hm-more">詳しく見る</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── 制作サンプル ── */}
      <section id="works" className="hm-section hm-section-tight">
        <div className="hm-wrap">
          <HomeHeading en="SAMPLE" ja="制作サンプル" />
          <div className="hm-sample-grid">
            {sampleCards.map(s => (
              <button key={s.label} type="button" className="hm-sample" onClick={() => goToPage(s.page)}>
                <span className="hm-sample-img">
                  <img src={s.img} alt="" style={{ objectPosition:s.pos }} loading="lazy" />
                </span>
                <span className="hm-sample-foot">{s.label}</span>
              </button>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:"2.5rem" }}>
            <button className="hm-btn hm-btn-line" onClick={() => goToPage("samples")}>制作サンプル一覧を見る</button>
          </div>
        </div>
      </section>

      {/* ── 自社ブランド FOCUS ── */}
      {focusBrandAvailable && <section id="brands" className="hm-brand" onClick={() => goToPage("focus")}>
        <div className="hm-wrap hm-brand-grid">
          <div className="hm-brand-text">
            <p className="hm-brand-label">YOICHIの自社ブランド</p>
            <img src={focusLogo} alt="FOCUS" className="hm-brand-logo" />
            <p className="hm-brand-tagline">Focus point on life…</p>
            <p className="hm-brand-copy">商品とブランドの世界観を、ひとつに。</p>
            <span className="hm-more" style={{ color:C.dark }}>ブランドを見る <span className="hm-long-arrow" /></span>
          </div>
          <div className="hm-brand-visual">
            <img src={focusProducts} alt="FOCUSのTシャツとパッケージ" />
          </div>
        </div>
      </section>}

      {/* ── 料金・ご依頼について／ご依頼の流れ ── */}
      <section id="flow" className="hm-section">
        <div className="hm-wrap">
          <HomeHeading en="PRICE & ORDER" ja="デザイン制作のご依頼について" />
          <div className="hm-info-grid">
            {infoItems.map(it => (
              <div key={it.title} className="hm-info">
                <span className="hm-info-icon">{it.icon}</span>
                <div><p className="hm-info-title">{it.title}</p><p className="hm-info-text">{it.text}</p></div>
              </div>
            ))}
          </div>

          <h3 className="hm-h3">ご依頼の流れ</h3>
          <div className="hm-flow-grid">
            {flowSteps.map((f, i) => (
              <div key={f.no} className="hm-flow">
                <div className="hm-flow-head">
                  <span className="hm-flow-no">{f.no}</span>
                  <span className="hm-flow-title">{f.title}</span>
                  {i < flowSteps.length - 1 && <span className="hm-flow-line" />}
                </div>
                <p className="hm-flow-desc">{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="hm-note" style={{ textAlign:"left" }}>※製品や仕様によって流れが変わる場合がございます。</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="hm-cta">
        <div className="hm-cta-pattern"><YagasuriBg /></div>
        <div style={{ position:"relative" }}>
          <p className="hm-cta-title">まずは、想いをお聞かせください。</p>
          <p className="hm-cta-sub">ご相談・お見積もりは、お気軽に。</p>
          <button className="hm-btn hm-btn-white" onClick={() => scrollTo("contact")}>制作について相談する <IconArrowRight /></button>
        </div>
      </section>

      <section id="about" style={{ padding:"5rem 1.5rem", background:C.white, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(to right,transparent,${C.accent}55,transparent)` }} />
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative" }}>
          <HomeHeading en="ABOUT US" ja="会社概要" />
          <div className="about-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))", gap:"4rem", alignItems:"center" }}>
            <div style={{ borderLeft:`4px solid ${C.accent}`, paddingLeft:"1.5rem" }}>
              <p style={{ fontSize:"0.75rem", color:C.accent, letterSpacing:"0.3em", marginBottom:"0.8rem" }}>MANAGEMENT PHILOSOPHY</p>
              <h3 style={{ fontSize:"1.8rem", fontFamily:"serif", fontWeight:400, lineHeight:1.8, marginBottom:"1.5rem" }}>経営理念</h3>
              <div className="philosophy-row" style={{ display:"flex", flexDirection:"row", gap:"0.5rem", marginBottom:"1.5rem", alignItems:"center" }}>
                <p style={{ fontSize:"clamp(0.95rem,2vw,1.25rem)", fontFamily:"serif", fontWeight:400, lineHeight:1.8, color:C.dark, whiteSpace:"nowrap", margin:0 }}>発想で豊かに</p>
                <span className="philosophy-sep" style={{ color:C.accent, fontSize:"0.8rem" }}>／</span>
                <p style={{ fontSize:"clamp(0.95rem,2vw,1.25rem)", fontFamily:"serif", fontWeight:400, lineHeight:1.8, color:C.dark, whiteSpace:"nowrap", margin:0 }}>創造でユニークに</p>
                <span className="philosophy-sep" style={{ color:C.accent, fontSize:"0.8rem" }}>／</span>
                <p style={{ fontSize:"clamp(0.95rem,2vw,1.25rem)", fontFamily:"serif", fontWeight:400, lineHeight:1.8, color:C.dark, whiteSpace:"nowrap", margin:0 }}>ひらめきで笑顔に</p>
              </div>
              <a className="hm-btn hm-btn-line hm-btn-sm hm-philosophy-link" href={philosophyPath}>企業理念を読む</a>
              <h4 style={{ fontSize:"1.2rem", fontFamily:"serif", fontWeight:400, color:C.dark, letterSpacing:"0.15em", marginBottom:"1rem" }}>ご挨拶</h4>
              {["私たちYOICHIは、「想いをカタチに」をモットーに、お客様一人ひとりの想いをデザインとしてカタチにしています。","私たちの提供する商品・サービスは、その一つ一つに心を込め、お客様と共に作り上げる一つの芸術作品です。","お客様との出会いは私たちにとって新たな物語の始まりです。それぞれのお客様のビジョンを理解し、共に創造する過程は私たちにとって大きなやりがいであり、誇りです。","お客様の夢を実現するために、私たちは常に全力を尽くします。共に歩む中で築かれる信頼と絆は、私たちの大切な財産です。","これからも、お客様と共に新しい価値観を生み出し、感動を共有できる瞬間を創り続けていきます。"].map((p,i) => (<p key={i} style={{ color:"#555", lineHeight:2, marginBottom:"1rem", fontSize:"0.95rem" }}>{p}</p>))}
              <div style={{ background:C.bg, padding:"1.5rem", borderLeft:`2px solid ${C.accent}`, marginTop:"1.5rem" }}>
                {[["会社名","YOICHI"],["設立","2026年"],["代表","横山 真一郎"],["副代表","高久 凌"]].map(([k,v]) => (<div key={k} style={{ display:"flex", gap:"1rem", marginBottom:"0.6rem", fontSize:"0.95rem" }}><span style={{ color:C.textMuted, minWidth:72 }}>{k}</span><span style={{ fontFamily:"'Helvetica Neue',Arial,sans-serif", letterSpacing:"0.03em" }}>{v}</span></div>))}
              </div>
            </div>
            <div className="about-logo-box" style={{ width:"100%", maxWidth:400, margin:"0 auto" }}>
              <div style={{ position:"relative" }}>
                <div style={{ position:"absolute", top:-16, left:-16, right:16, bottom:16, border:`2px solid ${C.accent}`, opacity:0.25, pointerEvents:"none" }} />
                <div style={{ position:"relative", background:C.primary, aspectRatio:"1", overflow:"hidden" }}>
                  <img src={representativePhoto} alt="代表 横山 真一郎" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 20%", display:"block" }} />
                </div>
              </div>
              <p style={{ marginTop:"1.2rem", textAlign:"right", fontSize:"0.85rem", color:C.textMuted, letterSpacing:"0.12em" }}>代表　横山 真一郎</p>
            </div>
          </div>
        </div>
      </section>

      <section id="origin" style={{ padding:"5rem 1.5rem", background:C.bg, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(to right,transparent,${C.accent}55,transparent)` }} />
        <div style={{ position:"absolute", inset:0, color:C.primary, opacity:0.04, pointerEvents:"none" }}><YagasuriBg /></div>
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1 }}>
          <HomeHeading en="ORIGIN OF NAME" ja="YOICHIの由来" />
          <div style={{ maxWidth:900, margin:"0 auto 5rem", position:"relative" }}>
            <div style={{ position:"absolute", left:0, top:0, bottom:0, width:4, background:`linear-gradient(to bottom,${C.accent},${C.primary})` }} />
            <div className="origin-card" style={{ background:C.white, border:`1px solid ${C.border}`, padding:"3rem 3rem 3rem 3.5rem", position:"relative", overflow:"hidden" }}>
              <div style={{ fontSize:"8rem", lineHeight:1, color:C.accent, opacity:0.08, position:"absolute", top:0, left:"3rem", fontFamily:"serif", pointerEvents:"none" }}>"</div>
              <div style={{ position:"relative" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"2rem" }}>
                  <div style={{ width:48, height:48, background:C.primary, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
                  </div>
                  <div>
                    <p style={{ fontSize:"0.7rem", color:C.textMuted, letterSpacing:"0.25em", marginBottom:"0.2rem" }}>ORIGIN STORY</p>
                    <h3 className="origin-heading" style={{ fontSize:"1.4rem", fontFamily:"serif", fontWeight:400, color:C.dark, letterSpacing:"0.08em" }}>那須与一と、的を外さない精神</h3>
                  </div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:"1.2rem" }}>
                  <p style={{ fontSize:"1rem", color:"#444", lineHeight:2.1, fontFamily:"serif" }}>栃木県に、<strong style={{ color:C.dark }}>那須与一</strong>という弓の名手がいました。遠い距離（75m〜77mと言われています）の船の上にある<strong style={{ color:C.dark }}>扇の的</strong>を、見事に打ち抜いたという逸話があります。</p>
                  <div className="distance-box" style={{ background:C.bg, border:`1px solid ${C.border}`, borderLeft:`3px solid ${C.accent}`, padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:"1.5rem" }}>
                    <div style={{ textAlign:"center", flexShrink:0 }}>
                      <div style={{ fontSize:"2.2rem", fontWeight:700, color:C.accent, lineHeight:1, fontFamily:"serif" }}>75<span style={{ fontSize:"1rem" }}>〜</span>77</div>
                      <div style={{ fontSize:"0.75rem", color:C.textMuted, letterSpacing:"0.1em" }}>メートル</div>
                    </div>
                    <div className="distance-divider" style={{ width:1, height:40, background:C.border, flexShrink:0 }} />
                    <p style={{ fontSize:"0.88rem", color:"#666", lineHeight:1.8 }}>揺れる船上の小さな扇を、この距離から一射で射抜いた。<br />その精神は、私たちが目指すべき姿そのものです。</p>
                  </div>
                  <p style={{ fontSize:"1rem", color:"#444", lineHeight:2.1, fontFamily:"serif" }}>弊社は<strong style={{ color:C.dark }}>栃木県発祥の企業</strong>であり、与一のように的を外さない——お客様一人ひとりに<strong style={{ color:C.dark }}>的を得た商品・サービス</strong>をお届けしようという強い想いから、社名を <strong style={{ color:C.accent, letterSpacing:"0.15em" }}>YOICHI</strong> としました。</p>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginTop:"2rem" }}>
                  <div style={{ flex:1, height:1, background:C.border }} />
                  <span style={{ fontSize:"0.75rem", color:C.textMuted, letterSpacing:"0.2em" }}>TOCHIGI, JAPAN</span>
                  <div style={{ flex:1, height:1, background:C.border }} />
                </div>
              </div>
            </div>
          </div>
          <div className="letter-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,280px),1fr))", gap:"2rem", marginBottom:"4rem" }}>
            {originItems.map((item,i) => (
              <div key={i} className="letter-card" style={{ background:C.white, border:`1px solid ${C.border}`, padding:"2rem", position:"relative", overflow:"hidden", transition:"box-shadow 0.3s" }} onMouseEnter={e => e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,0.08)"} onMouseLeave={e => e.currentTarget.style.boxShadow="none"}>
                <div style={{ display:"flex", alignItems:"flex-end", gap:"0.75rem", marginBottom:"1rem" }}>
                  <span style={{ fontSize:"3.5rem", fontWeight:700, color:C.accent, lineHeight:1, fontFamily:"serif" }}>{item.letter}</span>
                  <span style={{ fontSize:"0.85rem", color:C.primary, letterSpacing:"0.1em", marginBottom:"0.4rem", fontStyle:"italic" }}>{item.word}</span>
                </div>
                <div style={{ width:32, height:3, background:C.accent, marginBottom:"1rem" }} />
                <p style={{ fontSize:"0.9rem", color:"#555", lineHeight:1.9 }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="summary-box" style={{ background:C.dark, padding:"3rem 2.5rem", position:"relative", overflow:"hidden", maxWidth:800, margin:"0 auto" }}>
            <div style={{ position:"absolute", inset:0, color:C.primary, opacity:0.12 }}><YagasuriBg /></div>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(to right,${C.accent},${C.primary})` }} />
            <div style={{ position:"relative", textAlign:"center" }}>
              <p style={{ fontSize:"0.75rem", color:C.accent, letterSpacing:"0.3em", marginBottom:"1.2rem" }}>NAME MEANING</p>
              <p style={{ fontSize:"clamp(1.2rem,3vw,1.6rem)", fontFamily:"serif", fontWeight:400, color:C.bg, lineHeight:1.9, marginBottom:"1.2rem" }}>「YOICHI」とは、<br />夢・想い・縁・創造・調和・一期一会。<br />六つの言葉が織りなす、私たちの誓いです。</p>
              <div style={{ width:48, height:2, background:C.accent, margin:"0 auto" }} />
            </div>
          </div>
        </div>
      </section>

      <section id="sns" style={{ padding:"5rem 1.5rem", background:"#faf8f4", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(to right,transparent,${C.accent}55,transparent)` }} />
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1 }}>
          <HomeHeading en="FOLLOW US" ja="SNS" />
          <p style={{ textAlign:"center", color:C.textMuted, marginBottom:"3rem", lineHeight:1.9 }}>日々の制作風景やデザインの想いを発信しています。<br />ぜひフォローしてください。</p>
          <div className="sns-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"2rem", maxWidth:1100, margin:"0 auto" }}>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHoveredSns("ig")} onMouseLeave={() => setHoveredSns(null)} style={{ textDecoration:"none", display:"block" }}>
              <div style={{ background:hoveredSns==="ig"?"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)":C.white, border:`2px solid ${hoveredSns==="ig"?"transparent":C.border}`, padding:"2.5rem 2rem", transition:"all 0.3s", position:"relative", overflow:"hidden", transform:hoveredSns==="ig"?"translateY(-4px)":"none", boxShadow:hoveredSns==="ig"?"0 12px 32px rgba(131,58,180,0.25)":"none", height:"100%", display:"flex", flexDirection:"column" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1rem" }}>
                  <div style={{ width:52, height:52, background:hoveredSns==="ig"?"rgba(255,255,255,0.2)":"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)", borderRadius:"12px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><IconInstagram color="#fff" size={26} /></div>
                  <div><div style={{ fontWeight:700, fontSize:"1.1rem", color:hoveredSns==="ig"?"#fff":C.dark }}>Instagram</div><div style={{ fontSize:"0.8rem", color:hoveredSns==="ig"?"rgba(255,255,255,0.8)":C.textMuted }}>@yoichi_design</div></div>
                </div>
                <p style={{ fontSize:"0.88rem", color:hoveredSns==="ig"?"rgba(255,255,255,0.9)":"#555", lineHeight:1.8, flex:1 }}>制作の舞台裏や完成作品を毎日更新。和の美意識を大切にしたビジュアルをお届けします。</p>
                <div style={{ marginTop:"1.2rem", display:"flex", alignItems:"center", gap:"0.4rem", color:hoveredSns==="ig"?"#fff":C.accent, fontSize:"0.82rem", letterSpacing:"0.1em" }}>フォローする <IconExternalLink size={13} /></div>
              </div>
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHoveredSns("x")} onMouseLeave={() => setHoveredSns(null)} style={{ textDecoration:"none", display:"block" }}>
              <div style={{ background:hoveredSns==="x"?"#000":C.white, border:`2px solid ${hoveredSns==="x"?"#000":C.border}`, padding:"2.5rem 2rem", transition:"all 0.3s", position:"relative", overflow:"hidden", transform:hoveredSns==="x"?"translateY(-4px)":"none", boxShadow:hoveredSns==="x"?"0 12px 32px rgba(0,0,0,0.2)":"none", height:"100%", display:"flex", flexDirection:"column" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1rem" }}>
                  <div style={{ width:52, height:52, background:hoveredSns==="x"?"rgba(255,255,255,0.15)":"#000", borderRadius:"12px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><IconTwitter color="#fff" size={26} /></div>
                  <div><div style={{ fontWeight:700, fontSize:"1.1rem", color:hoveredSns==="x"?"#fff":C.dark }}>X (Twitter)</div><div style={{ fontSize:"0.8rem", color:hoveredSns==="x"?"rgba(255,255,255,0.6)":C.textMuted }}>@yoichi_design</div></div>
                </div>
                <p style={{ fontSize:"0.88rem", color:hoveredSns==="x"?"rgba(255,255,255,0.85)":"#555", lineHeight:1.8, flex:1 }}>デザインの考え方や業界の最新情報を発信。お気軽にリプライやDMもどうぞ。</p>
                <div style={{ marginTop:"1.2rem", display:"flex", alignItems:"center", gap:"0.4rem", color:hoveredSns==="x"?"#fff":C.accent, fontSize:"0.82rem", letterSpacing:"0.1em" }}>フォローする <IconExternalLink size={13} /></div>
              </div>
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHoveredSns("tk")} onMouseLeave={() => setHoveredSns(null)} style={{ textDecoration:"none", display:"block" }}>
              <div style={{ background:hoveredSns==="tk"?"linear-gradient(135deg,#00f2ea,#ff0050)":C.white, border:`2px solid ${hoveredSns==="tk"?"transparent":C.border}`, padding:"2.5rem 2rem", transition:"all 0.3s", position:"relative", overflow:"hidden", transform:hoveredSns==="tk"?"translateY(-4px)":"none", boxShadow:hoveredSns==="tk"?"0 12px 32px rgba(255,0,80,0.25)":"none", height:"100%", display:"flex", flexDirection:"column" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1rem" }}>
                  <div style={{ width:52, height:52, background:hoveredSns==="tk"?"rgba(255,255,255,0.2)":"linear-gradient(135deg,#00f2ea,#ff0050)", borderRadius:"12px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><IconTikTok color="#fff" size={26} /></div>
                  <div><div style={{ fontWeight:700, fontSize:"1.1rem", color:hoveredSns==="tk"?"#fff":C.dark }}>TikTok</div><div style={{ fontSize:"0.8rem", color:hoveredSns==="tk"?"rgba(255,255,255,0.8)":C.textMuted }}>@yoichi_design</div></div>
                </div>
                <p style={{ fontSize:"0.88rem", color:hoveredSns==="tk"?"rgba(255,255,255,0.9)":"#555", lineHeight:1.8, flex:1 }}>デザインの制作過程やビフォーアフターを動画で公開中。ぜひチェックしてください。</p>
                <div style={{ marginTop:"1.2rem", display:"flex", alignItems:"center", gap:"0.4rem", color:hoveredSns==="tk"?"#fff":C.accent, fontSize:"0.82rem", letterSpacing:"0.1em" }}>フォローする <IconExternalLink size={13} /></div>
              </div>
            </a>
          </div>
        </div>
      </section>

      </>}
      {!isPhilosophy && <section id="contact" style={{ padding:"5rem 1.5rem", background:C.white, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(to right,transparent,${C.accent}55,transparent)` }} />
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1 }}>
          <HomeHeading en="CONTACT" ja={contactTitle} />
          <p style={{ textAlign:"center", color:"#555", maxWidth:600, margin:"0 auto 3rem", lineHeight:1.9 }}>{contactIntro}</p>
          <div className="contact-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3rem", alignItems:"start" }}>
            <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem" }}>
              <ContactCard icon={IconMail} title="メールアドレス"><a href="mailto:yoichi08107@gmail.com" style={{ color:"#555", textDecoration:"none", fontSize:"0.95rem", fontFamily:"'Helvetica Neue',Arial,sans-serif", letterSpacing:"0.03em" }}>yoichi08107@gmail.com</a></ContactCard>
              <ContactCard icon={IconPhone} title="代表携帯"><a href="tel:080-1360-7951" style={{ color:"#555", textDecoration:"none", fontSize:"0.95rem", fontFamily:"'Helvetica Neue',Arial,sans-serif", letterSpacing:"0.03em" }}>080-1360-7951</a></ContactCard>
              {isHome && <a href="https://line.me/" target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none", display:"block" }}>
                <div style={{ display:"flex", gap:"1rem", background:"#06C755", padding:"1.5rem", position:"relative", overflow:"hidden", transition:"all 0.2s", cursor:"pointer" }}
                  onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 6px 20px rgba(6,199,85,0.3)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
                >
                  <div style={{ width:48, height:48, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, borderRadius:"12px" }}>
                    <IconLine color="#fff" size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize:"1.1rem", marginBottom:"0.3rem", letterSpacing:"0.1em", color:"#fff" }}>公式LINE</h3>
                    <p style={{ color:"rgba(255,255,255,0.9)", fontSize:"0.88rem", lineHeight:1.6 }}>お気軽にお問い合わせ・ご相談ください</p>
                    <p style={{ color:"rgba(255,255,255,0.7)", fontSize:"0.78rem", marginTop:"0.3rem" }}>友だち追加で簡単にやり取りできます →</p>
                  </div>
                </div>
              </a>}
            </div>
            <div style={{ background:C.bg, padding:"2rem", border:`2px solid ${C.border}`, position:"relative", overflow:"hidden" }}>
              <div style={{ display:"flex", flexDirection:"column", gap:"1.2rem", position:"relative" }}>
                {isBusinessMatching && (
                  <div>
                    <label className="hm-contact-label" htmlFor="contact-inquiry">ご相談の種類</label>
                    <select id="contact-inquiry" className="hm-contact-select" value={matchingInquiry} onChange={event => setMatchingInquiry(event.target.value as MatchingInquiry)}>
                      <option value="referral">{matchingInquiryOptions.referral.label}</option>
                      <option value="partnership">{matchingInquiryOptions.partnership.label}</option>
                    </select>
                  </div>
                )}
                {[
                  { key:"name", label:"お名前 *", type:"text", ph:"山田 太郎" },
                  { key:"furigana", label:"フリガナ", type:"text", ph:"ヤマダ タロウ" },
                  { key:"company", label:isHome ? "会社名" : "会社名・店舗名", type:"text", ph:isHome ? "株式会社〇〇" : "会社名または店舗名" },
                  { key:"email", label:"メールアドレス *", type:"email", ph:"example@email.com" },
                ].map(f => (
                  <div key={f.key}><label htmlFor={`contact-${f.key}`} style={{ display:"block", marginBottom:"0.5rem", letterSpacing:"0.1em", fontSize:"0.95rem" }}>{f.label}</label><input id={`contact-${f.key}`} type={f.type} placeholder={f.ph} value={formData[f.key]} onChange={e => handleFormChange(f.key, e.target.value)} style={{ width:"100%", padding:"0.75rem 1rem", border:`2px solid ${C.border}`, background:C.white, fontSize:"0.95rem", outline:"none", boxSizing:"border-box", transition:"border-color 0.2s", fontFamily:"inherit" }} onFocus={e => e.target.style.borderColor=C.accent} onBlur={e => e.target.style.borderColor=C.border} /></div>
                ))}
                <div><label htmlFor="contact-message" style={{ display:"block", marginBottom:"0.5rem", letterSpacing:"0.1em", fontSize:"0.95rem" }}>お問い合わせ内容 *</label><textarea id="contact-message" rows={5} placeholder={isBusinessMatching ? matchingOption.placeholder : isDigitalSupport ? "所在地（市町村）と、ご相談内容をご記入ください" : "ご相談内容をご記入ください"} value={formData.message} onChange={e => handleFormChange("message", e.target.value)} style={{ width:"100%", padding:"0.75rem 1rem", border:`2px solid ${C.border}`, background:C.white, fontSize:"0.95rem", outline:"none", resize:"vertical", fontFamily:"inherit", boxSizing:"border-box", transition:"border-color 0.2s" }} onFocus={e => e.target.style.borderColor=C.accent} onBlur={e => e.target.style.borderColor=C.border} /></div>
                {formStatus==="sent" && <p role="status" style={{ color:"#16a34a", fontSize:"0.9rem", textAlign:"center", padding:"0.5rem", background:"#f0fdf4", border:"1px solid #bbf7d0" }}>送信が完了しました。お問い合わせありがとうございます。</p>}
                {formStatus==="error" && <p role="alert" style={{ color:"#dc2626", fontSize:"0.9rem", textAlign:"center", padding:"0.5rem", background:"#fef2f2", border:"1px solid #fecaca" }}>送信に失敗しました。時間をおいて再度お試しください。</p>}
                <button onClick={handleFormSubmit} disabled={formStatus==="sending"} style={{ padding:"1rem", background:formStatus==="sending"?"#aaa":C.primary, color:"#fff", border:"none", cursor:formStatus==="sending"?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"0.5rem", letterSpacing:"0.12em", fontSize:"0.95rem", fontFamily:"inherit", transition:"background 0.2s", opacity:formStatus==="sending"?0.7:1 }} onMouseEnter={e => { if(formStatus!=="sending") e.currentTarget.style.background=C.deep; }} onMouseLeave={e => { if(formStatus!=="sending") e.currentTarget.style.background=C.primary; }}><span>{formStatus==="sending"?"送信中...":"送信する"}</span>{formStatus!=="sending" && <IconArrowRight />}</button>
              </div>
            </div>
          </div>
        </div>
      </section>}

      </main>
      <footer className="hm-footer">
        <div className="hm-wrap" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"1.4rem" }}>
          <div className="hm-footer-brand">
            <YoichiMark size={44} />
            <span className="hm-footer-name">YOICHI</span>
            <span className="hm-footer-rule" />
            <span className="hm-footer-copy">想いをカタチに</span>
          </div>
          <div className="footer-links" style={{ display:"flex", gap:"1.6rem", flexWrap:"wrap", justifyContent:"center" }}>
            {[...navLinks, contactNavLink].map(link => renderNavLink(link, "hm-footer-link"))}
            <a className="hm-footer-link" href={philosophyPath} aria-current={isPhilosophy ? "page" : undefined}>企業理念</a>
          </div>
          <div style={{ display:"flex", gap:"0.8rem" }}>
            {[{ href:"https://www.instagram.com/", Icon:IconInstagram },{ href:"https://twitter.com/", Icon:IconTwitter },{ href:"https://www.tiktok.com/", Icon:IconTikTok }].map(({ href, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" style={{ width:36, height:36, background:C.primary, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon color="#fff" size={16} /></a>
            ))}
          </div>
          <p style={{ fontSize:"0.78rem", color:"#8a807a", letterSpacing:"0.12em" }}>© 令和八年 YOICHI</p>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600&display=swap');
        .hm{font-family:'Shippori Mincho','Hiragino Mincho ProN','Yu Mincho',serif;}
        .hm-wrap{max-width:1160px;margin:0 auto;padding:0 1.5rem;width:100%;}
        .hm img{display:block;}
        .hm [id]{scroll-margin-top:68px;}
        .hm-contact-label{display:block;margin-bottom:.5rem;font-size:.95rem;letter-spacing:.1em;}
        .hm-contact-select{width:100%;padding:.75rem 1rem;border:2px solid ${C.border};background:${C.white};font:inherit;}
        .hm-philosophy-link{margin-bottom:1.5rem;}

        /* ヘッダー */
        .hm-header{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(250,248,244,0.95);backdrop-filter:blur(8px);border-bottom:1px solid #ebe3d8;}
        .hm-nav{display:flex;align-items:center;justify-content:space-between;height:68px;}
        .hm-logo{display:flex;align-items:center;gap:0.6rem;cursor:pointer;}
        .hm-logo span{font-size:1.3rem;letter-spacing:0.28em;font-weight:500;}
        .hm-navlink{background:none;border:none;cursor:pointer;font-family:inherit;font-size:0.85rem;letter-spacing:0.14em;color:#5a514c;transition:color .2s;}
        .hm-navlink:hover,.hm-navlink[aria-current="page"]{color:${C.accent};}
        .hm-mobile-menu{background:#faf8f4;border-top:1px solid #e8e0d6;padding:0.5rem 1.5rem 1rem;max-height:calc(100dvh - 68px);overflow-y:auto;}
        .hm-mobile-link{display:block;width:100%;text-align:left;padding:0.85rem 0;background:none;border:0;border-bottom:1px solid #ece5db;cursor:pointer;font:inherit;font-size:0.98rem;letter-spacing:0.12em;color:${C.dark};}
        .hm-mobile-link[aria-current="page"]{color:${C.primary};}

        /* ボタン */
        .hm-btn{display:inline-flex;align-items:center;justify-content:center;gap:0.6rem;padding:0.95rem 1.7rem;font-family:inherit;font-size:0.9rem;letter-spacing:0.14em;cursor:pointer;transition:all .25s;border:1px solid ${C.primary};}
        .hm-btn-sm{padding:0.55rem 1.3rem;font-size:0.84rem;}
        .hm-btn-fill{background:${C.primary};color:#fff;}
        .hm-btn-fill:hover{background:${C.deep};border-color:${C.deep};}
        .hm-btn-line{background:transparent;color:${C.primary};}
        .hm-btn-line:hover{background:${C.primary};color:#fff;}
        .hm-btn-white{background:#fff;color:${C.primary};border-color:#fff;padding:1rem 2.4rem;}
        .hm-btn-white:hover{background:#f5eee8;}

        /* ヒーロー */
        .hm-hero{position:relative;overflow:hidden;background:#efe3d7;padding:68px 0 0;}
        .hm-hero-pattern{position:absolute;left:0;top:0;width:340px;height:100%;color:${C.primary};opacity:0.18;pointer-events:none;-webkit-mask-image:linear-gradient(to right,#000,transparent);mask-image:linear-gradient(to right,#000,transparent);}
        .hm-hero-grid{position:static;display:flex;align-items:center;min-height:600px;padding-top:3.5rem;padding-bottom:3.5rem;}
        .hm-hero-text{position:relative;z-index:2;max-width:520px;}
        .hm-eyebrow{display:flex;align-items:center;gap:1rem;font-size:0.7rem;letter-spacing:0.3em;color:#9a8f88;margin-bottom:1.1rem;}
        .hm-eyebrow span{display:block;width:48px;height:1px;background:#b9aea6;}
        .hm-hero-kicker{font-size:1.2rem;letter-spacing:0.18em;color:${C.dark};margin-bottom:0.6rem;}
        .hm-hero-title{font-size:clamp(2.1rem,4.3vw,3.7rem);white-space:nowrap;font-weight:500;letter-spacing:0.04em;line-height:1.3;color:#2b2422;margin-bottom:1rem;}
        .hm-hero-lead{font-size:clamp(1.05rem,1.7vw,1.25rem);letter-spacing:.065em;line-height:1.75;max-width:29rem;color:#3d3533;margin-bottom:2.4rem;}
        .hm-hero-btns{display:flex;flex-wrap:wrap;gap:1rem;}
        .hm-hero-visual{position:absolute;top:68px;right:0;bottom:0;width:74%;z-index:1;pointer-events:none;}
        .hm-hero-visual img{width:100%;height:100%;object-fit:cover;object-position:right center;-webkit-mask-image:linear-gradient(to right,transparent 0%,#000 28%);mask-image:linear-gradient(to right,transparent 0%,#000 28%);}

        /* 見出し */
        .hm-section{padding:5rem 0;background:#faf8f4;}
        .hm-section-tight{padding-top:1rem;}
        .hm-head{margin-bottom:2.2rem;}
        .hm-en{font-size:0.68rem;letter-spacing:0.3em;color:${C.accent};margin-bottom:0.35rem;}
        .hm-h2{font-size:clamp(1.7rem,3vw,2.2rem);font-weight:500;letter-spacing:0.12em;color:#2b2422;line-height:1.4;}
        .hm-h3{font-size:clamp(1.4rem,2.4vw,1.8rem);font-weight:500;letter-spacing:0.12em;color:#2b2422;margin:3.5rem 0 1.6rem;}
        .hm-note{text-align:center;color:#857a74;font-size:0.85rem;letter-spacing:0.08em;margin-top:2rem;}

        /* サービス */
        .hm-svc-grid{display:grid;grid-template-columns:repeat(${Math.min(3, serviceCards.length)},minmax(0,1fr));gap:1.4rem;}
        .hm-svc{display:grid;grid-template-rows:auto 1fr;min-width:0;background:#fff;border:1px solid #ece4d9;cursor:pointer;transition:box-shadow .3s,transform .3s;}
        .hm-service-links{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:1.4rem;}
        .hm-service-links .hm-svc{grid-template-columns:minmax(0,2fr) minmax(0,3fr);grid-template-rows:1fr;}
        .hm-service-links .hm-svc-img{min-height:11rem;aspect-ratio:auto;}
        .hm-svc:hover{box-shadow:0 14px 34px rgba(60,40,30,0.1);transform:translateY(-3px);}
        .hm-svc-img{position:relative;overflow:hidden;aspect-ratio:16/10;background:#f1ebe3;}
        .hm-svc-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s;}
        
        .hm-svc-body{padding:1.5rem 1.4rem;display:flex;flex-direction:column;}
        .hm-svc-body h3{font-size:1.12rem;font-weight:500;letter-spacing:0.08em;color:#2b2422;margin-bottom:0.45rem;}
        .hm-svc-tags{font-size:0.8rem;color:#7a706a;letter-spacing:0.08em;margin-bottom:0.9rem;}
        .hm-svc-tags button{background:none;border:none;padding:0;font:inherit;color:inherit;cursor:pointer;border-bottom:1px solid transparent;}
        .hm-svc-tags button:hover{color:${C.accent};border-bottom-color:${C.accent};}
        .hm-svc-desc{font-size:.95rem;line-height:1.8;color:#5a514c;margin-bottom:1.1rem;flex:1;}
        .hm-svc-more{align-self:flex-start;background:none;border:0;cursor:pointer;text-decoration:underline;text-underline-offset:.22em;}
        .hm-more{display:inline-flex;align-items:center;gap:0.6rem;font-size:0.82rem;letter-spacing:0.14em;color:${C.primary};}

        /* サンプル */
        .hm-sample-grid{display:grid;grid-template-columns:repeat(${Math.min(3, sampleCards.length)},minmax(0,1fr));gap:1.4rem;}
        .hm-sample{display:block;width:100%;text-align:left;background:none;border:0;cursor:pointer;}
        .hm-sample-img{display:block;position:relative;aspect-ratio:16/10;overflow:hidden;background:#f1ebe3;}
        .hm-sample-img img{width:100%;height:100%;object-fit:cover;transition:transform .6s;}
        .hm-sample:hover .hm-sample-img img{transform:scale(1.04);}
        .hm-sample-foot{display:flex;align-items:center;justify-content:space-between;padding:0.9rem 0.1rem;font-size:1rem;letter-spacing:0.14em;color:#2b2422;}
        .hm-long-arrow{position:relative;display:inline-block;width:34px;height:1px;background:${C.primary};transition:width .3s;}
        .hm-long-arrow::after{content:"";position:absolute;right:0;top:-3px;width:8px;height:1px;background:${C.primary};transform:rotate(35deg);transform-origin:right;}
        .hm-sample:hover .hm-long-arrow,.hm-brand:hover .hm-long-arrow{width:46px;}

        /* FOCUS */
        .hm-brand{position:relative;cursor:pointer;background:linear-gradient(100deg,#f4f0ea 0%,#ece7e0 100%);border-top:1px solid #e6ded3;border-bottom:1px solid #e6ded3;overflow:hidden;}
        .hm-brand-grid{position:static;display:flex;align-items:center;min-height:380px;padding-top:3rem;padding-bottom:3rem;}
        .hm-brand-text{position:relative;z-index:2;max-width:440px;}
        .hm-brand-label{font-size:0.9rem;letter-spacing:0.22em;color:#5a514c;margin-bottom:1.2rem;}
        .hm-brand-logo{width:min(300px,80%);margin-left:-18px;height:auto;margin-bottom:0.9rem;}
        .hm-brand-tagline{font-family:'Helvetica Neue',Arial,sans-serif;font-weight:300;font-size:0.95rem;letter-spacing:0.14em;color:#444;margin-bottom:0.5rem;}
        .hm-brand-copy{font-size:1rem;letter-spacing:0.12em;color:#3d3533;margin-bottom:1.4rem;}
        .hm-brand-visual{position:absolute;top:0;right:0;bottom:0;width:64%;z-index:1;}
        .hm-brand-visual img{width:100%;height:100%;object-fit:cover;object-position:center 45%;-webkit-mask-image:linear-gradient(to right,transparent 0%,#000 30%);mask-image:linear-gradient(to right,transparent 0%,#000 30%);}

        /* 料金・流れ */
        .hm-info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;}
        .hm-info{display:flex;align-items:center;gap:1.2rem;background:#fff;border:1px solid #ece4d9;padding:1.4rem 1.6rem;}
        .hm-info-icon{color:${C.primary};flex-shrink:0;display:flex;}
        .hm-info-title{font-size:1rem;letter-spacing:0.12em;color:#2b2422;margin-bottom:0.2rem;}
        .hm-info-text{font-size:0.84rem;color:#6f6660;letter-spacing:0.06em;}
        .hm-flow-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.4rem;}
        .hm-flow-head{position:relative;display:flex;align-items:center;gap:0.8rem;margin-bottom:0.8rem;}
        .hm-flow-no{width:50px;height:50px;border-radius:50%;background:#fff;border:1px solid #eadfd3;display:flex;align-items:center;justify-content:center;color:${C.accent};font-size:1.15rem;flex-shrink:0;box-shadow:0 4px 12px rgba(139,79,71,0.08);}
        .hm-flow-title{font-size:1.02rem;letter-spacing:0.1em;color:#2b2422;white-space:nowrap;}
        .hm-flow-line{flex:1;height:1px;background:#d9cfc3;min-width:16px;}
        .hm-flow-desc{font-size:0.8rem;line-height:1.9;color:#6f6660;padding-left:62px;}

        /* CTA */
        .hm-cta{position:relative;overflow:hidden;background:${C.primary};text-align:center;padding:3.6rem 1.5rem;}
        .hm-cta-pattern{position:absolute;inset:0;color:#fff;opacity:0.12;pointer-events:none;}
        .hm-cta-title{font-size:clamp(1.3rem,2.8vw,1.9rem);color:#fff;letter-spacing:0.14em;margin-bottom:0.6rem;font-weight:500;}
        .hm-cta-sub{font-size:0.9rem;color:rgba(255,255,255,0.85);letter-spacing:0.12em;margin-bottom:1.8rem;}

        /* フッター */
        .hm-footer{background:#faf8f4;border-top:1px solid #ebe3d8;padding:3rem 0 2.4rem;}
        .hm-footer-brand{display:flex;align-items:center;gap:0.9rem;flex-wrap:wrap;justify-content:center;}
        .hm-footer-name{font-size:1.25rem;letter-spacing:0.3em;}
        .hm-footer-rule{width:40px;height:1px;background:#b9aea6;}
        .hm-footer-copy{font-size:0.88rem;letter-spacing:0.16em;color:#5a514c;}
        .hm-footer-link{background:none;border:none;cursor:pointer;font-family:inherit;font-size:0.82rem;letter-spacing:0.12em;color:#7a706a;}
        .hm-footer-link:hover,.hm-footer-link[aria-current="page"]{color:${C.accent};}

        @media(max-width:1100px){
          .hm-hero-grid{flex-direction:column;align-items:stretch;min-height:0;padding-top:2.5rem;padding-bottom:0;}
          .hm-hero-text{max-width:none;}
          .hm-hero{background:linear-gradient(180deg,#f3e9df 0%,#efe3d7 100%);}
          .hm-hero-visual{position:relative;top:auto;right:auto;bottom:auto;left:auto;width:auto;height:auto;margin:0.5rem -1.5rem 0;}
          .hm-hero-visual img{height:auto;aspect-ratio:1672/941;object-position:center;-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 18%,#000 88%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0%,#000 18%,#000 88%,transparent 100%);}
        }
        @media(max-width:960px){
          .hm-brand-grid{flex-direction:column;align-items:stretch;padding-bottom:0;}
          .hm-brand-text{max-width:none;}
          .hm-brand-visual{position:relative;width:auto;margin:1.5rem -1.5rem 0;}
          .hm-brand-visual img{height:auto;aspect-ratio:1672/941;-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 20%);mask-image:linear-gradient(to bottom,transparent 0%,#000 20%);}
          .hm-flow-grid{grid-template-columns:1fr 1fr;row-gap:2rem;}
          .hm-flow-line{display:none;}
        }
        @media(max-width:768px){
          .hm-hero-title{font-size:clamp(1.75rem,8vw,2.75rem);white-space:normal;}
          .hm-section{padding:3.5rem 0;}
          .hm-section-tight{padding-top:0.5rem;}
          .hm-svc-grid,.hm-service-links .hm-svc{grid-template-columns:1fr;}
          .hm-service-links .hm-svc-img{aspect-ratio:16/10;}
          .hm-svc-body{padding:1.1rem 1rem;}
          .hm-svc-body h3{font-size:1rem;}
          .hm-sample-grid{grid-template-columns:1fr;gap:1rem;}
          .hm-info-grid{grid-template-columns:1fr;gap:0.8rem;}
          .hm-flow-grid{grid-template-columns:1fr;row-gap:1.2rem;}
          .hm-cta-title{font-size:1.12rem;letter-spacing:0.06em;}
          .hm-cta-sub{font-size:0.82rem;}
        }
        html{scroll-behavior:smooth;}
        *{box-sizing:border-box;margin:0;padding:0;}
        ::placeholder{color:#aaa;}
        body{overflow-x:hidden;}

        @keyframes fadeInUp{
          from{opacity:0;transform:translateY(30px);}
          to{opacity:1;transform:translateY(0);}
        }
        @keyframes fadeIn{
          from{opacity:0;}
          to{opacity:1;}
        }
        @keyframes slideInLeft{
          from{opacity:0;transform:translateX(-30px);}
          to{opacity:1;transform:translateX(0);}
        }
        .page-animate{animation:fadeIn 0.5s ease-out;}
        .page-animate .anim-item{animation:fadeInUp 0.6s ease-out both;}
        .page-animate .anim-item:nth-child(1){animation-delay:0.1s;}
        .page-animate .anim-item:nth-child(2){animation-delay:0.2s;}
        .page-animate .anim-item:nth-child(3){animation-delay:0.3s;}
        .page-animate .anim-item:nth-child(4){animation-delay:0.4s;}
        .page-animate .anim-item:nth-child(5){animation-delay:0.5s;}
        .page-animate .anim-item:nth-child(6){animation-delay:0.6s;}
        .page-animate .anim-item:nth-child(7){animation-delay:0.7s;}
        .page-animate .anim-item:nth-child(8){animation-delay:0.8s;}
        .page-animate .anim-item:nth-child(9){animation-delay:0.9s;}
        .page-animate .anim-item:nth-child(10){animation-delay:1.0s;}
        .nav-desktop{display:flex;align-items:center;gap:clamp(0.9rem,2vw,1.8rem);white-space:nowrap;}
        .nav-hamburger{display:none!important;}
        @media(max-width:940px){
          .nav-desktop{display:none!important;}
          .nav-hamburger{display:flex!important;}
        }
        @media(max-width:768px){
          .hero-lockup{flex-direction:column!important;align-items:flex-start!important;gap:1rem!important;}
          .section-inner{padding:3rem 1rem!important;}
          .about-grid{grid-template-columns:1fr!important;gap:2rem!important;}
          .philosophy-row{flex-direction:column!important;align-items:flex-start!important;gap:0.2rem!important;}
          .philosophy-sep{display:none!important;}
          .contact-grid{grid-template-columns:1fr!important;gap:2rem!important;}
          .flow-branch{gap:0.8rem!important;padding:0!important;}
          .flow-branch p{font-size:0.75rem!important;}
          .flow-step{max-width:100%!important;padding:1rem 0.8rem!important;}
          .flow-step-wide{max-width:100%!important;padding:1rem 0.8rem!important;}
          .flow-step h4{font-size:0.95rem!important;}
          .flow-step p{font-size:0.75rem!important;}
          .cta-group{flex-direction:column!important;}
          .cta-group button{width:100%!important;justify-content:center!important;}
          .sns-grid{max-width:100%!important;grid-template-columns:1fr!important;}
          .origin-card{padding:2rem 1.5rem 2rem 2rem!important;}
          .distance-box{flex-direction:column!important;gap:0.75rem!important;}
          .distance-divider{width:100%!important;height:1px!important;}
          .summary-box{padding:2rem 1.2rem!important;}
          .letter-grid{grid-template-columns:1fr!important;}
          .works-grid{grid-template-columns:1fr!important;}
          .services-grid{grid-template-columns:1fr!important;}
          
          .footer-links{gap:1rem!important;}
        }
        @media(max-width:480px){
          .origin-card{padding:1.5rem 1rem 1.5rem 1.5rem!important;}
          .origin-heading{font-size:1.1rem!important;}
          .letter-card{padding:1.5rem!important;}
          .flow-step{padding:0.8rem 0.6rem!important;}
          .flow-step h4{font-size:0.85rem!important;}
          .flow-branch p{font-size:0.7rem!important;}
        }
      `}</style>
    </div>
  );
}
