import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface FlyItem {
  id: number;
  startX: number;
  startY: number;
  image: string;
}

interface FlyToCartContextType {
  flyItems: FlyItem[];
  startFly: (startX: number, startY: number, image: string) => void;
}

const FlyToCartContext = createContext<FlyToCartContextType | undefined>(undefined);

export const useFlyToCart = (): FlyToCartContextType => {
  const context = useContext(FlyToCartContext);
  if (!context) {
    throw new Error('useFlyToCart must be used within FlyToCartProvider');
  }
  return context;
};

export const FlyToCartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [flyItems, setFlyItems] = useState<FlyItem[]>([]);

  const startFly = useCallback((startX: number, startY: number, image: string) => {
    const id = Date.now();
    setFlyItems(prev => [...prev, { id, startX, startY, image }]);
    setTimeout(() => {
      setFlyItems(prev => prev.filter(item => item.id !== id));
    }, 800);
  }, []);

  return (
    <FlyToCartContext.Provider value={{ flyItems, startFly }}>
      {children}
    </FlyToCartContext.Provider>
  );
};
