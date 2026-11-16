import { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [motionOverride, setMotionOverride] = useState(null);
  const playing = motionOverride ?? !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function update(event) {
      setReducedMotion(event.matches);
    }
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-motion={playing ? 'on' : 'off'}>
      <div className="container hero-content">
        <h1 className="hero-title" id="hero-title">{t.hero_title}</h1>
        <p className="hero-author">Emili Simon</p>
        <p className="hero-sub">{t.hero_sub}</p>
        <div className="hero-buttons">
          <a href="#writing" className="btn btn-primary">{t.hero_btn1}</a>
          <a href="#teaching" className="btn btn-outline hero-lessons">{t.hero_btn2}</a>
        </div>
      </div>
      <button type="button" className="hero-motion-toggle" onClick={() => setMotionOverride(!playing)}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
        {playing ? t.hero_pause_motion : t.hero_play_motion}
      </button>
    </section>
  );
}
