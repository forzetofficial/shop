import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.css';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const prevItemsCount = React.useRef(0);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (totalItems > prevItemsCount.current) {
      setCartPulse(true);
      setTimeout(() => setCartPulse(false), 600);
    }
    prevItemsCount.current = totalItems;
  }, [totalItems]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <div className={styles.topStrip} />
      
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          {/* LEFT: Logo */}
          <div className={styles.leftSection}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIconWrapper}>
                <span className={styles.logoIcon}>🔥</span>
                <div className={styles.logoGlow} />
              </div>
              <div className={styles.logoTextContainer}>
                <span className={styles.logoText}>SHOP</span>
                <span className={styles.logoTextAccent}>HUB</span>
              </div>
            </Link>
          </div>

          {/* CENTER: Search */}
          <div className={styles.centerSection}>
            <div className={styles.searchBar}>
              <input
                type="text"
                placeholder="Найти товар..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className={styles.searchInput}
              />
              <button className={styles.searchBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT: Actions */}
          <div className={styles.rightSection}>
            {user ? (
              <Link to="/profile" className={styles.actionBtn}>
                <div className={styles.actionIcon}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <span className={styles.actionLabel}>{user.login}</span>
              </Link>
            ) : (
              <Link to="/login" className={styles.actionBtn}>
                <div className={styles.actionIcon}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                </div>
                <span className={styles.actionLabel}>Войти</span>
              </Link>
            )}

            <Link to="/cart" className={`${styles.cartBtn} ${cartPulse ? styles.cartPulse : ''}`}>
              <div className={styles.cartIconWrapper} data-cart-icon>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <div className={styles.cartGlow} />
              </div>
              {totalItems > 0 && (
                <span className={styles.cartBadge}>{totalItems}</span>
              )}
              <span className={styles.actionLabel}>Корзина</span>
            </Link>

            {user && (
              <button onClick={handleLogout} className={`${styles.actionBtn} ${styles.logoutBtn}`}>
                <div className={styles.actionIcon}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </div>
              </button>
            )}

            <button
              className={styles.mobileMenuBtn}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className={`${styles.menuLine} ${mobileMenuOpen ? styles.menuLineOpen : ''}`} />
              <span className={`${styles.menuLine} ${mobileMenuOpen ? styles.menuLineOpen2 : ''}`} />
              <span className={`${styles.menuLine} ${mobileMenuOpen ? styles.menuLineOpen3 : ''}`} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
          <div className={styles.navContainer}>
            <Link to="/" className={styles.navLink}>
              <span className={styles.navLinkBg} />
              <span className={styles.navLinkText}>Главная</span>
            </Link>
            <Link to="/?category=Электроника" className={styles.navLink}>
              <span className={styles.navLinkBg} />
              <span className={styles.navLinkText}>Электроника</span>
            </Link>
            <Link to="/?category=Одежда" className={styles.navLink}>
              <span className={styles.navLinkBg} />
              <span className={styles.navLinkText}>Одежда</span>
            </Link>
            <Link to="/?category=Обувь" className={styles.navLink}>
              <span className={styles.navLinkBg} />
              <span className={styles.navLinkText}>Обувь</span>
            </Link>
            <Link to="/?category=Аксессуары" className={styles.navLink}>
              <span className={styles.navLinkBg} />
              <span className={styles.navLinkText}>Аксессуары</span>
            </Link>
            <Link to="/?category=Дом" className={styles.navLink}>
              <span className={styles.navLinkBg} />
              <span className={styles.navLinkText}>Для дома</span>
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
