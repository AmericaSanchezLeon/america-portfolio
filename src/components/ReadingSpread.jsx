import { useEffect, useRef } from 'react';
import { useLang } from '../i18n/LangContext';
import { assetPath, projectYear } from '../data/shelf';

// Source copy uses blank lines for paragraphs and "·" for list items.
function Prose({ text }) {
  if (!text) return null;
  const blocks = [];
  let list = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line === '.') { list = null; continue; }
    if (line.startsWith('·')) {
      if (!list) { list = []; blocks.push(list); }
      list.push(line.replace(/^·\s*/, ''));
    } else {
      list = null;
      blocks.push(line);
    }
  }
  return blocks.map((b, i) =>
    Array.isArray(b) ? (
      <ul key={i} className="prose__list">{b.map((li, j) => <li key={j}>{li}</li>)}</ul>
    ) : (
      <p key={i}>{b}</p>
    ),
  );
}

function Frame({ src, title }) {
  return (
    <div className="frame">
      <iframe src={src} title={title} loading="lazy" allowFullScreen />
    </div>
  );
}

function Gallery({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="gallery">
      {items.map((g, i) => (
        <li key={i}>
          <img src={assetPath(g.galleryImgSrc)} alt={g.galleryImgAria ?? ''} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

function ExtLink({ href, icon, label, newTab }) {
  return (
    <a className="spread__link" href={href} target="_blank" rel="noreferrer">
      <i className={`bi ${icon}`} aria-hidden="true" />
      <span>{label}</span>
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}

const SECTIONS = ['section1', 'section2', 'section3', 'section4', 'section5'];

export default function ReadingSpread({ book, onClose }) {
  const { t, tag, localize } = useLang();
  const headingRef = useRef(null);
  const p = localize(book);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.closest('.spread')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [book.id]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const process = SECTIONS.flatMap((k) => p[k] ?? []);

  return (
    <article
      className="spread"
      id="reading"
      aria-labelledby="spread-title"
      style={{ '--c-night': book.night, '--c-day': book.day }}
    >
      <div className="spread__page spread__page--text">
        <button type="button" className="back" onClick={onClose}>
          <i className="bi bi-arrow-left" aria-hidden="true" /> {t.back}
        </button>
        <h2 id="spread-title" className="spread__title" tabIndex="-1" ref={headingRef}>{p.name}</h2>
        <p className="spread__meta">
          <span className="tnum">{projectYear(book)}</span>
          {book.tags.map((k) => <span key={k}>{tag(k)}</span>)}
        </p>
        <div className="prose"><Prose text={p.description} /></div>
        {book.tech?.length > 0 && (
          <p className="spread__tech"><span>{t.madeWith}</span> {book.tech.join(' · ')}</p>
        )}
        <div className="spread__links">
          {book.siteLink && <ExtLink href={book.siteLink} icon="bi-arrow-up-right" label={t.visitSite} newTab={t.newTab} />}
          {book.repo && <ExtLink href={book.repo} icon="bi-github" label={t.repo} newTab={t.newTab} />}
          {book.repo2 && <ExtLink href={book.repo2} icon="bi-github" label={`${t.repo} 2`} newTab={t.newTab} />}
        </div>
      </div>

      <div className="spread__page spread__page--media">
        {book.embedded?.length > 0
          ? book.embedded.map((e) => <Frame key={e.src} src={e.src} title={`${p.name}: ${e.name}`} />)
          : <img className="spread__cover" src={book.cover} alt={p.mainImageAria ?? ''} />}
        <Gallery items={book.galleryView} />
      </div>

      {(book.embedded2?.length > 0 || process.length > 0) && (
        <div className="spread__after">
          {book.embedded2?.map((e) => <Frame key={e.src} src={e.src} title={`${p.name}: ${e.name}`} />)}
          {process.length > 0 && (
            <>
              <h3 className="spread__process">{t.process}</h3>
              <ol className="steps">
                {process.map((s, i) => (
                  <li key={i} className="step">
                    <h4>{s.subtitle}</h4>
                    <div className="prose"><Prose text={s.description} /></div>
                    {s.tech?.length > 0 && <p className="spread__tech"><span>{t.madeWith}</span> {s.tech.join(' · ')}</p>}
                    {s.image && <img className="step__img" src={assetPath(s.image)} alt={s.imageAria ?? ''} loading="lazy" />}
                    <Gallery items={s.galleryView} />
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}
    </article>
  );
}
