import { useLanguage } from '../LanguageContext';

function QualificationList({ items, degrees = false }) {
  return (
    <ul className={degrees ? 'credentials-list degree-list' : 'credentials-list'}>
      {items.map(({ name, detail }) => (
        <li key={name}>
          <strong>{name}</strong>
          {detail && <span>{detail}</span>}
        </li>
      ))}
    </ul>
  );
}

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
      <section id="credentials" className="container about-credentials" aria-labelledby="credentials-title">
        <h3 id="credentials-title">{t.about_credentials_title}</h3>
        <h4>{t.about_degrees_title}</h4>
        <QualificationList items={t.about_degrees} degrees />
        <h4>{t.about_other_credentials_title}</h4>
        <QualificationList items={t.about_credentials} />
      </section>
    </section>
  );
}
