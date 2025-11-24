'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { Notification } from '@/types';

export default function NotificationsPage() {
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

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-white pb-20 page-transition">
      <div className="bg-white px-4 pt-4 pb-3 flex items-center justify-between border-b border-gray-200">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-2 transition-all duration-200 active:scale-90 hover:bg-gray-100 rounded-full"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-600"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-800">Уведомления</h1>
        {unreadCount > 0 && (
          <div className="w-6 h-6 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
            {unreadCount > 9 ? '9+' : unreadCount}
          </div>
        )}
      </div>

      <div className="px-4 py-4">
        {notifications.length === 0 ? (
          <div className="text-center py-12 animate-fadeIn">
            <div className="text-6xl mb-4">🔔</div>
            <p className="text-gray-500 text-lg mb-2">Нет уведомлений</p>
            <p className="text-gray-400 text-sm">Мы сообщим вам о новых предложениях</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification, index) => (
              <div
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-95 animate-fadeIn ${
                  notification.read
                    ? 'border-gray-100 bg-gray-50'
                    : 'border-pink-200 bg-pink-50'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl animate-bounce-slow">{getIcon(notification.type)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      {notification.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(notification.createdAt).toLocaleDateString('ru-RU', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse flex-shrink-0 mt-1" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNavigation activeTab="home" />
    </div>
  );
}

