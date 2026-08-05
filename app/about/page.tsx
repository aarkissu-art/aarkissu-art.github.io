import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AARKISSU — A kiss to yourself",
  description: "AARKISSU，是写给自己的一个亲吻。了解我们的品牌故事与女性轻运动服理念。",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <header className="about-header">
        <a className="wordmark" href="/">AARKISSU</a>
        <a className="about-back" href="/">← BACK / 返回官网</a>
      </header>

      <section className="about-hero">
        <p className="eyebrow">ABOUT AARKISSU / 品牌故事</p>
        <h1>A kiss to yourself.<em>给自己一个吻。</em></h1>
        <div className="about-line">SOFT LIKE A KISS. BOLD LIKE YOU.</div>
      </section>

      <section className="about-story">
        <article>
          <span>EN / 01</span>
          <h2>AARKISSU is a little note of affection to yourself.</h2>
          <p>Inspired by the feeling of “a kiss to you,” it celebrates the quiet moments when a woman chooses comfort, beauty and herself.</p>
          <p>We create feminine movementwear that moves naturally with the body—from Pilates mornings to café afternoons, from travel days to everyday life.</p>
        </article>
        <article lang="zh-CN">
          <span>中文 / 02</span>
          <h2>AARKISSU，是写给自己的一个亲吻。</h2>
          <p>它来自“a kiss to you”的温柔联想，代表女生不为取悦别人，而是主动选择舒服、漂亮和自己喜欢的生活。</p>
          <p>我们设计可以跟随身体自然活动的女性轻运动服，从清晨普拉提到午后咖啡馆，从旅行途中到每一个普通日常。</p>
        </article>
      </section>

      <section className="about-manifesto">
        <p>比普通瑜伽服更像时装，<br />比普通女装更舒服。</p>
        <strong>不为取悦谁，<br />只为穿成自己喜欢的样子。</strong>
        <span>MADE TO MOVE, STYLED TO LIVE.<br />为行动而生，也为漂亮地生活。</span>
      </section>

      <section className="about-cta">
        <p>A little affection, worn every day.</p>
        <a className="button button-dark" href="/#collection">EXPLORE SOFT MOTION 01 <span>↘</span></a>
      </section>

      <footer className="about-footer">
        <a className="wordmark" href="/">AARKISSU</a>
        <span>© 2026 · HANGZHOU</span>
      </footer>
    </main>
  );
}
