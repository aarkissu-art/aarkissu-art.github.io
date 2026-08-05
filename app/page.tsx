"use client";

import { FormEvent, useState } from "react";

type Language = "zh" | "en";

const products = [
  {
    id: "01",
    name: { zh: "吻线斜肩背心", en: "Kissline Asym Tank" },
    pieces: { zh: "内置胸垫 · 双肩带斜线 · 弧形收腰", en: "Built-in bra · Double diagonal strap · Curved waist" },
    color: { zh: "燕麦奶油", en: "Oat Cream" },
    price: "¥229",
    image: "/product-kissline-tank.png",
  },
  {
    id: "02",
    name: { zh: "云弧微喇裤", en: "CloudArc Micro-Flare" },
    pieces: { zh: "无前裆线 · 高腰弧线 · 新月脚口", en: "Clean front · Sculpted high waist · Crescent hem" },
    color: { zh: "柔雾白", en: "Soft Mist" },
    price: "¥299",
    image: "/product-cloudarc-pant.png",
  },
  {
    id: "03",
    name: { zh: "花瓣环绕裙裤", en: "Petal Loop Skort" },
    pieces: { zh: "双层花瓣弧线 · 隐形安全裤 · V形后腰", en: "Double petal wrap · Hidden shorts · V-back waist" },
    color: { zh: "燕麦灰", en: "Oat Ash" },
    price: "¥269",
    image: "/product-petal-loop-skort.png",
  },
  {
    id: "04",
    name: { zh: "舒弧七分裤", en: "EasyCurve Capri" },
    pieces: { zh: "无前裆线 · 弧形侧片 · 新月开衩", en: "Clean front · Curved side panel · Crescent split" },
    color: { zh: "云灰", en: "Cloud Grey" },
    price: "¥239",
    image: "/product-easycurve-capri.png",
  },
];

const copy = {
  zh: {
    announcement: "SOFT MOTION 01 · 首发候选款开放共创",
    nav: ["品牌故事", "候选款", "穿着哲学"],
    cta: "加入首批体验",
    eyebrow: "FEMININE MOVEMENTWEAR / 女生设计感轻运动服",
    heroA: "A kiss to yourself.",
    heroB: "给自己一个吻。",
    intro: "柔软如吻，鲜明如你。不为取悦谁，只为穿成自己喜欢的样子。为行动而生，也为漂亮地生活。",
    primary: "看看首发候选",
    secondary: "认识 AARKISSU",
    imageNote: "A KISS TO YOURSELF / CAMPAIGN 01",
    imageCaption: "为行动而生，\n也为漂亮地生活。",
    ticker: ["SOFT SUPPORT 柔软支撑", "STUDIO TO STREET 练完直接出门", "FEMININE, NOT FRAGILE 女性化，不脆弱", "DESIGNED AROUND REAL BODIES 为真实身体而设计"],
    philosophyKicker: "AARKISSU 穿着哲学 · SOFT LIKE A KISS. BOLD LIKE YOU.",
    philosophyTitle: "比瑜伽服更像时装，\n比日常女装更舒服。",
    philosophyBody: "我们从真实女生的日常出发：周末普拉提、下楼买花、赶一班高铁，或只是想在咖啡馆坐一下午。轻支撑、修饰轮廓、不过度紧绷——让好看不再需要忍耐。",
    principles: [
      ["01", "柔软的结构", "内置胸垫、提高腋下包裹与不易上卷的下摆，把支撑藏进自然线条里。"],
      ["02", "为出门而设计", "不尴尬的前裆、可防走光的裙裤、低饱和独家色，运动之后不必换衣服。"],
      ["03", "女性化，不讨好", "斜肩、弧线、露背与微喇，呈现身体的力量，也保留柔软与一点点玩心。"],
    ],
    collectionKicker: "AARKISSU SOFT MOTION 01",
    collectionTitle: "第一批，不做很多。\n只做真正想反复穿的。",
    collectionBody: "这是四个候选方向，还不是最终大货。点亮你最想试穿的一款，你的选择会参与决定 AARKISSU 的第一件衣服。",
    vote: "想试穿",
    voted: "已加入我的首选",
    concept: "概念价格",
    detailsKicker: "从试穿问题开始设计",
    detailsTitle: "舒服不是感觉，\n是每一厘米都有原因。",
    detailsBody: "我们会让不同身材的女生真实试穿，再决定肩带宽度、腋下高度、裙裤长度和腰头松紧。第一版可以不完美，但每一次修改都应该有证据。",
    specs: [
      ["4-WAY", "四面弹哑光面料", "柔软回弹，不追求塑料般的紧绷感。"],
      ["0", "尴尬前裆线", "干净的正面结构，让你更自在地走出门。"],
      ["3×", "不同身材试穿", "同一尺码也会被不同身体认真验证。"],
      ["S—L", "首发精简尺码", "先把有限尺码做准，再逐步扩展。"],
    ],
    quote: "“我想做的不是一套拍照好看的瑜伽服，而是一套女生穿过之后，会想洗完再穿的衣服。”",
    quoteBy: "AARKISSU 主理人手记 / FOUNDER’S NOTE",
    joinKicker: "BE THE FIRST TO MOVE",
    joinTitle: "成为最早穿上\nAARKISSU 的女生。",
    joinBody: "加入首批体验名单，优先收到试穿招募、打样进度与首发预订。我们不会频繁打扰你。",
    email: "你的邮箱 / Email",
    joinButton: "加入体验名单",
    success: "欢迎来到 AARKISSU。第一封试穿邀请会优先发给你。",
    footerLine: "A KISS TO YOURSELF.",
    status: "杭州 · 正在筹备中",
  },
  en: {
    announcement: "SOFT MOTION 01 · VOTE FOR OUR FIRST EDITION",
    nav: ["About", "Candidates", "How we design"],
    cta: "Join first wear",
    eyebrow: "FEMININE MOVEMENTWEAR / MADE FOR LIFE IN MOTION",
    heroA: "A kiss to yourself.",
    heroB: "Soft like a kiss. Bold like you.",
    intro: "Not to please anyone else, but to dress in a way that feels like you. Made to move, styled to live.",
    primary: "Meet the candidates",
    secondary: "Why AARKISSU",
    imageNote: "A KISS TO YOURSELF / CAMPAIGN 01",
    imageCaption: "Made to move,\nstyled to live.",
    ticker: ["SOFT SUPPORT", "STUDIO TO STREET", "FEMININE, NOT FRAGILE", "DESIGNED AROUND REAL BODIES"],
    philosophyKicker: "THE AARKISSU IDEA · SOFT LIKE A KISS. BOLD LIKE YOU.",
    philosophyTitle: "More fashion than activewear.\nMore comfortable than everyday clothes.",
    philosophyBody: "Designed around a real woman’s day: a weekend Pilates class, buying flowers downstairs, catching a train, or settling into a café. Soft support, thoughtful lines, never over-compressed — looking good should not feel like endurance.",
    principles: [
      ["01", "Soft structure", "Built-in cups, higher side coverage and stay-put hems hide support inside clean, natural lines."],
      ["02", "Made to leave the studio", "No awkward front seams, anti-flash skorts and quiet exclusive colors — no outfit change required."],
      ["03", "Feminine, not fragile", "Asymmetry, open backs, curves and subtle flares hold softness and strength in the same silhouette."],
    ],
    collectionKicker: "AARKISSU SOFT MOTION 01",
    collectionTitle: "Not many pieces.\nOnly the ones you will reach for again.",
    collectionBody: "These are four early directions, not final production. Heart the one you would genuinely wear — your choice will help decide AARKISSU’s first piece.",
    vote: "I’d wear this",
    voted: "On my shortlist",
    concept: "Concept price",
    detailsKicker: "DESIGNED FROM FIT PROBLEMS",
    detailsTitle: "Comfort is not vague.\nEvery centimetre has a reason.",
    detailsBody: "Different bodies will test every sample before we settle the strap width, side coverage, skort length and waistband tension. The first sample can be imperfect. Every revision should have evidence.",
    specs: [
      ["4-WAY", "Matte four-way stretch", "Soft recovery without the plastic feel of hard compression."],
      ["0", "Awkward front seams", "A clean front construction for an easier studio-to-street move."],
      ["3×", "Body types per sample", "The same size will be tested on meaningfully different bodies."],
      ["S—L", "Focused first sizing", "Make a small range accurate, then expand with real fit data."],
    ],
    quote: "“I do not want to make activewear that only looks good in a photo. I want to make the set she washes — and immediately wants to wear again.”",
    quoteBy: "AARKISSU FOUNDER’S NOTE / HANGZHOU",
    joinKicker: "BE THE FIRST TO MOVE",
    joinTitle: "Be among the first\nto wear AARKISSU.",
    joinBody: "Join the first-wear list for fit-test invitations, sample notes and first-edition preorders. We will only write when there is something worth sharing.",
    email: "Your email",
    joinButton: "Join the list",
    success: "Welcome to AARKISSU. You’ll be first in line for our fit-test invitation.",
    footerLine: "A KISS TO YOURSELF.",
    status: "HANGZHOU · IN DEVELOPMENT",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("zh");
  const [votes, setVotes] = useState<number[]>([]);
  const [joined, setJoined] = useState(false);
  const t = copy[lang];

  const toggleVote = (index: number) => {
    setVotes((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  const handleJoin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setJoined(true);
  };

  return (
    <main>
      <div className="announcement">{t.announcement}</div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="AARKISSU home">AARKISSU</a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="/about">{t.nav[0]}</a>
          <a href="#collection">{t.nav[1]}</a>
          <a href="#details">{t.nav[2]}</a>
        </nav>
        <div className="nav-actions">
          <button
            className="language-toggle"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
          >
            <span className={lang === "zh" ? "active" : ""}>中</span>
            <span>/</span>
            <span className={lang === "en" ? "active" : ""}>EN</span>
          </button>
          <a className="nav-cta" href="#join">{t.cta}</a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <div className="hero-brand">AARKISSU</div>
          <h1><span>{t.heroA}</span><em>{t.heroB}</em></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#collection">{t.primary}<span>↘</span></a>
            <a className="text-link" href="/about">{t.secondary}<span>→</span></a>
          </div>
        </div>
        <div className="hero-visual">
          <img src="/hero-a-kiss.png" alt={lang === "zh" ? "AARKISSU 女生穿着象牙白斜肩上衣与花瓣裙裤" : "A woman wearing an ivory AARKISSU asymmetric top and petal skort"} />
          <div className="image-note">{t.imageNote}</div>
          <p className="image-caption">{t.imageCaption}</p>
          <span className="hero-stamp">01<br /><small>FIRST<br />MOTION</small></span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...t.ticker, ...t.ticker].map((item, index) => <span key={`${item}-${index}`}>{item}<b>✦</b></span>)}
        </div>
      </div>

      <section className="philosophy section" id="philosophy">
        <div className="section-label">01 / {t.philosophyKicker}</div>
        <div className="philosophy-grid">
          <h2>{t.philosophyTitle}</h2>
          <div className="philosophy-copy">
            <p>{t.philosophyBody}</p>
            <div className="principle-list">
              {t.principles.map(([number, title, body]) => (
                <article className="principle" key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{body}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="collection section" id="collection">
        <div className="collection-head">
          <div>
            <div className="section-label light">02 / {t.collectionKicker}</div>
            <h2>{t.collectionTitle}</h2>
          </div>
          <p>{t.collectionBody}</p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => {
            const selected = votes.includes(index);
            return (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={`${product.name[lang]} — ${product.color[lang]}`}
                  />
                  <span className="product-number">{product.id}</span>
                  <button
                    className={`heart ${selected ? "selected" : ""}`}
                    onClick={() => toggleVote(index)}
                    aria-label={`${selected ? t.voted : t.vote}: ${product.name[lang]}`}
                    aria-pressed={selected}
                  >{selected ? "♥" : "♡"}</button>
                </div>
                <div className="product-info">
                  <div className="product-title-row">
                    <h3>{product.name[lang]}</h3>
                    <span>{product.color[lang]}</span>
                  </div>
                  <p>{product.pieces[lang]}</p>
                  <div className="product-meta"><span>{t.concept}</span><strong>{product.price}</strong></div>
                  <button className={`vote-button ${selected ? "selected" : ""}`} onClick={() => toggleVote(index)}>
                    {selected ? t.voted : t.vote}<span>{selected ? "♥" : "＋"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="details section" id="details">
        <div className="details-top">
          <div>
            <div className="section-label">03 / {t.detailsKicker}</div>
            <h2>{t.detailsTitle}</h2>
          </div>
          <p>{t.detailsBody}</p>
        </div>
        <div className="spec-grid">
          {t.specs.map(([stat, title, body]) => (
            <article className="spec" key={stat}>
              <strong>{stat}</strong><h3>{title}</h3><p>{body}</p>
            </article>
          ))}
        </div>
        <div className="founder-note">
          <span className="quote-mark">“</span>
          <blockquote>{t.quote}</blockquote>
          <p>{t.quoteBy}</p>
        </div>
      </section>

      <section className="join" id="join">
        <div className="join-orb join-orb-one" />
        <div className="join-orb join-orb-two" />
        <div className="join-inner">
          <p className="eyebrow">{t.joinKicker}</p>
          <h2>{t.joinTitle}</h2>
          <p className="join-body">{t.joinBody}</p>
          {joined ? (
            <div className="success-message"><span>♥</span>{t.success}</div>
          ) : (
            <form onSubmit={handleJoin} className="join-form">
              <label className="sr-only" htmlFor="email">{t.email}</label>
              <input id="email" name="email" type="email" required placeholder={t.email} />
              <button type="submit">{t.joinButton}<span>→</span></button>
            </form>
          )}
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <a className="wordmark footer-mark" href="#top">AARKISSU</a>
          <p>{t.footerLine}</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AARKISSU</span>
          <span>{t.status}</span>
          <span>小红书 / INSTAGRAM / EMAIL</span>
        </div>
      </footer>
    </main>
  );
}
