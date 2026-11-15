import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 className="hero-title" id="hero-title">Emili Simon</h1>
          <p className="hero-role">{t.hero_badge}</p>
          <p className="hero-sub">{t.hero_sub}</p>
          <div className="hero-buttons">
            <a href="#writing" className="btn btn-primary">{t.hero_btn1}</a>
            <a href="#teaching" className="btn btn-outline">{t.hero_btn2}</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/hero-portrait.jpg" alt={t.hero_alt} width="717" height="394" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
