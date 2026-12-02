import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { strings, tagLabels } from './strings';
import { projectsEs } from './projects.es';

const LangContext = createContext(null);

function readInitialLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch { /* storage unavailable */ }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

// Returns the project with Spanish fields merged in when lang is 'es'.
function localizeProject(project, lang) {
  const tr = lang === 'es' ? projectsEs[project.id] : null;
  const name = (tr?.name ?? project.name).trim();
  if (!tr) return { ...project, name };
  const out = { ...project, name, description: tr.description ?? project.description };
  if (tr.mainImageAria) out.mainImageAria = tr.mainImageAria;
  for (const [key, val] of Object.entries(tr.sections ?? {})) {
    out[key] = (project[key] ?? []).map((s) => ({ ...s, ...val }));
  }
  return out;
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: strings[lang],
      tag: (key) => tagLabels[lang][key] ?? key,
      localize: (p) => localizeProject(p, lang),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
