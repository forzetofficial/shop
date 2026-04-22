import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import RippleButton from '../../components/RippleButton';
import { SkeletonCart } from '../../components/Skeleton/Skeleton';
import styles from './Cart.module.css';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SkeletonCart />;
  }

  if (items.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <div className={styles.emptyIcon}>🛒</div>
        <h2 className={styles.emptyTitle}>Корзина пуста</h2>
        <p className={styles.emptyText}>Добавьте товары из каталога</p>
        <Link to="/">
          <RippleButton>Перейти к покупкам</RippleButton>
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>Корзина</h1>
        
        <div className={styles.cartContent}>
          <div className={styles.cartItems}>
            {items.map(item => (
              <div key={item.product.id} className={styles.cartItem}>
                <Link to={`/product/${item.product.id}`} className={styles.itemImageLink}>
                  <img src={item.product.image} alt={item.product.name} className={styles.itemImage} />
                </Link>
                
                <div className={styles.itemInfo}>
                  <Link to={`/product/${item.product.id}`} className={styles.itemNameLink}>
                    <h3 className={styles.itemName}>{item.product.name}</h3>
                  </Link>
                  <span className={styles.itemCategory}>{item.product.category}</span>
                  
                  <div className={styles.itemActions}>
                    <div className={styles.quantityControl}>
                      <button 
                        className={styles.quantityBtn}
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className={styles.quantityValue}>{item.quantity}</span>
                      <button 
                        className={styles.quantityBtn}
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    
                    <button 
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      🗑️ Удалить
                    </button>
                  </div>
                </div>
                
                <div className={styles.itemPriceBlock}>
                  <span className={styles.itemPrice}>
                    {(item.product.price * item.quantity).toLocaleString('ru-RU')} ₽
                  </span>
                  {item.quantity > 1 && (
                    <span className={styles.itemPriceSingle}>
                      {item.product.price.toLocaleString('ru-RU')} ₽ / шт
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cartSummary}>
            <h3 className={styles.summaryTitle}>Итого</h3>
            
            <div className={styles.summaryRow}>
              <span>Товары ({items.reduce((sum, item) => sum + item.quantity, 0)} шт)</span>
              <span>{total.toLocaleString('ru-RU')} ₽</span>
            </div>
            
            <div className={styles.summaryRow}>
              <span>Скидка</span>
              <span className={styles.discount}>0 ₽</span>
            </div>
            
            <div className={styles.totalRow}>
              <span>К оплате</span>
              <span className={styles.totalPrice}>{total.toLocaleString('ru-RU')} ₽</span>
            </div>

            <RippleButton 
              onClick={() => navigate('/checkout')}
              className={styles.checkoutBtn}
            >
              Перейти к оплате
            </RippleButton>
            
            <button className={styles.clearBtn} onClick={clearCart}>
              Очистить корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
