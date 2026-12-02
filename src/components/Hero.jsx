import { useLang } from '../i18n/LangContext';
import { uxExperience, webDevExperience, designExperience } from '../hooks/getYear';

export const RESUME_URL = 'https://drive.google.com/file/d/1xJj8bZX_zk5lhwQJ8gTIlVxgIIlR9bhR/view?usp=sharing';
export const years = { ux: uxExperience, dev: webDevExperience, design: designExperience };

export default function Hero() {
  const { t } = useLang();

  return (
    <div className="intro" id="about">
      <h1 className="intro__name">
        <span>América</span>
        <span>Sánchez</span>
      </h1>
      <p className="intro__role">{t.role}</p>
      <p className="intro__text">{t.intro(years)}</p>
      <div className="intro__actions">
        <a className="btn btn--primary" href={RESUME_URL} target="_blank" rel="noreferrer">
          {t.resume}
          <span className="sr-only"> {t.newTab}</span>
          <i className="bi bi-arrow-up-right" aria-hidden="true" />
        </a>
        <a className="btn btn--quiet" href="#contact">{t.writeMe}</a>
      </div>
    </div>
  );
}
