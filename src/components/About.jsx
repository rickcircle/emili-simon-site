import { useLanguage } from '../LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <img className="about-image" src="/images/emili_main.jpeg" alt={t.gallery_glasses_portrait} width="1050" height="1400" loading="lazy" />
        <div className="about-text">
          <h2 className="section-title">{t.about_title}</h2>
          <p className="drop-cap">{t.about_text1}</p>
          <p>{t.about_text2}</p>
          <a href="#contact" className="btn btn-primary">{t.about_btn}</a>
        </div>
      </div>
      <div className="container about-credentials">
        <h3>{t.about_credentials_title}</h3>
        <ul className="credentials-list">
          {t.about_credentials.map(({ name, detail }) => (
            <li key={name}>
              <strong>{name}</strong>
              {detail && <span>{detail}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
