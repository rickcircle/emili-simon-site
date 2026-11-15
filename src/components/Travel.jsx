import { useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';

const photos = [
  { src: '/images/meet-emili.jpg', altKey: 'gallery_wall_portrait', portrait: true },
  { src: '/images/emili_main.jpeg', altKey: 'gallery_glasses_portrait', portrait: true },
  ...[
    'IMG_0015.jpeg',
    'IMG_0126.jpeg',
    'IMG_2820.jpeg',
    'IMG_4155.jpeg',
    'IMG_6007.jpeg',
    'IMG_6069.jpeg',
    'IMG_7909.jpeg',
    'IMG_7914.jpeg',
    'IMG_8004.jpeg',
    'IMG_8066.jpeg',
    'IMG_8322.jpeg',
    'IMG_8401.jpeg',
    'IMG_9417.jpeg',
  ].map((file) => ({ src: `/images/travel/${file}`, altKey: 'travel_alt' })),
];
const visiblePhotos = 8;

export default function Travel() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const trigger = useRef(null);
  const current = selected === null ? null : photos[selected];

  function showPhoto(index, event) {
    trigger.current = event.currentTarget;
    setSelected(index);
    dialog.current.showModal();
    closeButton.current.focus();
  }

  function step(direction) {
    setSelected((index) => (index + direction + photos.length) % photos.length);
  }

  function handleKeys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function photoGrid(items, offset = 0) {
    return (
      <div className="travel-grid">
        {items.map((photo, index) => (
          <button
            type="button"
            className={photo.portrait ? 'travel-photo portrait-photo' : 'travel-photo'}
            key={photo.src}
            aria-label={`${t.gallery_open} ${offset + index + 1}: ${t[photo.altKey]}`}
            onClick={(event) => showPhoto(offset + index, event)}
          >
            <img src={photo.src} alt={t[photo.altKey]} loading="lazy" />
          </button>
        ))}
      </div>
    );
  }

  return (
    <section className="section" id="travel">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.travel_title}</h2>
          <p className="section-text">{t.travel_sub}</p>
        </div>
        {photoGrid(photos.slice(0, visiblePhotos))}
        <details className="more-photos">
          <summary>{t.travel_more}</summary>
          {photoGrid(photos.slice(visiblePhotos), visiblePhotos)}
        </details>
      </div>
      <dialog
        ref={dialog}
        className="photo-viewer"
        aria-label={t.gallery_title}
        onKeyDown={handleKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onClose={() => {
          setSelected(null);
          trigger.current?.focus();
        }}
      >
        <div className="photo-viewer-inner">
          <button type="button" className="photo-viewer-close" ref={closeButton} aria-label={t.gallery_close} onClick={() => dialog.current.close()}>
            <span aria-hidden="true">×</span>
          </button>
          <div className="photo-viewer-image">
            {current && <img src={current.src} alt={t[current.altKey]} />}
          </div>
          <div className="photo-viewer-controls">
            <button type="button" aria-label={t.gallery_prev} onClick={() => step(-1)}><span aria-hidden="true">←</span></button>
            <span className="photo-viewer-count" aria-live="polite">{current && `${selected + 1} / ${photos.length}`}</span>
            <button type="button" aria-label={t.gallery_next} onClick={() => step(1)}><span aria-hidden="true">→</span></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
