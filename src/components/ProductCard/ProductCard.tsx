import React from 'react';
import { Link } from 'react-router-dom';
import { useFlyToCart } from '../../context/FlyToCartContext';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { startFly } = useFlyToCart();
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = React.useState(false);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= Math.round(rating) ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      );
    }
    return stars;
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const cartIcon = document.querySelector('[data-cart-icon]');

    if (cartIcon) {
      startFly(rect.left + rect.width / 2, rect.top + rect.height / 2, product.image);
    }

    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div ref={cardRef} className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageContainer}>
          <img src={product.image} alt={product.name} className={styles.image} />
          {product.discount && product.discount > 0 && (
            <div className={styles.discountBadge}>-{product.discount}%</div>
          )}
          <div className={styles.overlay}>
            <span className={styles.quickView}>Подробнее</span>
          </div>
        </div>
      </Link>

      <div className={styles.content}>
        <span className={styles.categoryTag}>{product.category}</span>
        <Link to={`/product/${product.id}`} className={styles.nameLink}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>

        <div className={styles.rating}>
          {renderStars(product.rating)}
          <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
          <span className={styles.reviewCount}>({product.reviews.length})</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            {product.oldPrice && product.oldPrice > product.price ? (
              <>
                <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>
                <span className={styles.oldPrice}>{product.oldPrice.toLocaleString('ru-RU')} ₽</span>
              </>
            ) : (
              <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>
            )}
          </div>
          <button
            ref={buttonRef}
            onClick={handleAddToCart}
            className={`${styles.addButton} ${isAdded ? styles.added : ''}`}
          >
            {isAdded ? '✓' : '🛒'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
