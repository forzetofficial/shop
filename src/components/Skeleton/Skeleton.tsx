import React from 'react';
import styles from './Skeleton.module.css';

export const SkeletonCard: React.FC = () => {
  return (
    <div className={styles.card}>
      <div className={styles.image} />
      <div className={styles.content}>
        <div className={styles.title} />
        <div className={styles.rating} />
        <div className={styles.footer}>
          <div className={styles.price} />
          <div className={styles.button} />
        </div>
      </div>
    </div>
  );
};

export const SkeletonProductPage: React.FC = () => {
  return (
    <div className={styles.productPage}>
      <div className={styles.imageSection}>
        <div className={styles.mainImage} />
      </div>
      <div className={styles.infoSection}>
        <div className={styles.title} />
        <div className={styles.rating} />
        <div className={styles.price} />
        <div className={styles.description} />
        <div className={styles.button} />
      </div>
    </div>
  );
};

export const SkeletonCart: React.FC = () => {
  return (
    <div className={styles.cart}>
      {[1, 2, 3].map(i => (
        <div key={i} className={styles.cartItem}>
          <div className={styles.itemImage} />
          <div className={styles.itemInfo}>
            <div className={styles.itemTitle} />
            <div className={styles.itemPrice} />
          </div>
        </div>
      ))}
    </div>
  );
};
