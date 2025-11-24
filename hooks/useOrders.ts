'use client';

import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { Order } from '@/types';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const loadOrders = () => {
      const saved = storage.get<Order[]>(STORAGE_KEYS.ORDERS) || [];
      // Сортируем по дате создания (новые первые)
      const sorted = saved.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setOrders(sorted);
    };
    loadOrders();
    
    // Обновляем заказы при изменении localStorage
    const handleStorageChange = () => {
      loadOrders();
    };
    window.addEventListener('storage', handleStorageChange);
    
    // Также проверяем изменения периодически (для обновлений в том же окне)
    const interval = setInterval(loadOrders, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const addOrder = (order: Order) => {
    const current = storage.get<Order[]>(STORAGE_KEYS.ORDERS) || [];
    const newOrders = [order, ...current];
    storage.set(STORAGE_KEYS.ORDERS, newOrders);
    setOrders([order, ...orders]);
    return order;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const current = storage.get<Order[]>(STORAGE_KEYS.ORDERS) || [];
    const updated = current.map((order) =>
      order.id === orderId
        ? { ...order, status, updatedAt: new Date().toISOString() }
        : order
    );
    storage.set(STORAGE_KEYS.ORDERS, updated);
    setOrders(updated);
  };

  const getOrderById = (orderId: string) => {
    return orders.find((order) => order.id === orderId);
  };

  return {
    orders,
    addOrder,
    updateOrderStatus,
    getOrderById,
  };
};

