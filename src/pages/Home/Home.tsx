import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import Sidebar from '../../components/Sidebar/Sidebar';
import { SkeletonCard } from '../../components/Skeleton/Skeleton';
import styles from './Home.module.css';

const Home: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'Все');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
    const matchesMinPrice = !minPrice || product.price >= Number(minPrice);
    const matchesMaxPrice = !maxPrice || product.price <= Number(maxPrice);
    const matchesRating = product.rating >= minRating;
    
    return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice && matchesRating;
  });

  return (
    <div className={styles.home}>
      <div className={styles.container}>
        <Sidebar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          minPrice={minPrice}
          onMinPriceChange={setMinPrice}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          minRating={minRating}
          onRatingChange={setMinRating}
        />
        
        <main className={styles.main}>
          <div className={styles.header}>
            <h1 className={styles.title}>
              {selectedCategory === 'Все' ? 'Все товары' : selectedCategory}
            </h1>
            <span className={styles.count}>
              {filteredProducts.length} товаров
            </span>
          </div>

          {loading ? (
            <div className={styles.grid}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className={styles.grid}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🔍</span>
              <h3 className={styles.emptyTitle}>Товары не найдены</h3>
              <p className={styles.emptyText}>
                Попробуйте изменить параметры поиска или фильтры
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
