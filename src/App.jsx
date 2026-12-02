import { useCallback, useEffect, useMemo, useState } from 'react';
import { LangProvider } from './i18n/LangContext';
import useTheme from './hooks/useTheme';
import { shelf } from './data/shelf';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Shelf from './components/Shelf';
import ReadingSpread from './components/ReadingSpread';
import Practice from './components/Practice';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import './styles/neon.css';

const idFromHash = () => {
  const m = window.location.hash.match(/^#project-(\d+)$/);
  return m && shelf.some((b) => b.id === m[1]) ? m[1] : null;
};

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [tag, setTag] = useState(null);
  const [openId, setOpenId] = useState(idFromHash);

  const books = useMemo(() => (tag ? shelf.filter((b) => b.tags.includes(tag)) : shelf), [tag]);
  const open = shelf.find((b) => b.id === openId);

  const onOpen = useCallback((id) => {
    setOpenId(id);
    window.history.replaceState(null, '', `#project-${id}`);
  }, []);

  const onClose = useCallback(() => {
    const id = openId;
    setOpenId(null);
    window.history.replaceState(null, '', '#work');
    requestAnimationFrame(() => {
      const spine = document.getElementById(`spine-${id}`);
      spine?.focus({ preventScroll: true });
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [openId]);

  useEffect(() => {
    const onHash = () => { const id = idFromHash(); if (id) setOpenId(id); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <LangProvider>
      <TopBar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <div className="opening">
          <Hero />
          <Shelf books={books} selectedTag={tag} onTag={setTag} openId={openId} onOpen={onOpen} />
        </div>
        {open && <ReadingSpread book={open} onClose={onClose} />}
        <Practice />
        <Contacts />
      </main>
      <Footer />
      <svg className="defs" aria-hidden="true" focusable="false">
        <filter id="streak" x="-60%" y="0" width="220%" height="100%">
          <feGaussianBlur stdDeviation="22 0" />
        </filter>
      </svg>
      <div className="grain" aria-hidden="true" />
    </LangProvider>
  );
}
