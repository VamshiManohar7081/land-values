import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      title: 'Land Value Calculator',
      subtitle: 'Enter any unit to see instant conversions',
      acres: 'Acres',
      guntha: 'Guntha',
      gajam: 'Gajam (Sq Yards)',
      sqft: 'Square Feet',
      unit: 'Unit',
      value: 'Value',
      screenshot: 'Download Screenshot',
      formulas: 'Formulas',
      f1: '1 Acre = 40 Guntha',
      f2: '1 Guntha = 121 Gajam (Sq Yards)',
      f3: '1 Gajam = 9 Square Feet',
      f4: '1 Acre = 43,560 Square Feet',
      language: 'Language'
      ,tab_land_value: 'Land Value'
      ,tab_money_palu: 'Money Palu'
      ,tab_land_palu: 'Land Palu'
      ,comingSoon: 'Coming soon'
      ,mp_buy: 'Total Buy'
      ,mp_sell: 'Total Sell'
      ,mp_members: 'Members'
      ,mp_name: 'Name'
      ,mp_amount: 'Amount'
      ,mp_add: 'Add Member'
      ,mp_remove: 'Remove'
      ,mp_summary: 'Summary'
      ,mp_invested: 'Invested'
      ,mp_share: 'Share of Sale'
      ,mp_profit: 'Profit'
      ,mp_loss: 'Loss'
      ,mp_member: 'Member'
      ,lp_total_land: 'Total Land'
      ,lp_summary: 'Share Summary'
      ,lp_member: 'Member'
    }
  },
  te: {
    translation: {
      title: 'భూమి విలువ గణకయం',
      subtitle: 'ఏ యూనిట్‌లోనైనా ఎంటర్ చేయండి, వెంటనే మార్పిడులు చూడండి',
      acres: 'ఎకరాలు',
      guntha: 'గుంటలు',
      gajam: 'గజం (చ.గజం)',
      sqft: 'చదరపు అడుగులు',
      unit: 'యూనిట్',
      value: 'విలువ',
      screenshot: 'స్క్రీన్‌షాట్ డౌన్‌లోడ్',
      formulas: 'సూత్రాలు',
      f1: '1 ఎకరం = 40 గుంటలు',
      f2: '1 గుంట = 121 గజం (చ.గజం)',
      f3: '1 గజం = 9 చదరపు అడుగులు',
      f4: '1 ఎకరం = 43,560 చదరపు అడుగులు',
      language: 'భాష'
      ,tab_land_value: 'భూమి విలువ'
      ,tab_money_palu: 'డబ్బు పాలు'
      ,tab_land_palu: 'భూమి పాలు'
      ,comingSoon: 'త్వరలో వస్తోంది'
      ,mp_buy: 'మొత్తం కొనుగోలు'
      ,mp_sell: 'మొత్తం అమ్మకం'
      ,mp_members: 'సభ్యులు'
      ,mp_name: 'పేరు'
      ,mp_amount: 'మొత్తం'
      ,mp_add: 'సభ్యుడిని చేర్చు'
      ,mp_remove: 'తొలగించు'
      ,mp_summary: 'సారాంశం'
      ,mp_invested: 'నివేశం'
      ,mp_share: 'అమ్మకంలో వాటా'
      ,mp_profit: 'లాభం'
      ,mp_loss: 'నష్టం'
      ,mp_member: 'సభ్యుడు'
      ,lp_total_land: 'మొత్తం భూమి'
      ,lp_summary: 'వాటా సారాంశం'
      ,lp_member: 'సభ్యుడు'
    }
  },
  hi: {
    translation: {
      title: 'भूमि मूल्य कैलकुलेटर',
      subtitle: 'किसी भी इकाई में मान दर्ज करें और तुरंत रूपांतरण देखें',
      acres: 'एकड़',
      guntha: 'गुंठा',
      gajam: 'गजम (वर्ग गज)',
      sqft: 'वर्ग फुट',
      unit: 'इकाई',
      value: 'मान',
      screenshot: 'स्क्रीनशॉट डाउनलोड करें',
      formulas: 'सूत्र',
      f1: '1 एकड़ = 40 गुंठा',
      f2: '1 गुंठा = 121 गजम (वर्ग गज)',
      f3: '1 गजम = 9 वर्ग फुट',
      f4: '1 एकड़ = 43,560 वर्ग फुट',
      language: 'भाषा'
      ,tab_land_value: 'भूमि मूल्य'
      ,tab_money_palu: 'पैसे का बंटवारा'
      ,tab_land_palu: 'जमीन का बंटवारा'
      ,comingSoon: 'जल्द आ रहा है'
      ,mp_buy: 'कुल खरीद'
      ,mp_sell: 'कुल बिक्री'
      ,mp_members: 'सदस्य'
      ,mp_name: 'नाम'
      ,mp_amount: 'राशि'
      ,mp_add: 'सदस्य जोड़ें'
      ,mp_remove: 'हटाएँ'
      ,mp_summary: 'सारांश'
      ,mp_invested: 'निवेश'
      ,mp_share: 'बिक्री में हिस्सा'
      ,mp_profit: 'लाभ'
      ,mp_loss: 'हानि'
      ,mp_member: 'सदस्य'
      ,lp_total_land: 'कुल भूमि'
      ,lp_summary: 'हिस्सेदारी सारांश'
      ,lp_member: 'सदस्य'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;


