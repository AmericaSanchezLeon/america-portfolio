import { useLang } from '../i18n/LangContext';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <p>{t.footer}</p>
      <p className="tnum">© {new Date().getFullYear()}</p>
    </footer>
  );
}
