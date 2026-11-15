import { useLanguage } from '../LanguageContext';

export default function Teaching() {
  const { t } = useLanguage();

  return (
    <section className="section teaching-section" id="teaching">
      <div className="container teaching-grid">
        <div className="teaching-body">
          <h2 className="section-title">{t.teaching_title}</h2>
          <ul className="teaching-languages" aria-label={t.language}>
            {t.teaching_languages.map((language) => <li key={language}>{language}</li>)}
          </ul>
          <p className="section-text">{t.teaching_intro}</p>
          <ul className="teaching-formats">
            <li>{t.teaching_individual}</li>
            <li>{t.teaching_group}</li>
          </ul>
          <a href="#contact" className="btn btn-primary">{t.teaching_btn}</a>
        </div>
        <div className="teaching-photo">
          <img src="/images/teaching-photo.jpg" alt={t.teaching_alt} width="1200" height="900" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
