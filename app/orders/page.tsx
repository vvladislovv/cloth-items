'use client';

import { useRouter } from 'next/navigation';
import BottomNavigation from '@/components/BottomNavigation';
import { useOrders } from '@/hooks/useOrders';
import { Order } from '@/types';

export default function OrdersPage() {
  const router = useRouter();
  const { orders } = useOrders();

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
        return 'text-green-600 bg-green-50';
      case 'shipped':
        return 'text-blue-600 bg-blue-50';
      case 'processing':
        return 'text-yellow-600 bg-yellow-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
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
        <h1 className="text-xl font-bold text-gray-800">Мои заказы</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 py-4">
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-500 text-lg mb-2">У вас пока нет заказов</p>
            <p className="text-gray-400 text-sm mb-6">Начните делать покупки!</p>
            <button
              onClick={() => router.push('/')}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95 hover:bg-pink-600"
            >
              Перейти к покупкам
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order, index) => (
              <div
                key={order.id}
                onClick={() => router.push(`/orders/${order.id}`)}
                className="bg-white rounded-2xl p-4 border border-gray-200 hover:border-pink-300 cursor-pointer transition-all hover:bg-pink-50 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-800 mb-1">
                      Заказ #{order.id.split('-')[1]}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('ru-RU', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  {order.items.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">👕</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatPrice(item.product.price)} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                  {order.items.length > 2 && (
                    <p className="text-xs text-gray-500 pl-12">
                      и еще {order.items.length - 2} товар{order.items.length - 2 > 1 ? 'ов' : ''}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-500">
                    {order.items.length} товар{order.items.length > 1 ? 'ов' : ''} • {order.deliveryData.deliveryType === 'courier' ? 'Курьером' : 'Самовывоз'}
                  </div>
                  <div className="text-lg font-bold text-pink-600">
                    {formatPrice(order.finalTotal)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNavigation activeTab="profile" />
    </div>
  );
}

