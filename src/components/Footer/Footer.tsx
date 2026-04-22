import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerLogo}>🔥 ShopHub</h3>
            <p className={styles.footerText}>
              Современный интернет-магазин с широким ассортиментом товаров.
            </p>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Покупателям</h4>
            <ul className={styles.footerLinks}>
              <li><Link to="/" onClick={scrollToTop}>Главная</Link></li>
              <li><Link to="/?category=Электроника" onClick={scrollToTop}>Электроника</Link></li>
              <li><Link to="/?category=Одежда" onClick={scrollToTop}>Одежда</Link></li>
              <li><Link to="/?category=Обувь" onClick={scrollToTop}>Обувь</Link></li>
              <li><Link to="/?category=Аксессуары" onClick={scrollToTop}>Аксессуары</Link></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Категории</h4>
            <ul className={styles.footerLinks}>
              <li><Link to="/?category=Смартфоны" onClick={scrollToTop}>Смартфоны</Link></li>
              <li><Link to="/?category=Ноутбуки" onClick={scrollToTop}>Ноутбуки</Link></li>
              <li><Link to="/?category=Кроссовки" onClick={scrollToTop}>Кроссовки</Link></li>
              <li><Link to="/?category=Кухня" onClick={scrollToTop}>Кухня</Link></li>
              <li><Link to="/?category=Фитнес" onClick={scrollToTop}>Фитнес</Link></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Контакты</h4>
            <p className={styles.footerText}>📞 8-800-123-45-67</p>
            <p className={styles.footerText}>📧 support@shophub.ru</p>
            <p className={styles.footerText}>🕐 Пн-Вс: 9:00 - 21:00</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2024 ShopHub. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
