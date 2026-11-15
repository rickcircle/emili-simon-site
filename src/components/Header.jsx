import { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';

const navIds = ['about', 'writing', 'teaching', 'contact'];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -79% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key !== 'Escape' || !open) return;
      setOpen(false);
      document.getElementById('menu-toggle').focus();
    }}>
      <div className="container header-inner">
        <a href="#top" className="site-logo" onClick={() => setOpen(false)}>Emili Simon</a>
        <div className="header-right">
          <div className="lang-switcher" role="group" aria-label={t.language}>
            <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button type="button" lang="hu" aria-label="Magyar" aria-pressed={lang === 'hu'} onClick={() => setLang('hu')}>HU</button>
          </div>
          <button type="button" id="menu-toggle" className="hamburger" aria-label={t.menu} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
            <span></span><span></span><span></span>
          </button>
        </div>
        <nav id="site-navigation" className={open ? 'site-nav open' : 'site-nav'} aria-label={t.navigation}>
          {navIds.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {t[`nav_${id}`]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
