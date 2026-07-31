import { useLanguage } from '../LanguageContext';

export default function Teaching() {
  const { t } = useLanguage();

  return (
    <section className="section section-amber" id="teaching">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label"><span className="chapter-num">III</span>{t.teaching_label}</span>
          <h2 className="section-title">{t.teaching_title}</h2>
        </div>
        <div className="teaching-body reveal">
          <p className="teaching-aphorism">{t.teaching_text1}</p>
          <p className="teaching-aphorism">{t.teaching_text2}</p>
          <p className="teaching-text">{t.teaching_text3}</p>
          <p className="teaching-text">{t.teaching_text4}</p>
          <a href="#contact" className="btn btn-primary">{t.teaching_btn}</a>
          <div className="teaching-photo">
            <img src="/images/teaching-photo.jpg" alt="Emili Simon" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
