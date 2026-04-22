import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Order, CartItem, DeliveryAddress, OrderContextType } from '../types';

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
};

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('orders');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const createOrder = (items: CartItem[], total: number, address: DeliveryAddress, userId: string): string => {
    const order: Order = {
      id: Date.now().toString(),
      userId,
      items: items.map(item => ({
        product: item.product,
        quantity: item.quantity,
        price: item.product.price
      })),
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
      deliveryAddress: address
    };
    setOrders(prev => [...prev, order]);
    return order.id;
  };

  const payOrder = (orderId: string) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status: 'shipping' as const, paidAt: new Date().toISOString() }
          : order
      )
    );
  };

  const markPickedUp = (orderId: string) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status: 'picked_up' as const, pickedUpAt: new Date().toISOString() }
          : order
      )
    );
  };

  const getUserOrders = (): Order[] => {
    return orders;
  };

  return (
    <OrderContext.Provider value={{ orders, createOrder, payOrder, markPickedUp, getUserOrders }}>
      {children}
    </OrderContext.Provider>
  );
};
