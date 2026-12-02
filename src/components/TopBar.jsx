import { useLang } from '../i18n/LangContext';

export default function TopBar({ theme, onToggleTheme }) {
  const { t, lang, setLang } = useLang();
  const links = [
    ['about', '#about'],
    ['work', '#work'],
    ['practice', '#practice'],
    ['contact', '#contact'],
  ];

  return (
    <header className="topbar">
      <a className="skip" href="#main">{t.skip}</a>
      <a className="topbar__mark" href="#about">América Sánchez</a>
      <nav className="topbar__nav" aria-label={t.navLabel}>
        <ul>
          {links.map(([key, href]) => (
            <li key={key}><a href={href}>{t.nav[key]}</a></li>
          ))}
        </ul>
      </nav>
      <div className="topbar__controls">
        <div className="lang" role="group" aria-label={t.langLabel}>
          {['en', 'es'].map((l) => (
            <button
              key={l}
              type="button"
              className="lang__btn"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              lang={l}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="theme-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'night' ? t.themeToDay : t.themeToNight}
          title={theme === 'night' ? t.themeToDay : t.themeToNight}
        >
          <i className={theme === 'night' ? 'bi bi-sun' : 'bi bi-moon-stars'} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
