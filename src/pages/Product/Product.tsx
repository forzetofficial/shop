import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import type { Review } from '../../types';
import RippleButton from '../../components/RippleButton';
import { SkeletonProductPage } from '../../components/Skeleton/Skeleton';
import styles from './Product.module.css';

const Product: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, text: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  const product = products.find(p => p.id === id);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Товар не найден</h2>
        <RippleButton onClick={() => navigate('/')}>На главную</RippleButton>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newReview.text.trim()) return;
    
    const review: Review = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.login,
      rating: newReview.rating,
      text: newReview.text,
      date: new Date().toISOString().split('T')[0]
    };

    product.reviews.push(review);
    setNewReview({ rating: 5, text: '' });
    setShowReviewForm(false);
  };

  const renderStars = (rating: number, interactive = false, onChange?: (rating: number) => void) => {
    return (
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className={`${styles.star} ${star <= rating ? styles.starFilled : styles.starEmpty} ${interactive ? styles.starInteractive : ''}`}
            onClick={() => interactive && onChange?.(star)}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  if (loading) {
    return <SkeletonProductPage />;
  }

  return (
    <div className={styles.productPage}>
      <div className={styles.container}>
        <div className={styles.productSection}>
          <div className={styles.imageSection}>
            <img src={product.images[0]} alt={product.name} className={styles.mainImage} />
          </div>

          <div className={styles.infoSection}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.title}>{product.name}</h1>
            
            <div className={styles.ratingBlock}>
              {renderStars(Math.round(product.rating))}
              <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
              <span className={styles.reviewCount}>({product.reviews.length} отзывов)</span>
            </div>

            <div className={styles.priceBlock}>
              <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>
            </div>

            <p className={styles.description}>{product.description}</p>

            <RippleButton 
              onClick={handleAddToCart} 
              className={`${styles.addToCartBtn} ${addedToCart ? styles.added : ''}`}
            >
              {addedToCart ? '✓ Добавлено' : '🛒 В корзину'}
            </RippleButton>
          </div>
        </div>

        <div className={styles.reviewsSection}>
          <div className={styles.reviewsHeader}>
            <h2 className={styles.reviewsTitle}>Отзывы</h2>
            {user && (
              <RippleButton 
                onClick={() => setShowReviewForm(!showReviewForm)}
                className={styles.writeReviewBtn}
              >
                Написать отзыв
              </RippleButton>
            )}
          </div>

          {!user && (
            <div className={styles.loginPrompt}>
              <p>Войдите, чтобы оставить отзыв</p>
              <RippleButton onClick={() => navigate('/login')}>Войти</RippleButton>
            </div>
          )}

          {showReviewForm && user && (
            <form onSubmit={handleAddReview} className={styles.reviewForm}>
              <div className={styles.formField}>
                <label>Ваша оценка:</label>
                {renderStars(newReview.rating, true, (rating) => setNewReview({ ...newReview, rating }))}
              </div>
              <div className={styles.formField}>
                <label>Текст отзыва:</label>
                <textarea
                  value={newReview.text}
                  onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                  className={styles.textarea}
                  placeholder="Расскажите о вашем опыте использования товара"
                  rows={4}
                  required
                />
              </div>
              <div className={styles.formActions}>
                <RippleButton type="submit">Отправить</RippleButton>
                <button 
                  type="button" 
                  className={styles.cancelBtn}
                  onClick={() => setShowReviewForm(false)}
                >
                  Отмена
                </button>
              </div>
            </form>
          )}

          <div className={styles.reviewsList}>
            {product.reviews.length > 0 ? (
              product.reviews.map(review => (
                <div key={review.id} className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.reviewAuthor}>
                      <span className={styles.authorAvatar}>{review.userName[0].toUpperCase()}</span>
                      <span className={styles.authorName}>{review.userName}</span>
                    </div>
                    <span className={styles.reviewDate}>{new Date(review.date).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <div className={styles.reviewRating}>
                    {renderStars(review.rating)}
                  </div>
                  <p className={styles.reviewText}>{review.text}</p>
                </div>
              ))
            ) : (
              <div className={styles.noReviews}>
                <p>Пока нет отзывов. Будьте первым!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
