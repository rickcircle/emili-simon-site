import { useLanguage } from '../LanguageContext';

const files = import.meta.glob('../../content/writings/*.md', { eager: true, query: '?raw', import: 'default' });

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    data[key] = value;
  }
  return data;
}

const pieces = Object.values(files)
  .map(parseFrontmatter)
  .filter((piece) => piece.file && piece.title)
  .sort((a, b) => Number(a.order) - Number(b.order));

function WritingPieces({ entries }) {
  const { t } = useLanguage();

  return (
    <div className="writing-grid">
      {entries.map((piece) => {
        const format = piece.file.split('?')[0].split('.').at(-1)?.toUpperCase();
        return (
          <article className="writing-piece" key={piece.file}>
            <p className="piece-type">{t.piece_tags[piece.tag] ?? piece.tag}</p>
            <h3>{piece.title}</h3>
            {piece.description && <p className="piece-description">{piece.description}</p>}
            <a href={piece.file} target="_blank" rel="noopener noreferrer" className="text-link">
              {t.piece_read}{format && ` (${format})`} <span aria-hidden="true">↗</span>
            </a>
          </article>
        );
      })}
    </div>
  );
}

function isCreative(piece) {
  return piece.section ? piece.section === 'creative' : ['Fiction', 'Poetry'].includes(piece.tag);
}

const creativePieces = pieces.filter(isCreative);
const academicPieces = pieces.filter((piece) => !isCreative(piece));

export default function Writing() {
  const { t } = useLanguage();

  return (
    <section className="section writing-section" id="writing">
      <div className="container">
        <div className="section-header writing-header">
          <p className="writing-kicker">{t.writing_title}</p>
          <h2 className="section-title">{t.writing_sub}</h2>
        </div>
        <article className="paper-clover" aria-labelledby="paper-clover-title">
          <div className="clover-cover" aria-hidden="true">
            <span className="clover-emblem"><i></i><i></i><i></i><i></i></span>
            <span className="clover-cover-title">Paper<br />Clover</span>
            <span className="clover-cover-author">Emili Simon</span>
          </div>
          <div className="clover-feature">
            <p className="clover-genres">{t.clover_genres}</p>
            <h3 lang="en" id="paper-clover-title">Paper Clover</h3>
            <p className="clover-blurb">{t.clover_blurb}</p>
            <p className="clover-contents">{t.clover_contents}</p>
            <a href="/writing/paper-clover/" className="btn clover-button">{t.clover_read} <span aria-hidden="true">→</span></a>
          </div>
        </article>
        {creativePieces.length > 0 && <WritingPieces entries={creativePieces} />}
        <a href="https://www.wattpad.com/user/thepoppymeldrum" target="_blank" rel="noopener noreferrer" className="text-link fanfiction-link">
          {t.writing_fanfiction} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export function AcademicWriting() {
  const { t } = useLanguage();

  return (
    <section className="section academic-section" id="academic">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.writing_more}</h2>
          <p className="section-text">{t.academic_intro}</p>
        </div>
        <WritingPieces entries={academicPieces} />
      </div>
    </section>
  );
}
