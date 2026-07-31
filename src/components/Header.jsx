import { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';

const NAV_IDS = ['about', 'writing', 'teaching', 'illustrations', 'quotes', 'travel', 'contact'];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  const links = [
    { href: '#about', label: t.nav_about },
    {
      href: '#writing',
      label: t.nav_writing,
      sub: [{ href: 'https://www.wattpad.com/user/thepoppymeldrum', label: t.nav_fanfiction, external: true }],
    },
    { href: '#teaching', label: t.nav_teaching },
    { href: '#illustrations', label: t.nav_illustrations },
    { href: '#quotes', label: t.nav_quotes },
    { href: '#travel', label: t.nav_travel },
    { href: '#contact', label: t.nav_contact },
  ];

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="container">
        <a href="#" className="site-logo">Emili Simon</a>

        <nav className="site-nav">
          {links.map((item) => (
            <div className="nav-item" key={item.href}>
              <a href={item.href} className={active === item.href ? 'active' : ''}>{item.label}</a>
              {item.sub && (
                <div className="nav-dropdown">
                  <div className="nav-dropdown-inner">
                    {item.sub.map((s) => (
                      <a key={s.href} href={s.href} target={s.external ? '_blank' : undefined} rel={s.external ? 'noopener noreferrer' : undefined}>
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header-right">
          <div className="lang-switcher">
            <a href="#" className={lang === 'en' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setLang('en'); }}>EN</a>
            <a href="#" className={lang === 'hu' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setLang('hu'); }}>HU</a>
          </div>
          <button className="hamburger" aria-label="Menu" onClick={() => setOpen(!open)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      <nav className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map((item) => (
          <div key={item.href}>
            <a href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
            {item.sub && item.sub.map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="mobile-sub-link"
                target={s.external ? '_blank' : undefined}
                rel={s.external ? 'noopener noreferrer' : undefined}
                onClick={() => setOpen(false)}
              >
                {s.label}
              </a>
            ))}
          </div>
        ))}
        <div className="lang-switcher lang-mobile">
          <a href="#" className={lang === 'en' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setLang('en'); }}>EN</a>
          <a href="#" className={lang === 'hu' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setLang('hu'); }}>HU</a>
        </div>
      </nav>
    </header>
  );
}
