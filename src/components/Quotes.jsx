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

function QuoteCard({ quote }) {
  return (
    <figure className="quote-card">
      <blockquote><p>“{quote.text}”</p></blockquote>
      <figcaption className="quote-source">{quote.source}</figcaption>
    </figure>
  );
}

export default function Quotes() {
  const { t } = useLanguage();

  return (
    <section className="section section-purple" id="quotes">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.quotes_title}</h2>
        </div>
        <figure className="featured-quote" lang="en">
          <blockquote><p>“{featured.text}”</p></blockquote>
          <figcaption className="quote-source">{featured.source}</figcaption>
        </figure>
        <div className="quote-row" lang="en">
          {supporting.slice(0, 2).map((quote) => <QuoteCard key={quote.source} quote={quote} />)}
        </div>
        <details className="more-quotes">
          <summary>{t.quotes_more}</summary>
          <div className="quote-row" lang="en">
            {supporting.slice(2).map((quote) => <QuoteCard key={quote.source} quote={quote} />)}
          </div>
        </details>
      </div>
    </section>
  );
}
