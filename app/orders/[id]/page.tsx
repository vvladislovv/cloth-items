'use client';

import { useParams, useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import { useOrders } from '@/hooks/useOrders';
import { Order } from '@/types';
import { paymentMethods } from '@/lib/data';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { orders, getOrderById } = useOrders();
  const order = getOrderById(params.id as string);
  
  // Обновляем заказ при изменении orders
  const currentOrder = orders.find((o) => o.id === params.id) || order;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'shipped':
        return 'bg-blue-100 text-blue-700';
      case 'processing':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'Ожидает обработки';
      case 'processing':
        return 'В обработке';
      case 'shipped':
        return 'Отправлен';
      case 'delivered':
        return 'Доставлен';
      case 'cancelled':
        return 'Отменен';
      default:
        return status;
    }
  };

  if (!currentOrder) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Заказ не найден</p>
          <button
            onClick={() => router.back()}
            className="text-pink-500 font-semibold"
          >
            Назад
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 page-transition">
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
        <h1 className="text-xl font-bold text-gray-800">Заказ #{currentOrder.id.split('-')[1]}</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Статус заказа */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-800">Статус заказа</h3>
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(currentOrder.status)}`}>
              {getStatusText(currentOrder.status)}
            </div>
          </div>
          {currentOrder.trackingNumber && (
            <p className="text-sm text-gray-600 mt-2">
              Трек-номер: <span className="font-mono font-semibold">{currentOrder.trackingNumber}</span>
            </p>
          )}
        </div>

        {/* Товары */}
        <div className="bg-white rounded-2xl p-4">
          <h3 className="font-semibold text-gray-800 mb-4">Товары</h3>
          <div className="space-y-3">
            {currentOrder.items.map((item, index) => (
              <div key={index} className="flex items-center gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">👕</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 text-sm mb-1">{item.product.name}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {item.selectedSize && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        Размер: {item.selectedSize}
                      </span>
                    )}
                    {item.selectedColor && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        Цвет: {item.selectedColor}
                      </span>
                    )}
                  </div>
                  <p className="text-pink-600 font-semibold text-sm mt-1">
                    {formatPrice(item.product.price)} × {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Доставка */}
        <div className="bg-white rounded-2xl p-4">
          <h3 className="font-semibold text-gray-800 mb-4">Доставка</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Получатель:</span>
              <span className="text-gray-800 font-medium">{currentOrder.deliveryData.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Телефон:</span>
              <span className="text-gray-800 font-medium">{currentOrder.deliveryData.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Адрес:</span>
              <span className="text-gray-800 font-medium text-right">
                {currentOrder.deliveryData.city}, {currentOrder.deliveryData.address}
              </span>
            </div>
            {currentOrder.deliveryData.postalCode && (
              <div className="flex justify-between">
                <span className="text-gray-600">Индекс:</span>
                <span className="text-gray-800 font-medium">{currentOrder.deliveryData.postalCode}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Способ доставки:</span>
              <span className="text-gray-800 font-medium">
                {currentOrder.deliveryData.deliveryType === 'courier' ? 'Курьером' : 'Самовывоз'}
              </span>
            </div>
          </div>
        </div>

        {/* Оплата */}
        <div className="bg-white rounded-2xl p-4">
          <h3 className="font-semibold text-gray-800 mb-4">Оплата</h3>
            <div className="flex items-center gap-3">
              <div className="text-2xl">
                {paymentMethods.find((m) => m.id === currentOrder.paymentMethod)?.icon}
              </div>
              <div>
                <div className="font-semibold text-gray-800">
                  {paymentMethods.find((m) => m.id === currentOrder.paymentMethod)?.name}
                </div>
                <div className="text-sm text-gray-500">
                  {paymentMethods.find((m) => m.id === currentOrder.paymentMethod)?.description}
                </div>
              </div>
            </div>
        </div>

        {/* Итого */}
        <div className="bg-white rounded-2xl p-4">
          <div className="space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Товары:</span>
              <span>{formatPrice(currentOrder.total)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Доставка:</span>
              <span>{formatPrice(currentOrder.deliveryCost)}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between">
              <span className="font-semibold text-gray-800">Итого:</span>
              <span className="text-2xl font-bold text-pink-600">{formatPrice(currentOrder.finalTotal)}</span>
            </div>
          </div>
        </div>

        {/* Дата заказа */}
        <div className="bg-white rounded-2xl p-4">
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              Дата заказа: {new Date(currentOrder.createdAt).toLocaleDateString('ru-RU', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
            {currentOrder.updatedAt !== currentOrder.createdAt && (
              <p>
                Обновлено: {new Date(currentOrder.updatedAt).toLocaleDateString('ru-RU', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            )}
          </div>
        </div>
      </div>

      <BottomNavigation activeTab="profile" />
    </div>
  );
}

