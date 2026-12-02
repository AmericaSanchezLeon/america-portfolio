import { useLang } from '../i18n/LangContext';
import { years } from './Hero';
import stackData from '../data/stackData.json';

const GROUPS = {
  design: ['Figma', 'Adobe Suite'],
  code: ['HTML', 'CSS', 'Sass', 'JavaScript', 'React', 'XML', 'P5.js'],
  systems: ['Bootstrap', 'Material UI', 'Storybook'],
};

export default function Practice() {
  const { t } = useLang();
  const byName = Object.fromEntries(stackData.map((s) => [s.text, s]));

  return (
    <section className="practice" id="practice" aria-labelledby="practice-title">
      <h2 id="practice-title" className="section-title">{t.practice}</h2>
      <div className="practice__grid">
        <figure className="portrait" style={{ '--photo': 'url(/assets/profile-photo.jpg)' }}>
          <img src="/assets/profile-photo.jpg" alt={t.photoAlt} loading="lazy" />
        </figure>
        <div className="practice__text">
          <p className="practice__lead">{t.bio1(years)}</p>
          <p>{t.bio2}</p>
          <p>{t.bio3}</p>
          <h3 className="sub-title">{t.loves}</h3>
          <p className="loves">{t.lovesList.join(' · ')}</p>
        </div>
      </div>

      <h3 className="toolkit__title">{t.toolkit}</h3>
      <div className="toolkit">
        {Object.entries(GROUPS).map(([group, names]) => (
          <div key={group} className="toolkit__group">
            <h4>{t.groups[group]}</h4>
            <dl>
              {names.filter((n) => byName[n]).map((n) => (
                <div key={n} className="toolkit__row">
                  <dt>{n}</dt>
                  <dd>{t.levels[byName[n].experience] ?? byName[n].experience}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
