const alerts = {
  uk: 'Тут поки нічого...',
  en: 'Nothing to see here yet..'
};

alert(alerts[document.documentElement.lang] || alerts.uk);
