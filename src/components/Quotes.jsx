import { useLanguage } from '../LanguageContext';

const featured = {
  text: 'I am no bird; and no net ensnares me; I am a free human being with an independent will, which I now exert to leave you.',
  source: 'Charlotte Brontë, Jane Eyre',
};

const supporting = [
  {
    text: "He's more myself than I am. Whatever our souls are made of, his and mine are the same.",
    source: 'Emily Brontë, Wuthering Heights',
  },
  {
    text: 'Listen to them, the children of the night. What music they make!',
    source: 'Bram Stoker, Dracula',
  },
  {
    text: 'Of course it is happening inside your head, Harry, but why on earth should that mean that it is not real?',
    source: 'J.K. Rowling, Harry Potter and the Deathly Hallows',
  },
  {
    text: 'There is a stubbornness about me that never can bear to be frightened at the will of others. My courage always rises at every attempt to intimidate me.',
    source: 'Jane Austen, Pride and Prejudice',
  },
];

export default function Quotes() {
  const { t } = useLanguage();

  return (
    <section className="section section-purple" id="quotes">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label"><span className="chapter-num">III</span>{t.quotes_label}</span>
          <h2 className="section-title">{t.quotes_title}</h2>
        </div>
        <div className="featured-quote reveal">
          <span className="quote-mark">&ldquo;</span>
          <p>{featured.text}</p>
          <span className="quote-source">{featured.source}</span>
        </div>
        <div className="quote-row reveal">
          {supporting.map((q) => (
            <div className="quote-card" key={q.source}>
              <p>&ldquo;{q.text}&rdquo;</p>
              <span className="quote-source">{q.source}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
