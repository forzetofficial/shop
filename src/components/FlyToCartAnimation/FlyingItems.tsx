import React from 'react';
import { useFlyToCart } from '../../context/FlyToCartContext';
import styles from './FlyingItems.module.css';

const FlyingItems: React.FC = () => {
  const { flyItems } = useFlyToCart();

  return (
    <>
      {flyItems.map(item => {
        const cartIcon = document.querySelector('[data-cart-icon]');
        let endX = window.innerWidth - 100;
        let endY = 30;
        
        if (cartIcon) {
          const rect = cartIcon.getBoundingClientRect();
          endX = rect.left + rect.width / 2;
          endY = rect.top + rect.height / 2;
        }

        return (
          <div
            key={item.id}
            className={styles.flyingItem}
            style={{
              left: item.startX,
              top: item.startY,
              ['--end-x' as string]: `${endX}px`,
              ['--end-y' as string]: `${endY}px`,
              ['--start-x' as string]: `${item.startX}px`,
              ['--start-y' as string]: `${item.startY}px`,
            }}
          >
            <img src={item.image} alt="" />
          </div>
        );
      })}
    </>
  );
};

export default FlyingItems;
