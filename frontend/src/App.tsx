import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageToggle from './components/LanguageToggle';
import Calculator from './components/Calculator';
import MoneyPalu from './components/MoneyPalu';
import LandPalu from './components/LandPalu';
import Tabs from './components/Tabs';
import Logo from './components/Logo';

export default function App() {
  const { t } = useTranslation();
  const [tab, setTab] = useState('land');
  return (
    <div className="app">
      <div className="topbar">
        <div className="brand">
          <Logo />
          <span className="brand-name">Land Tools</span>
        </div>
        <LanguageToggle />
      </div>
      <div className="container">
        <Tabs
          items={[
            { key: 'land', label: t('tab_land_value'), content: <Calculator /> },
            { key: 'money', label: t('tab_money_palu'), content: <MoneyPalu /> },
            { key: 'landpalu', label: t('tab_land_palu'), content: <LandPalu /> },
          ]}
          activeKey={tab}
          onChange={setTab}
        />
      </div>
    </div>
  );
}

function Placeholder({ text }: { text: string }) {
  return (
    <div style={{ border: '1px dashed var(--border)', borderRadius: 12, padding: 24, color: 'var(--text)', background: 'var(--card)' }}>
      {text}
    </div>
  );
}


