import { useLang } from '../i18n/LangContext';
import contactsData from '../data/contactsData.json';

const KEYS = { 'bi bi-envelope': 'mail', 'bi bi-whatsapp': 'whatsapp', 'bi bi-linkedin': 'linkedin', 'bi bi-github': 'github' };
const COLORS = [
  ['#f4b35e', '#e0901f'],
  ['#ee7fa8', '#d8467f'],
  ['#ab95e3', '#7a5bd0'],
  ['#5b8ee0', '#2d62c4'],
];

export default function Contacts() {
  const { t } = useLang();

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact__title">{t.contact}</h2>
      <p className="contact__lead">{t.contactLead}</p>
      <ul className="stack">
        {contactsData.map((c, i) => {
          const key = KEYS[c.icon];
          const external = c.href.startsWith('http');
          return (
            <li key={c.id} style={{ '--c-night': COLORS[i % 4][0], '--c-day': COLORS[i % 4][1], '--w': `${100 - i * 6}%` }}>
              <a
                className="stack__book"
                href={c.href.replace(/\s+/g, '')}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="stack__label">{t.contactLabels[key]}</span>
                <span className="stack__value">{c.text.trim()}</span>
                <i className={c.icon} aria-hidden="true" />
                {external && <span className="sr-only"> {t.newTab}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
