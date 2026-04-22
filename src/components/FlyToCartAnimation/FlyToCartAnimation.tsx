import React, { useRef, useState } from 'react';
import { useFlyToCart } from '../../context/FlyToCartContext';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types';
import styles from './FlyToCartAnimation.module.css';

interface FlyToCartAnimationProps {
  product: Product;
  children: (onClick: (e: React.MouseEvent) => void, isAdded: boolean) => React.ReactNode;
}

const FlyToCartAnimation: React.FC<FlyToCartAnimationProps> = ({ product, children }) => {
  const { startFly } = useFlyToCart();
  const { addToCart } = useCart();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isAdded, setIsAdded] = useState(false);

  const handleClick = (_e: React.MouseEvent) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const cartIcon = document.querySelector('[data-cart-icon]');
    
    if (cartIcon) {
      startFly(rect.left + rect.width / 2, rect.top + rect.height / 2, product.image);
    }

    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <>
      <button ref={buttonRef} onClick={handleClick} className={styles.hiddenTrigger}>
        {children(handleClick, isAdded)}
      </button>
    </>
  );
};

export default FlyToCartAnimation;
