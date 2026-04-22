import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import type { Order } from '../../types';
import RippleButton from '../../components/RippleButton';
import styles from './Profile.module.css';

type TabType = 'profile' | 'pending' | 'shipping' | 'ready' | 'history';

const Profile: React.FC = () => {
  const { user, verifyEmail, logout } = useAuth();
  const { orders, markPickedUp } = useOrders();
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [emailSent, setEmailSent] = useState(false);

  if (!user) return null;

  const handleVerifyEmail = () => {
    setEmailSent(true);
    setTimeout(() => verifyEmail(), 2000);
  };

  const getAge = (birthDate: string): number => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  };

  const userOrders = orders.filter(o => o.userId === user.id || !o.userId);

  const pendingOrders = userOrders.filter(o => o.status === 'pending');
  const shippingOrders = userOrders.filter(o => o.status === 'shipping');
  const readyOrders = userOrders.filter(o => o.status === 'ready');
  const historyOrders = userOrders.filter(o => o.status === 'picked_up');

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Не оплачен';
      case 'paid': return 'Оплачен';
      case 'shipping': return 'В пути';
      case 'ready': return 'В пункте выдачи';
      case 'picked_up': return 'Получен';
      case 'cancelled': return 'Отменён';
      default: return status;
    }
  };

  const getStatusClass = (status: Order['status']) => {
    switch (status) {
      case 'pending': return styles.statusPending;
      case 'shipping': return styles.statusShipping;
      case 'ready': return styles.statusReady;
      case 'picked_up': return styles.statusPickedUp;
      default: return '';
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ru-RU', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const getDeliveryDates = (order: Order) => {
    const created = new Date(order.createdAt);
    const shipping = new Date(created.getTime() + 3 * 24 * 60 * 60 * 1000);
    const ready = new Date(created.getTime() + 5 * 24 * 60 * 60 * 1000);
    return { shipping, ready };
  };

  const renderOrderCard = (order: Order) => {
    const { shipping, ready } = getDeliveryDates(order);

    return (
      <div key={order.id} className={styles.orderCard}>
        <div className={styles.orderHeader}>
          <div className={styles.orderInfo}>
            <span className={styles.orderId}>Заказ #{order.id.slice(-6)}</span>
            <span className={styles.orderDate}>{formatDate(order.createdAt)}</span>
          </div>
          <span className={`${styles.orderStatus} ${getStatusClass(order.status)}`}>
            {getStatusLabel(order.status)}
          </span>
        </div>

        <div className={styles.orderItems}>
          {order.items.map((item, idx) => (
            <div key={idx} className={styles.orderItem}>
              <img src={item.product.image} alt={item.product.name} className={styles.orderItemImage} />
              <div className={styles.orderItemInfo}>
                <span className={styles.orderItemName}>{item.product.name}</span>
                <span className={styles.orderItemQty}>{item.quantity} шт × {item.price.toLocaleString('ru-RU')} ₽</span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.orderDetails}>
          <div className={styles.orderTotal}>
            <span>Итого:</span>
            <span className={styles.orderTotalPrice}>{order.total.toLocaleString('ru-RU')} ₽</span>
          </div>

          {order.deliveryAddress && (
            <div className={styles.orderAddress}>
              📍 {order.deliveryAddress.city}, {order.deliveryAddress.street} {order.deliveryAddress.building}
            </div>
          )}

          <div className={styles.orderTimeline}>
            <div className={styles.timelineItem}>
              <div className={`${styles.timelineDot} ${styles.completed}`}>✓</div>
              <div className={styles.timelineInfo}>
                <span className={styles.timelineLabel}>Заказ оформлен</span>
                <span className={styles.timelineDate}>{formatDate(order.createdAt)}</span>
              </div>
            </div>

            {order.paidAt && (
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineDot} ${styles.completed}`}>✓</div>
                <div className={styles.timelineInfo}>
                  <span className={styles.timelineLabel}>Оплачен</span>
                  <span className={styles.timelineDate}>{formatDate(order.paidAt)}</span>
                </div>
              </div>
            )}

            {(order.status === 'shipping' || order.status === 'ready' || order.status === 'picked_up') && (
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineDot} ${order.status === 'shipping' ? styles.active : styles.completed}`}>
                  {order.status === 'shipping' ? '🚚' : '✓'}
                </div>
                <div className={styles.timelineInfo}>
                  <span className={styles.timelineLabel}>В пути (ожидание)</span>
                  <span className={styles.timelineDate}>{shipping.toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
            )}

            {(order.status === 'ready' || order.status === 'picked_up') && (
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineDot} ${order.status === 'ready' ? styles.active : styles.completed}`}>
                  {order.status === 'ready' ? '📦' : '✓'}
                </div>
                <div className={styles.timelineInfo}>
                  <span className={styles.timelineLabel}>В пункте выдачи</span>
                  <span className={styles.timelineDate}>{ready.toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
            )}

            {order.status === 'picked_up' && order.pickedUpAt && (
              <div className={styles.timelineItem}>
                <div className={`${styles.timelineDot} ${styles.completed}`}>✓</div>
                <div className={styles.timelineInfo}>
                  <span className={styles.timelineLabel}>Забран из пункта выдачи</span>
                  <span className={styles.timelineDate}>{formatDate(order.pickedUpAt)}</span>
                </div>
              </div>
            )}
          </div>

          {order.status === 'ready' && (
            <RippleButton onClick={() => markPickedUp(order.id)} className={styles.pickupBtn}>
              ✓ Забрать из пункта выдачи
            </RippleButton>
          )}
        </div>
      </div>
    );
  };

  const renderEmptyState = (icon: string, title: string, text: string) => (
    <div className={styles.emptyState}>
      <span className={styles.emptyIcon}>{icon}</span>
      <h3 className={styles.emptyTitle}>{title}</h3>
      <p className={styles.emptyText}>{text}</p>
      <Link to="/"><RippleButton>Перейти к покупкам</RippleButton></Link>
    </div>
  );

  return (
    <div className={styles.profilePage}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>Личный кабинет</h1>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${activeTab === 'profile' ? styles.active : ''}`} onClick={() => setActiveTab('profile')}>
            Профиль
          </button>
          <button className={`${styles.tab} ${activeTab === 'pending' ? styles.active : ''}`} onClick={() => setActiveTab('pending')}>
            Не оплачены {pendingOrders.length > 0 && <span className={styles.tabBadge}>{pendingOrders.length}</span>}
          </button>
          <button className={`${styles.tab} ${activeTab === 'shipping' ? styles.active : ''}`} onClick={() => setActiveTab('shipping')}>
            В пути {shippingOrders.length > 0 && <span className={styles.tabBadge}>{shippingOrders.length}</span>}
          </button>
          <button className={`${styles.tab} ${activeTab === 'ready' ? styles.active : ''}`} onClick={() => setActiveTab('ready')}>
            В пункте выдачи {readyOrders.length > 0 && <span className={styles.tabBadge}>{readyOrders.length}</span>}
          </button>
          <button className={`${styles.tab} ${activeTab === 'history' ? styles.active : ''}`} onClick={() => setActiveTab('history')}>
            История
          </button>
        </div>

        {activeTab === 'profile' && (
          <div className={styles.profileContent}>
            <div className={styles.profileCard}>
              <div className={styles.avatarSection}>
                <div className={styles.avatar}>{user.login[0].toUpperCase()}</div>
                <h2 className={styles.userName}>{user.login}</h2>
              </div>

              {!user.emailVerified && (
                <div className={styles.emailNotice}>
                  <div className={styles.noticeIcon}>⚠️</div>
                  <div className={styles.noticeContent}>
                    <h3 className={styles.noticeTitle}>Email не подтверждён</h3>
                    <p className={styles.noticeText}>Подтвердите email для полного доступа</p>
                  </div>
                  <RippleButton onClick={handleVerifyEmail} className={styles.verifyBtn} disabled={emailSent}>
                    {emailSent ? 'Письмо отправлено...' : 'Подтвердить'}
                  </RippleButton>
                </div>
              )}

              {user.emailVerified && (
                <div className={styles.verifiedBadge}>
                  <span className={styles.verifiedIcon}>✓</span>
                  <span>Email подтверждён</span>
                </div>
              )}

              <div className={styles.infoSection}>
                <h3 className={styles.infoTitle}>Информация профиля</h3>
                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}>
                    <label className={styles.infoLabel}>Логин</label>
                    <span className={styles.infoValue}>{user.login}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <label className={styles.infoLabel}>Email</label>
                    <span className={styles.infoValue}>{user.email}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <label className={styles.infoLabel}>Дата рождения</label>
                    <span className={styles.infoValue}>{new Date(user.dateOfBirth).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <label className={styles.infoLabel}>Возраст</label>
                    <span className={styles.infoValue}>{getAge(user.dateOfBirth)} лет</span>
                  </div>
                </div>
              </div>

              <RippleButton onClick={logout} className={styles.logoutBtn}>Выйти из аккаунта</RippleButton>
            </div>
          </div>
        )}

        {activeTab === 'pending' && (
          <div className={styles.ordersContent}>
            {pendingOrders.length > 0 ? pendingOrders.map(renderOrderCard) : renderEmptyState('💳', 'Нет неоплаченных заказов', 'Все заказы оплачены')}
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className={styles.ordersContent}>
            {shippingOrders.length > 0 ? shippingOrders.map(renderOrderCard) : renderEmptyState('🚚', 'Нет заказов в пути', 'Здесь будут заказы в пути')}
          </div>
        )}

        {activeTab === 'ready' && (
          <div className={styles.ordersContent}>
            {readyOrders.length > 0 ? readyOrders.map(renderOrderCard) : renderEmptyState('📦', 'Нет заказов в пункте выдачи', 'Здесь будут готовые к получению заказы')}
          </div>
        )}

        {activeTab === 'history' && (
          <div className={styles.ordersContent}>
            {historyOrders.length > 0 ? historyOrders.map(renderOrderCard) : renderEmptyState('📋', 'История заказов пуста', 'Здесь будут ваши прошлые заказы')}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
