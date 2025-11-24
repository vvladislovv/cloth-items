// Утилиты для работы с Telegram Web App
export const initTelegramWebApp = () => {
  if (typeof window === 'undefined') return null;

  const tg = (window as any).Telegram?.WebApp;
  if (!tg) return null;

  // Инициализация
  tg.ready();
  tg.expand();

  // Настройка цветовой схемы
  tg.setHeaderColor('#ffffff');
  tg.setBackgroundColor('#ffffff');

  // Включение вибрации при клике (опционально)
  tg.enableClosingConfirmation();

  return tg;
};

export const useTelegramWebApp = () => {
  if (typeof window === 'undefined') return null;
  return (window as any).Telegram?.WebApp || null;
};

