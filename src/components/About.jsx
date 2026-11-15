import { useLanguage } from '../LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <img className="about-image" src="/images/meet-emili.jpg" alt={t.about_alt} width="900" height="1200" loading="lazy" />
        <div className="about-text">
          <h2 className="section-title">{t.about_title}</h2>
          <p className="drop-cap">{t.about_text1}</p>
          <p>{t.about_text2}</p>
          <a href="#contact" className="btn btn-primary">{t.about_btn}</a>
        </div>
      </div>
    </section>
  );
}
