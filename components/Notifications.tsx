'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { Notification } from '@/types';

export default function Notifications() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const loadNotifications = () => {
      const saved = storage.get<Notification[]>(STORAGE_KEYS.NOTIFICATIONS) || [];
      setNotifications(saved);
    };
    loadNotifications();

    // Создаем пример уведомления при первом запуске
    const existing = storage.get<Notification[]>(STORAGE_KEYS.NOTIFICATIONS);
    if (!existing || existing.length === 0) {
      const initialNotifications: Notification[] = [
        {
          id: '1',
          title: 'Новая коллекция!',
          message: 'Встречайте весеннюю коллекцию 2024 со скидкой до 50%',
          type: 'new_collection',
          read: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Специальное предложение',
          message: 'Скидка 30% на все товары категории "Популярные"',
          type: 'sale',
          read: false,
          createdAt: new Date().toISOString(),
        },
      ];
      storage.set(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
      setNotifications(initialNotifications);
    }
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    storage.set(STORAGE_KEYS.NOTIFICATIONS, updated);
    setNotifications(updated);
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'sale':
        return '🏷️';
      case 'new_collection':
        return '✨';
      case 'order':
        return '📦';
      case 'bonus':
        return '🎁';
      default:
        return '🔔';
    }
  };


  return (
    <button
      onClick={() => router.push('/notifications')}
      className="relative p-2.5 text-gray-600 hover:text-pink-500 transition-all duration-300 active:scale-95 bg-gray-100 rounded-xl hover:bg-gray-200"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
      {unreadCount > 0 && (
        <span className="absolute top-0 right-0 w-4 h-4 bg-pink-500 text-white text-[10px] rounded-full flex items-center justify-center font-semibold animate-pulse">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
}

