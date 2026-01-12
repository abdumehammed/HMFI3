import React from 'react';
import { useTranslation } from 'react-i18next';
import Contact from './components/Contact';

function App() {
  const { i18n, t } = useTranslation();

  return (
    <div className="app-container">
      <header>
        <h1>{t('site.title')}</h1>
        <div className="lang-switcher">
          <button onClick={() => i18n.changeLanguage('en')}>EN</button>
          <button onClick={() => i18n.changeLanguage('am')}>AM</button>
          <button onClick={() => i18n.changeLanguage('om')}>OM</button>
          <button onClick={() => i18n.changeLanguage('har')}>HAR</button>
        </div>
      </header>

      <main>
        <Contact />
      </main>
    </div>
  );
}

export default App;
