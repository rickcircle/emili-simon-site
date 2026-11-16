import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';

const navItems = [
  { id: 'about' },
  { id: 'credentials' },
  { id: 'writing' },
  { id: 'fanfiction', url: 'https://www.wattpad.com/user/thepoppymeldrum' },
  { id: 'teaching' },
  { id: 'travel' },
  { id: 'academic' },
  { id: 'contact' },
];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const header = useRef(null);
  const progress = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id], main #credentials'));
    let frame = 0;

    function update() {
      frame = 0;
      const root = document.documentElement;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const scroll = Math.max(0, window.scrollY);
      const ratio = maxScroll > 0 ? Math.min(scroll / maxScroll, 1) : 0;
      const readingLine = header.current.offsetHeight + Math.min(120, window.innerHeight * 0.2);
      let current = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        current = section;
      }

      progress.current.style.transform = `scaleX(${ratio})`;
      setActive(maxScroll > 0 && maxScroll - scroll <= 2 ? sections.at(-1).id : current.id);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();

    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <header className="site-header" ref={header} onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        toggle.current.focus();
      }}>
        <div className="container header-inner">
          <div className="header-location">
            <a href="#top" className="site-logo" aria-label={t.nav_top} onClick={() => setOpen(false)}>
              <span className="nav-moon" aria-hidden="true"></span>
            </a>
            <span className="site-location" aria-label={`${t.current_section} ${t[`nav_${active}`]}`}>
              {t[`nav_${active}`]}
            </span>
          </div>
          <div className="header-right">
            <div className="lang-switcher" role="group" aria-label={t.language}>
              <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
              <button type="button" lang="hu" aria-label="Magyar" aria-pressed={lang === 'hu'} onClick={() => setLang('hu')}>HU</button>
            </div>
            <button type="button" ref={toggle} id="menu-toggle" className="hamburger" aria-label={t.menu} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
              <span></span><span></span><span></span>
            </button>
          </div>
          <nav id="site-navigation" className={open ? 'site-nav open' : 'site-nav'} aria-label={t.navigation}>
            {navItems.map(({ id, url }) => (
              <a
                key={id}
                href={url ?? `#${id}`}
                target={url ? '_blank' : undefined}
                rel={url ? 'noopener noreferrer' : undefined}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {t[`nav_${id}`]}
                {url && <span className="nav-external" aria-hidden="true">↗</span>}
              </a>
            ))}
          </nav>
        </div>
        <div className="scroll-track" aria-hidden="true"><span ref={progress}></span></div>
      </header>
      <a href="#top" className="back-to-top" onClick={() => setOpen(false)}>
        <span aria-hidden="true">↑</span><span>{t.back_to_top}</span>
      </a>
    </>
  );
}
