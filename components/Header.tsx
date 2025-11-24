'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { User } from '@/types';

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Загружаем пользователя из localStorage или устанавливаем по умолчанию
    const savedUser = storage.get<User>(STORAGE_KEYS.USER);
    if (savedUser) {
      setUser(savedUser);
    } else {
      const defaultUser: User = {
        name: 'Евгения',
        location: 'Москва, РФ',
      };
      storage.set(STORAGE_KEYS.USER, defaultUser);
      setUser(defaultUser);
    }
  }, []);

  return (
    <div className="bg-white px-4 pt-4 pb-2">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">
            Привет, {user?.name || 'Гость'}
          </h1>
          <p className="text-sm text-gray-500">{user?.location || 'Россия'}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/profile')}
            className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center transition-all duration-200 active:scale-90 hover:scale-110 cursor-pointer"
          >
            <span className="text-pink-600 font-semibold">
              {user?.name?.[0] || 'Г'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

