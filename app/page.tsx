"use client";

import { useEffect, useState } from "react";

type Language = "zh" | "en";

const products = [
  {
    id: "01",
    name: { zh: "吻线斜肩背心", en: "Kissline Asym Tank" },
    pieces: { zh: "内置胸垫 · 双肩带斜线 · 弧形收腰", en: "Built-in bra · Double diagonal strap · Curved waist" },
    description: { zh: "轻支撑藏进不对称线条里，单穿利落，叠穿也保留肩颈的轻盈感。", en: "Soft support is hidden inside an asymmetric line that feels polished alone or layered." },
    color: { zh: "燕麦奶油", en: "Oat Cream" },
    price: "¥229",
    image: "/product-kissline-tank.png",
    swatches: ["#ece2d1", "#a89d92", "#6f5b4f", "#b9cbd3"],
  },
  {
    id: "02",
    name: { zh: "云弧微喇裤", en: "CloudArc Micro-Flare" },
    pieces: { zh: "无前裆线 · 高腰弧线 · 新月脚口", en: "Clean front · Sculpted high waist · Crescent hem" },
    description: { zh: "干净前片与柔和微喇修饰腿型，从通勤到晚餐都不需要换下。", en: "A clean front and subtle flare lengthen the line from commute through dinner." },
    color: { zh: "柔雾白", en: "Soft Mist" },
    price: "¥299",
    image: "/product-cloudarc-pant.png",
    swatches: ["#ede4d5", "#aaa59f", "#7f6756", "#aebfca"],
  },
  {
    id: "03",
    name: { zh: "花瓣环绕裙裤", en: "Petal Loop Skort" },
    pieces: { zh: "双层花瓣弧线 · 隐形安全裤 · V形后腰", en: "Double petal wrap · Hidden shorts · V-back waist" },
    description: { zh: "花瓣式裙片与内置安全裤，让轻盈的裙装轮廓也能自在行动。", en: "Petal layers and hidden shorts keep a feminine silhouette ready to move." },
    color: { zh: "燕麦灰", en: "Oat Ash" },
    price: "¥269",
    image: "/product-petal-loop-skort.png",
    swatches: ["#e8ddca", "#b6ada3", "#806654", "#adbfca"],
  },
  {
    id: "04",
    name: { zh: "舒弧七分裤", en: "EasyCurve Capri" },
    pieces: { zh: "无前裆线 · 弧形侧片 · 新月开衩", en: "Clean front · Curved side panel · Crescent split" },
    description: { zh: "利落七分长度与弧形侧片，轻松连接运动、街头与城市日常。", en: "A clean capri length and curved side panel move easily from studio to city." },
    color: { zh: "云灰", en: "Cloud Grey" },
    price: "¥239",
    image: "/product-easycurve-capri.png",
    swatches: ["#e8dfd1", "#aaa7a3", "#7b6658", "#adc2ce"],
  },
];

const scenes = [
  {
    time: "07:45",
    place: { zh: "晨间咖啡", en: "Morning café" },
    product: { zh: "吻线斜肩背心", en: "Kissline Asym Tank" },
    text: { zh: "柔软支撑与干净肩线，让早晨从容开始。", en: "Soft support and a clean shoulder line ease into the morning." },
    image: "/day-cafe.png",
  },
  {
    time: "10:30",
    place: { zh: "创意办公室", en: "Creative office" },
    product: { zh: "云弧微喇裤", en: "CloudArc Micro-Flare" },
    text: { zh: "像西裤一样利落，比通勤装更轻松。", en: "As polished as tailoring, with none of the stiffness." },
    image: "/day-office.png",
  },
  {
    time: "18:20",
    place: { zh: "城市街头", en: "City street" },
    product: { zh: "舒弧七分裤", en: "EasyCurve Capri" },
    text: { zh: "从行动到街头，轻盈轮廓自然进入生活。", en: "A light silhouette that moves naturally into the city." },
    image: "/day-street.png",
  },
  {
    time: "20:30",
    place: { zh: "晚间餐厅", en: "Dinner out" },
    product: { zh: "花瓣环绕裙裤", en: "Petal Loop Skort" },
    text: { zh: "柔软、漂亮，也足够自在地坐满一个夜晚。", en: "Soft, polished and easy enough to stay out all evening." },
    image: "/day-dinner.png",
  },
];

const copy = {
  zh: {
    announcement: "SOFT MOTION 01 · 标志系列正式呈现",
    nav: ["标志系列", "从早到晚", "设计价值", "品牌故事"],
    cta: "探索系列",
    eyebrow: "FEMININE MOVEMENTWEAR / 女性轻运动时装",
    heroA: "A kiss to yourself.",
    heroB: "悦己，自有姿态。",
    intro: "AARKISSU 为女生设计可以从清晨穿到夜晚的轻运动服。柔软贴身，修饰身形，也自然融入每一种生活场景。",
    primary: "探索标志系列",
    secondary: "认识 AARKISSU",
    imageNote: "SOFT MOTION 01 / CAMPAIGN",
    promises: [
      ["SOFT SUPPORT", "柔软支撑"],
      ["FLATTERING LINES", "修饰线条"],
      ["STUDIO TO STREET", "从行动到生活"],
      ["DESIGNED FOR EVERYDAY", "为日常而设计"],
    ],
    philosophyKicker: "THE AARKISSU POINT OF VIEW",
    philosophyTitle: "比运动服更像时装，\n比日常女装更自在。",
    philosophyBody: "我们把轻支撑、弹力和包裹感藏进更漂亮的轮廓里。它适合普拉提，也适合办公室、咖啡馆、旅行和一场临时决定的晚餐。",
    principles: [
      ["01", "柔软，但有结构", "内置支撑、高腰弧线与稳定下摆，让身体被轻轻承托，而不是被勒住。"],
      ["02", "修饰，而不限制", "不对称、微喇、花瓣弧线与干净前片，顺着身体创造更自在的比例。"],
      ["03", "运动之后，继续生活", "低饱和色彩与时装化剪裁，让每一件都能自然离开运动场景。"],
    ],
    collectionKicker: "THE SIGNATURE FOUR / 标志四件",
    collectionTitle: "四种轮廓，\n穿过一整天。",
    collectionBody: "一件上装、两种裤型和一件裙裤，组成 AARKISSU 的第一组标志轮廓。每一件都可以单独成立，也能自由组合。",
    productAction: "查看单品",
    seriesPrice: "系列定价",
    sizes: "尺码 S—L",
    dayKicker: "A DAY IN AARKISSU",
    dayTitle: "一身自在，\n从早到晚。",
    dayBody: "同一个女生，四种生活场景。点击时间，看看 AARKISSU 如何从晨间咖啡穿到夜晚餐厅。",
    sceneAction: "查看这一身",
    detailsKicker: "DESIGN, FELT",
    detailsTitle: "功能藏进轮廓，\n舒服不必被看见。",
    detailsBody: "真正好的轻运动服，不需要大声说明功能。支撑、弹力、包裹与安全感，都应该自然地成为漂亮的一部分。",
    specs: [
      ["SOFT", "轻柔内置支撑", "减少厚重结构，让贴身感更自然。"],
      ["CLEAN", "干净正面剪裁", "减少尴尬线条，走出门也更自在。"],
      ["4-WAY", "哑光四面弹", "柔软回弹，保留真实面料的高级质感。"],
      ["ALL DAY", "从早穿到晚", "不只服务一节运动课，而是完整的一天。"],
    ],
    founderKicker: "FOUNDED BY EMMA / 创始人 EMMA",
    founderTitle: "为行动而生，\n也为漂亮地生活。",
    founderBody: "AARKISSU 由 Emma 创立，源于一个简单想法：轻运动服不该只属于运动时刻，也应该陪女生漂亮地生活。我们不为塑造某一种标准身体，而是希望女生在每一个场景里，都能舒服地成为自己。",
    founderLink: "阅读品牌故事",
    contactKicker: "PARTNERSHIPS / 合作联系",
    contactTitle: "一起创造下一种\n漂亮的生活方式。",
    contactBody: "品牌合作、媒体与创意项目，请联系 Emma。",
    contactAction: "aarkissu@gmail.com",
    modalKicker: "AARKISSU SIGNATURE 01",
    modalColors: "系列色彩",
    modalSize: "可选尺码",
    modalContact: "咨询这件单品",
    close: "关闭",
    footerLine: "A KISS TO YOURSELF.",
    status: "HANGZHOU · FOUNDED BY EMMA",
  },
  en: {
    announcement: "SOFT MOTION 01 · THE SIGNATURE COLLECTION",
    nav: ["Signature", "All day", "Design", "Our story"],
    cta: "Explore collection",
    eyebrow: "FEMININE MOVEMENTWEAR / MADE FOR LIFE IN MOTION",
    heroA: "A kiss to yourself.",
    heroB: "Soft like a kiss. Bold like you.",
    intro: "AARKISSU makes feminine movementwear for the whole day — soft against the body, thoughtful in shape and natural in every part of life.",
    primary: "Explore the signature four",
    secondary: "Meet AARKISSU",
    imageNote: "SOFT MOTION 01 / CAMPAIGN",
    promises: [
      ["SOFT SUPPORT", "Gentle by design"],
      ["FLATTERING LINES", "Made to frame you"],
      ["STUDIO TO STREET", "Movement into life"],
      ["DESIGNED FOR EVERYDAY", "Easy, all day"],
    ],
    philosophyKicker: "THE AARKISSU POINT OF VIEW",
    philosophyTitle: "More fashion than activewear.\nMore ease than everyday clothes.",
    philosophyBody: "We hide soft support, stretch and coverage inside a more beautiful silhouette. Made for Pilates, the office, a café, a journey and the dinner you decided on at the last minute.",
    principles: [
      ["01", "Soft, with structure", "Built-in support, sculpted waists and stable hems hold the body gently — never tightly."],
      ["02", "Flattering, never limiting", "Asymmetry, subtle flares, petal curves and clean fronts create ease around the body."],
      ["03", "Life after movement", "Quiet colors and fashion-led shapes let every piece move naturally beyond the studio."],
    ],
    collectionKicker: "THE SIGNATURE FOUR",
    collectionTitle: "Four silhouettes.\nOne whole day.",
    collectionBody: "One top, two trouser shapes and one skort form AARKISSU’s first signature wardrobe. Each stands alone and styles easily together.",
    productAction: "View the piece",
    seriesPrice: "Collection price",
    sizes: "Sizes S—L",
    dayKicker: "A DAY IN AARKISSU",
    dayTitle: "One easy wardrobe,\nfrom morning to night.",
    dayBody: "One woman, four real-life settings. Choose a time and see AARKISSU move from morning coffee through dinner out.",
    sceneAction: "Explore this look",
    detailsKicker: "DESIGN, FELT",
    detailsTitle: "Function inside the line.\nComfort without the noise.",
    detailsBody: "The best movementwear does not need to announce its function. Support, stretch, coverage and confidence should feel like a natural part of looking good.",
    specs: [
      ["SOFT", "Gentle built-in support", "Less bulk, more natural ease against the body."],
      ["CLEAN", "Considered front lines", "A cleaner construction for an easier move into everyday life."],
      ["4-WAY", "Matte four-way stretch", "Soft recovery with the refined hand feel of real fabric."],
      ["ALL DAY", "Morning through evening", "Made for the whole day, not only the hour you move."],
    ],
    founderKicker: "FOUNDED BY EMMA",
    founderTitle: "Made to move,\nstyled to live.",
    founderBody: "Founded by Emma, AARKISSU began with a simple belief: movementwear should not belong only to moments of exercise. It should move through the whole day with her. We do not design toward one standard body, but toward the ease of feeling like yourself.",
    founderLink: "Read our story",
    contactKicker: "PARTNERSHIPS",
    contactTitle: "Let’s shape a more\nbeautiful way to live.",
    contactBody: "For brand partnerships, press and creative projects, contact Emma.",
    contactAction: "aarkissu@gmail.com",
    modalKicker: "AARKISSU SIGNATURE 01",
    modalColors: "Collection colors",
    modalSize: "Available sizes",
    modalContact: "Ask about this piece",
    close: "Close",
    footerLine: "A KISS TO YOURSELF.",
    status: "HANGZHOU · FOUNDED BY EMMA",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("zh");
  const [activeScene, setActiveScene] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const t = copy[lang];
  const scene = scenes[activeScene];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <main>
      <div className="announcement">{t.announcement}</div>

      <header className="site-header">
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#collection">{t.nav[0]}</a>
          <a href="#all-day">{t.nav[1]}</a>
          <a href="#details">{t.nav[2]}</a>
          <a href="/about">{t.nav[3]}</a>
        </nav>
        <a className="wordmark" href="#top" aria-label="AARKISSU home">AARKISSU</a>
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
          <a className="nav-cta" href="#collection">{t.cta}</a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-visual">
          <img src="/hero-editorial-four.png" alt={lang === "zh" ? "四位女生穿着 AARKISSU 标志系列自然相聚" : "Four women together in the AARKISSU signature collection"} />
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1><span>{t.heroA}</span><em>{t.heroB}</em></h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">{t.primary}<span>↘</span></a>
              <a className="text-link" href="/about">{t.secondary}<span>→</span></a>
            </div>
          </div>
          <div className="image-note">{t.imageNote}</div>
          <span className="hero-stamp">01<small>SOFT<br />MOTION</small></span>
        </div>
      </section>

      <section className="brand-promises" aria-label={lang === "zh" ? "品牌价值" : "Brand values"}>
        {t.promises.map(([title, body], index) => (
          <article key={title}><span>0{index + 1}</span><strong>{title}</strong><p>{body}</p></article>
        ))}
      </section>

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
            <div className="section-label">02 / {t.collectionKicker}</div>
            <h2>{t.collectionTitle}</h2>
          </div>
          <p>{t.collectionBody}</p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <button className="product-image" onClick={() => setSelectedProduct(index)} aria-label={`${t.productAction}: ${product.name[lang]}`}>
                <img src={product.image} alt={`${product.name[lang]} — ${product.color[lang]}`} />
                <span className="product-number">{product.id}</span>
                <span className="product-view">{t.productAction} ↗</span>
              </button>
              <div className="product-info">
                <div className="product-title-row">
                  <h3>{product.name[lang]}</h3>
                  <strong>{product.price}</strong>
                </div>
                <p>{product.pieces[lang]}</p>
                <div className="product-footer-row">
                  <span>{product.color[lang]}</span>
                  <span>{t.sizes}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dayflow section" id="all-day">
        <div className="dayflow-copy">
          <div className="section-label">03 / {t.dayKicker}</div>
          <h2>{t.dayTitle}</h2>
          <p>{t.dayBody}</p>
          <div className="scene-tabs" role="tablist" aria-label={t.dayKicker}>
            {scenes.map((item, index) => (
              <button
                key={item.time}
                className={activeScene === index ? "active" : ""}
                onClick={() => setActiveScene(index)}
                role="tab"
                aria-selected={activeScene === index}
              >
                <span>{item.time}</span>
                <strong>{item.place[lang]}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="scene-stage" role="tabpanel">
          <img key={scene.image} src={scene.image} alt={`${scene.place[lang]} — ${scene.product[lang]}`} />
          <div className="scene-card">
            <span>{scene.time} / {scene.place[lang]}</span>
            <h3>{scene.product[lang]}</h3>
            <p>{scene.text[lang]}</p>
            <a href="#collection">{t.sceneAction} →</a>
          </div>
        </div>
      </section>

      <section className="details section" id="details">
        <div className="details-top">
          <div>
            <div className="section-label">04 / {t.detailsKicker}</div>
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
      </section>

      <section className="founder section" id="founder">
        <div className="founder-monogram">A</div>
        <div className="founder-copy">
          <div className="section-label">05 / {t.founderKicker}</div>
          <h2>{t.founderTitle}</h2>
          <p>{t.founderBody}</p>
          <a className="text-link" href="/about">{t.founderLink}<span>→</span></a>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">{t.contactKicker}</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactBody}</p>
        <a href="mailto:aarkissu@gmail.com">{t.contactAction}<span>↗</span></a>
      </section>

      <footer>
        <div className="footer-top">
          <a className="wordmark footer-mark" href="#top">AARKISSU</a>
          <p>{t.footerLine}</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AARKISSU</span>
          <span>{t.status}</span>
          <a href="mailto:aarkissu@gmail.com">aarkissu@gmail.com</a>
        </div>
      </footer>

      {selectedProduct !== null && (
        <div className="product-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label={t.close}>×</button>
            <div className="modal-image"><img src={products[selectedProduct].image} alt={products[selectedProduct].name[lang]} /></div>
            <div className="modal-copy">
              <p className="eyebrow">{t.modalKicker}</p>
              <h2 id="product-modal-title">{products[selectedProduct].name[lang]}</h2>
              <div className="modal-price">{products[selectedProduct].price}</div>
              <p>{products[selectedProduct].description[lang]}</p>
              <dl>
                <div><dt>{t.modalColors}</dt><dd>{products[selectedProduct].color[lang]}</dd></div>
                <div><dt>{t.modalSize}</dt><dd>S · M · L</dd></div>
              </dl>
              <div className="modal-swatches">
                {products[selectedProduct].swatches.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
              </div>
              <a className="button button-dark" href={`mailto:aarkissu@gmail.com?subject=${encodeURIComponent(`AARKISSU — ${products[selectedProduct].name[lang]}`)}`}>{t.modalContact}<span>↗</span></a>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
