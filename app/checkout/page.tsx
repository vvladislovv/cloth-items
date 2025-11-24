'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import PaymentMethods from '@/components/PaymentMethods';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';
import { paymentMethods } from '@/lib/data';
import { Order, Notification, User } from '@/types';
import { storage, STORAGE_KEYS } from '@/lib/storage';

type CheckoutStep = 'payment' | 'delivery' | 'confirm' | 'success';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getTotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [step, setStep] = useState<CheckoutStep>('payment');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [deliveryData, setDeliveryData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    deliveryType: 'courier' as 'courier' | 'pickup',
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const total = getTotal();
  const deliveryCost = deliveryData.deliveryType === 'courier' ? 500 : 0;
  const finalTotal = total + deliveryCost;

  const handlePaymentNext = () => {
    if (!selectedPaymentMethod) {
      alert('Пожалуйста, выберите способ оплаты');
      return;
    }
    setStep('delivery');
  };

  const handleDeliveryNext = () => {
    if (!deliveryData.name || !deliveryData.phone || !deliveryData.address) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }
    setStep('confirm');
  };

  const handleConfirmOrder = () => {
    // Создаем заказ
    const order: Order = {
      id: 'ORD-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
      items: [...cart],
      total,
      deliveryCost,
      finalTotal,
      paymentMethod: selectedPaymentMethod || '',
      deliveryData: { ...deliveryData },
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      trackingNumber: 'TRK' + Math.random().toString(36).substring(2, 12).toUpperCase(),
    };

    // Сохраняем заказ
    addOrder(order);

    // Создаем уведомление о заказе
    const notifications = storage.get<Notification[]>(STORAGE_KEYS.NOTIFICATIONS) || [];
    const newNotification: Notification = {
      id: 'notif-' + Date.now(),
      title: 'Заказ оформлен!',
      message: `Ваш заказ #${order.id.split('-')[1]} успешно оформлен. Сумма: ${formatPrice(order.finalTotal)}`,
      type: 'order',
      read: false,
      createdAt: new Date().toISOString(),
    };
    storage.set(STORAGE_KEYS.NOTIFICATIONS, [newNotification, ...notifications]);

    // Обновляем бонусные баллы (5% от суммы заказа)
    const user = storage.get<User>(STORAGE_KEYS.USER);
    if (user) {
      const bonusPoints = Math.floor(order.finalTotal * 0.05);
      const updatedUser: User = {
        ...user,
        bonusPoints: (user.bonusPoints || 0) + bonusPoints,
      };
      storage.set(STORAGE_KEYS.USER, updatedUser);
    }

    // Симуляция оплаты
    setTimeout(() => {
      clearCart();
      setStep('success');
      
      // Автоматически обновляем статус заказа через некоторое время (для демо)
      setTimeout(() => {
        const current = storage.get<Order[]>(STORAGE_KEYS.ORDERS) || [];
        const updated = current.map((o) =>
          o.id === order.id
            ? { ...o, status: 'processing' as Order['status'], updatedAt: new Date().toISOString() }
            : o
        );
        storage.set(STORAGE_KEYS.ORDERS, updated);
      }, 3000);
      
      setTimeout(() => {
        const current = storage.get<Order[]>(STORAGE_KEYS.ORDERS) || [];
        const updated = current.map((o) =>
          o.id === order.id
            ? { ...o, status: 'shipped' as Order['status'], updatedAt: new Date().toISOString() }
            : o
        );
        storage.set(STORAGE_KEYS.ORDERS, updated);
      }, 10000);
    }, 1500);
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-white pb-20 flex items-center justify-center page-transition">
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-scaleIn">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-green-500">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Заказ оформлен!</h1>
          <p className="text-gray-600 mb-6">Мы свяжемся с вами для подтверждения заказа</p>
          <button
            onClick={() => router.push('/')}
            className="bg-pink-500 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-pink-600 transition-all duration-200 active:scale-95"
          >
            Вернуться к покупкам
          </button>
        </div>
        <BottomNavigation activeTab="cart" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 page-transition">
      <div className="bg-white px-4 pt-4 pb-3 flex items-center justify-between border-b border-gray-200">
        <button
          onClick={() => {
            if (step === 'payment') {
              router.back();
            } else if (step === 'delivery') {
              setStep('payment');
            } else {
              setStep('delivery');
            }
          }}
          className="p-2 -ml-2 transition-all duration-200 active:scale-90 hover:bg-gray-100 rounded-full"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-800">
          {step === 'payment' && 'Оплата'}
          {step === 'delivery' && 'Доставка'}
          {step === 'confirm' && 'Подтверждение'}
        </h1>
        <div className="w-10" />
      </div>

      {/* Прогресс-бар */}
      <div className="bg-white px-4 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {[
            { key: 'payment', label: 'Оплата' },
            { key: 'delivery', label: 'Доставка' },
            { key: 'confirm', label: 'Подтверждение' },
          ].map((s, index) => {
            const stepIndex = ['payment', 'delivery', 'confirm'].indexOf(step);
            const isActive = index <= stepIndex;
            const isCurrent = s.key === step;
            return (
              <div key={s.key} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 ${
                      isActive
                        ? 'bg-pink-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {isActive && index < stepIndex ? '✓' : index + 1}
                  </div>
                  <span className={`text-xs mt-1 ${isCurrent ? 'text-pink-500 font-semibold' : 'text-gray-500'}`}>
                    {s.label}
                  </span>
                </div>
                {index < 2 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded transition-all duration-300 ${
                      index < stepIndex ? 'bg-pink-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-4">
        {step === 'payment' && (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 font-medium">Итого:</span>
                <span className="text-2xl font-bold text-gray-800">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4">
              <PaymentMethods
                selectedMethod={selectedPaymentMethod}
                onSelectMethod={setSelectedPaymentMethod}
              />
              <button
                onClick={handlePaymentNext}
                disabled={!selectedPaymentMethod}
                className="w-full bg-pink-500 text-white rounded-xl py-4 font-semibold text-lg shadow-lg hover:bg-pink-600 active:scale-95 transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Продолжить
              </button>
            </div>
          </div>
        )}

        {step === 'delivery' && (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-2xl p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-4">Тип доставки</h3>
              <div className="space-y-2 mb-6">
                <button
                  onClick={() => setDeliveryData({ ...deliveryData, deliveryType: 'courier' })}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    deliveryData.deliveryType === 'courier'
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-800">Курьером</div>
                      <div className="text-sm text-gray-500">Доставка на дом - 500₽</div>
                    </div>
                    {deliveryData.deliveryType === 'courier' && (
                      <div className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
                <button
                  onClick={() => setDeliveryData({ ...deliveryData, deliveryType: 'pickup' })}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    deliveryData.deliveryType === 'pickup'
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-800">Самовывоз</div>
                      <div className="text-sm text-gray-500">Бесплатно</div>
                    </div>
                    {deliveryData.deliveryType === 'pickup' && (
                      <div className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              </div>

              <h3 className="font-semibold text-gray-800 mb-4">Данные для доставки</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="ФИО *"
                  value={deliveryData.name}
                  onChange={(e) => setDeliveryData({ ...deliveryData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800 placeholder-gray-400"
                />
                <input
                  type="tel"
                  placeholder="Телефон *"
                  value={deliveryData.phone}
                  onChange={(e) => setDeliveryData({ ...deliveryData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800 placeholder-gray-400"
                />
                <input
                  type="text"
                  placeholder="Город *"
                  value={deliveryData.city}
                  onChange={(e) => setDeliveryData({ ...deliveryData, city: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800 placeholder-gray-400"
                />
                <input
                  type="text"
                  placeholder="Адрес доставки *"
                  value={deliveryData.address}
                  onChange={(e) => setDeliveryData({ ...deliveryData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800 placeholder-gray-400"
                />
                <input
                  type="text"
                  placeholder="Индекс"
                  value={deliveryData.postalCode}
                  onChange={(e) => setDeliveryData({ ...deliveryData, postalCode: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800 placeholder-gray-400"
                />
              </div>
            </div>
            <button
              onClick={handleDeliveryNext}
              className="w-full mt-4 bg-pink-500 text-white rounded-xl py-4 font-semibold text-lg shadow-lg hover:bg-pink-600 active:scale-95 transition-all duration-200"
            >
              Продолжить
            </button>
          </div>
        )}

        {step === 'confirm' && (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-2xl p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-4">Товары</h3>
              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center">
                      <span className="text-2xl">👕</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{item.product.name}</p>
                      <p className="text-pink-600 font-semibold">{formatPrice(item.product.price)}</p>
                    </div>
                    <p className="text-gray-600">x{item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-4">Доставка</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Получатель:</span>
                  <span className="text-gray-800 font-medium">{deliveryData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Телефон:</span>
                  <span className="text-gray-800 font-medium">{deliveryData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Адрес:</span>
                  <span className="text-gray-800 font-medium text-right">
                    {deliveryData.city}, {deliveryData.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Способ доставки:</span>
                  <span className="text-gray-800 font-medium">
                    {deliveryData.deliveryType === 'courier' ? 'Курьером' : 'Самовывоз'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-4">Оплата</h3>
              <div className="flex items-center gap-3">
                <div className="text-2xl">
                  {paymentMethods.find((m) => m.id === selectedPaymentMethod)?.icon}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">
                    {paymentMethods.find((m) => m.id === selectedPaymentMethod)?.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {paymentMethods.find((m) => m.id === selectedPaymentMethod)?.description}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 mb-4">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Товары:</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Доставка:</span>
                  <span>{formatPrice(deliveryCost)}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between">
                  <span className="font-semibold text-gray-800">Итого:</span>
                  <span className="text-2xl font-bold text-pink-600">{formatPrice(finalTotal)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirmOrder}
              className="w-full bg-pink-500 text-white rounded-xl py-4 font-semibold text-lg shadow-lg hover:bg-pink-600 active:scale-95 transition-all duration-200"
            >
              Оплатить {formatPrice(finalTotal)}
            </button>
          </div>
        )}
      </div>

      <BottomNavigation activeTab="cart" />
    </div>
  );
}

