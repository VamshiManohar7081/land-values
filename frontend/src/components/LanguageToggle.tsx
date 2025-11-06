import { useTranslation } from 'react-i18next';

export default function LanguageToggle() {
  const { i18n, t } = useTranslation();

  function setLang(l: 'en' | 'te' | 'hi') {
    i18n.changeLanguage(l);
  }

  return (
    <div className="lang-toggle">
      <span className="label">{t('language')}:</span>
      <div className="buttons">
        <button onClick={() => setLang('en')}>English</button>
        <button onClick={() => setLang('te')}>తెలుగు</button>
        <button onClick={() => setLang('hi')}>हिंदी</button>
      </div>
    </div>
  );
}


