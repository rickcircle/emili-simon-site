import { useLanguage } from '../LanguageContext';

const photos = [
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
];

export default function Travel() {
  const { t } = useLanguage();

  return (
    <section className="section" id="travel">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.travel_title}</h2>
          <p className="section-text">{t.travel_sub}</p>
        </div>
        <div className="travel-grid">
          <div className="travel-photo portrait-photo">
            <img src="/images/meet-emili.jpg" width="900" height="1200" alt={t.gallery_wall_portrait} loading="lazy" />
          </div>
          <div className="travel-photo portrait-photo">
            <img src="/images/emili_main.jpeg" width="1050" height="1400" alt={t.gallery_glasses_portrait} loading="lazy" />
          </div>
          {photos.slice(0, 6).map((file) => (
            <div className="travel-photo" key={file}>
              <img src={`/images/travel/${file}`} alt={t.travel_alt} loading="lazy" />
            </div>
          ))}
        </div>
        <details className="more-photos">
          <summary>{t.travel_more}</summary>
          <div className="travel-grid">
            {photos.slice(6).map((file) => (
              <div className="travel-photo" key={file}>
                <img src={`/images/travel/${file}`} alt={t.travel_alt} loading="lazy" />
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
