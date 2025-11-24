'use client';

import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '@/lib/storage';

export default function ReferralProgram() {
  const [referralCode, setReferralCode] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let code = storage.get<string>(STORAGE_KEYS.REFERRAL_CODE);
    if (!code) {
      // Генерируем уникальный код
      code = 'REF' + Math.random().toString(36).substring(2, 8).toUpperCase();
      storage.set(STORAGE_KEYS.REFERRAL_CODE, code);
    }
    setReferralCode(code);
  }, []);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl p-6 mb-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Приведи друга</h2>
          <p className="text-white text-sm opacity-90">
            Получите 500₽ за каждого друга, который сделает покупку
          </p>
        </div>
        <div className="text-3xl">🎁</div>
      </div>

      <div className="bg-white rounded-xl p-4 mb-4">
        <p className="text-sm text-gray-600 mb-2">Ваш реферальный код:</p>
        <div className="flex items-center gap-2">
          <code className="flex-1 px-3 py-2 bg-gray-100 rounded-lg font-mono font-semibold text-gray-800">
            {referralCode}
          </code>
          <button
            onClick={handleCopy}
            className="px-4 py-2 bg-pink-500 text-white rounded-lg font-semibold hover:bg-pink-600 transition-colors"
          >
            {copied ? '✓' : 'Копировать'}
          </button>
        </div>
      </div>

      <div className="space-y-2 text-sm text-white">
        <div className="flex items-center gap-2">
          <span>✓</span>
          <span>Друг получает скидку 10% на первую покупку</span>
        </div>
        <div className="flex items-center gap-2">
          <span>✓</span>
          <span>Вы получаете 500₽ бонусов на счет</span>
        </div>
        <div className="flex items-center gap-2">
          <span>✓</span>
          <span>Бонусы можно использовать для оплаты</span>
        </div>
      </div>
    </div>
  );
}

