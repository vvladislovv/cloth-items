'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import ReferralProgram from '@/components/ReferralProgram';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { User, Product, Order } from '@/types';
import { useWishlist } from '@/hooks/useWishlist';
import { useOrders } from '@/hooks/useOrders';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const { wishlist } = useWishlist();
  const { orders } = useOrders();

  useEffect(() => {
    const loadUser = () => {
      const savedUser = storage.get<User>(STORAGE_KEYS.USER);
      if (savedUser) {
        setUser(savedUser);
      } else {
        const defaultUser: User = {
          name: 'Евгения',
          location: 'Москва, РФ',
          bonusPoints: 0,
        };
        storage.set(STORAGE_KEYS.USER, defaultUser);
        setUser(defaultUser);
      }
    };
    loadUser();
    
    // Обновляем пользователя при изменении localStorage
    const handleStorageChange = () => {
      loadUser();
    };
    window.addEventListener('storage', handleStorageChange);
    // Также проверяем изменения в том же окне
    const interval = setInterval(loadUser, 1000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 page-transition">
      <div className="bg-white px-4 pt-4 pb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 animate-fadeIn">Профиль</h1>
        <div className="flex items-center gap-4 animate-fadeIn" style={{ animationDelay: '100ms' }}>
          <div className="w-20 h-20 rounded-full bg-pink-200 flex items-center justify-center">
            <span className="text-3xl text-pink-600 font-semibold">
              {user?.name?.[0] || 'Г'}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {user?.name || 'Гость'}
            </h2>
            <p className="text-gray-500">{user?.location || 'Россия'}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 px-4 space-y-4">
        {user?.bonusPoints !== undefined && (
          <div className="bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl p-4 text-white animate-fadeIn hover:scale-[1.02] transition-transform duration-300">
            <p className="text-sm opacity-90 mb-1">Бонусные баллы</p>
            <p className="text-3xl font-bold">{user.bonusPoints || 0} ₽</p>
            <p className="text-xs opacity-75 mt-1">Используйте для оплаты покупок</p>
          </div>
        )}

        <ReferralProgram />

        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-800">Избранное</h3>
            <span className="text-sm text-gray-500">{wishlist.length} товаров</span>
          </div>
          {wishlist.length === 0 ? (
            <p className="text-gray-500 text-sm">Нет товаров в избранном</p>
          ) : (
            <div className="space-y-2">
              {wishlist.slice(0, 3).map((product) => (
                <div
                  key={product.id}
                  onClick={() => router.push(`/product/${product.id}`)}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center">
                    <span className="text-xl">👕</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 text-sm truncate">
                      {product.name}
                    </p>
                    <p className="text-pink-600 font-semibold text-sm">
                      {new Intl.NumberFormat('ru-RU', {
                        style: 'currency',
                        currency: 'RUB',
                        minimumFractionDigits: 0,
                      }).format(product.price)}
                    </p>
                  </div>
                </div>
              ))}
              {wishlist.length > 3 && (
                <button
                  onClick={() => router.push('/wishlist')}
                  className="w-full text-pink-500 font-semibold text-sm py-2"
                >
                  Показать все ({wishlist.length})
                </button>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-800">Мои заказы</h3>
            {orders.length > 0 && (
              <span className="text-sm text-gray-500">{orders.length} заказов</span>
            )}
          </div>
          {orders.length === 0 ? (
            <p className="text-gray-500 text-sm">У вас пока нет заказов</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 3).map((order) => (
                <div
                  key={order.id}
                  onClick={() => router.push(`/orders/${order.id}`)}
                  className="p-3 rounded-xl border border-gray-200 hover:border-pink-300 cursor-pointer transition-all hover:bg-pink-50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">Заказ #{order.id.split('-')[1]}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('ru-RU', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-pink-600">
                        {new Intl.NumberFormat('ru-RU', {
                          style: 'currency',
                          currency: 'RUB',
                          minimumFractionDigits: 0,
                        }).format(order.finalTotal)}
                      </p>
                      <p className={`text-xs font-medium ${
                        order.status === 'delivered' ? 'text-green-600' :
                        order.status === 'shipped' ? 'text-blue-600' :
                        order.status === 'processing' ? 'text-yellow-600' :
                        order.status === 'cancelled' ? 'text-red-600' :
                        'text-gray-600'
                      }`}>
                        {order.status === 'pending' && 'Ожидает обработки'}
                        {order.status === 'processing' && 'В обработке'}
                        {order.status === 'shipped' && 'Отправлен'}
                        {order.status === 'delivered' && 'Доставлен'}
                        {order.status === 'cancelled' && 'Отменен'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{order.items.length} товар{order.items.length > 1 ? 'ов' : ''}</span>
                    <span>•</span>
                    <span>{order.deliveryData.deliveryType === 'courier' ? 'Курьером' : 'Самовывоз'}</span>
                  </div>
                </div>
              ))}
              {orders.length > 3 && (
                <button
                  onClick={() => router.push('/orders')}
                  className="w-full text-pink-500 font-semibold text-sm py-2 hover:text-pink-600 transition-colors"
                >
                  Показать все ({orders.length})
                </button>
              )}
            </div>
          )}
        </div>
        <div className="bg-white rounded-2xl p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Настройки</h3>
          <p className="text-gray-500 text-sm">Настройки приложения</p>
        </div>
        <div className="bg-white rounded-2xl p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Помощь</h3>
          <p className="text-gray-500 text-sm">Связаться с поддержкой</p>
        </div>
      </div>

      <BottomNavigation activeTab="profile" />
    </div>
  );
}

