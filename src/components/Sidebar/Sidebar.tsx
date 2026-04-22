import React from 'react';
import { categories } from '../../data/products';
import styles from './Sidebar.module.css';

interface SidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  minPrice: string;
  onMinPriceChange: (price: string) => void;
  maxPrice: string;
  onMaxPriceChange: (price: string) => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  selectedCategory,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  minRating,
  onRatingChange
}) => {
  const renderRatingStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Категории</h3>
        <div className={styles.categoryList}>
          {categories.map(category => (
            <button
              key={category}
              className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Цена, ₽</h3>
        <div className={styles.priceInputs}>
          <input
            type="number"
            placeholder="От"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            className={styles.priceInput}
            min="0"
          />
          <span className={styles.priceSeparator}>—</span>
          <input
            type="number"
            placeholder="До"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            className={styles.priceInput}
            min="0"
          />
        </div>
      </div>

      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Рейтинг</h3>
        <div className={styles.ratingList}>
          {[4, 3, 2, 1].map(rating => (
            <button
              key={rating}
              className={`${styles.ratingBtn} ${minRating === rating ? styles.active : ''}`}
              onClick={() => onRatingChange(minRating === rating ? 0 : rating)}
            >
              <span className={styles.ratingStars}>
                {renderRatingStars(rating)}
              </span>
              <span className={styles.ratingText}>и выше</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
