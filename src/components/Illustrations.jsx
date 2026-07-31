import { useLanguage } from '../LanguageContext';

export default function Illustrations() {
  const { t } = useLanguage();

  return (
    <section className="section" id="illustrations">
      <div className="container illustrations-body reveal">
        <span className="section-label"><span className="chapter-num">IV</span>{t.illustrations_label}</span>
        <h2 className="section-title">{t.illustrations_title}</h2>
        <p className="section-text illustrations-text">{t.illustrations_text}</p>
        <a href="https://www.instagram.com/e_strange_art" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          {t.illustrations_btn}
        </a>
      </div>
    </section>
  );
}
