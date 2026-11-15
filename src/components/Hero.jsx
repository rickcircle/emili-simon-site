import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-content">
        <h1 className="hero-title" id="hero-title">{t.hero_title}</h1>
        <p className="hero-author">Emili Simon</p>
        <p className="hero-sub">{t.hero_sub}</p>
        <div className="hero-buttons">
          <a href="#writing" className="btn btn-primary">{t.hero_btn1}</a>
          <a href="#teaching" className="btn btn-outline hero-lessons">{t.hero_btn2}</a>
        </div>
      </div>
    </section>
  );
}
