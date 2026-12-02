import { useLang } from '../i18n/LangContext';
import { allTags, projectYear } from '../data/shelf';

export default function Shelf({ books, selectedTag, onTag, openId, onOpen }) {
  const { t, tag, localize } = useLang();

  return (
    <section className="shelf" id="work" aria-labelledby="work-title">
      <div className="shelf__head">
        <h2 id="work-title" className="shelf__title">{t.work}</h2>
        <div className="shelf__tabs" role="group" aria-label={t.filterLabel}>
          <button type="button" className="tab" aria-pressed={!selectedTag} onClick={() => onTag(null)}>
            {t.all}
          </button>
          {allTags.map((key) => (
            <button
              key={key}
              type="button"
              className="tab"
              aria-pressed={selectedTag === key}
              onClick={() => onTag(selectedTag === key ? null : key)}
            >
              {tag(key)}
            </button>
          ))}
        </div>
      </div>

      <p className="shelf__hint" aria-live="polite">
        {t.count(books.length)} · {t.shelfHint}
      </p>

      <ul className="shelf__row">
        {books.map((book, i) => {
          const p = localize(book);
          return (
            <li
              key={book.id}
              className={`spine${book.lit ? ' spine--lit' : ''}${book.deep ? ' spine--deep' : ''}`}
              style={{
                '--c-night': book.night,
                '--c-day': book.day,
                '--h': `${book.height}%`,
                '--i': i,
              }}
            >
              <button
                type="button"
                id={`spine-${book.id}`}
                className="spine__btn"
                aria-expanded={openId === book.id}
                aria-controls="reading"
                aria-label={`${t.openBook(p.name)} · ${projectYear(book)}`}
                onClick={() => onOpen(book.id)}
              >
                <span className="spine__smear" aria-hidden="true" />
                <span className="spine__streak" aria-hidden="true" />
                <span className="spine__tag" aria-hidden="true">{tag(book.tags[0])}</span>
                <span className="spine__title" aria-hidden="true">{p.name}</span>
                <span className="spine__year" aria-hidden="true">{projectYear(book)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
