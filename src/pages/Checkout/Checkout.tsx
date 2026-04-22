import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import type { DeliveryAddress } from '../../types';
import RippleButton from '../../components/RippleButton';
import styles from './Checkout.module.css';

type PaymentMethod = 'card' | 'sbp' | 'paypal';
type CheckoutStep = 'address' | 'payment' | 'success';

const Checkout: React.FC = () => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder, payOrder } = useOrders();
  const navigate = useNavigate();
  const [step, setStep] = useState<CheckoutStep>('address');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [processing, setProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [orderId, setOrderId] = useState('');

  const [address, setAddress] = useState<DeliveryAddress>({
    city: '',
    street: '',
    building: '',
    apartment: '',
    zipCode: ''
  });

  if (items.length === 0 && step !== 'success') {
    navigate('/cart');
    return null;
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.city || !address.street || !address.building || !address.zipCode) return;
    setStep('payment');
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    const createdOrderId = createOrder(items, total, address, user?.id || '');
    setOrderId(createdOrderId);

    setTimeout(() => {
      payOrder(createdOrderId);
      setProcessing(false);
      setStep('success');
      clearCart();
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatAddress = () => {
    return `${address.zipCode}, ${address.city}, ${address.street} ${address.building}${address.apartment ? `, кв.${address.apartment}` : ''}`;
  };

  if (step === 'success') {
    return (
      <div className={styles.checkoutPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✓</div>
          <h1 className={styles.successTitle}>Оплата прошла успешно!</h1>
          <p className={styles.successText}>
            Спасибо за покупку! Ваш заказ в обработке.
          </p>
          <p className={styles.orderNumber}>
            Номер заказа: #{orderId.slice(-6)}
          </p>
          <p className={styles.deliveryInfo}>
            📍 Доставка: {formatAddress()}
          </p>
          <p className={styles.deliveryTime}>
            Ожидаемая доставка: 3-5 дней
          </p>
          <RippleButton onClick={() => navigate('/')}>
            Продолжить покупки
          </RippleButton>
          <RippleButton onClick={() => navigate('/profile')} className={styles.secondaryBtn}>
            Мои заказы
          </RippleButton>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.checkoutPage}>
      <div className={styles.container}>
        <div className={styles.steps}>
          <div className={`${styles.stepItem} ${step === 'address' ? styles.active : ''} ${step !== 'address' ? styles.completed : ''}`}>
            <div className={styles.stepNumber}>1</div>
            <span className={styles.stepLabel}>Адрес</span>
          </div>
          <div className={styles.stepLine} />
          <div className={`${styles.stepItem} ${step === 'payment' ? styles.active : ''}`}>
            <div className={styles.stepNumber}>2</div>
            <span className={styles.stepLabel}>Оплата</span>
          </div>
        </div>

        <h1 className={styles.pageTitle}>
          {step === 'address' ? 'Адрес доставки' : 'Оплата'}
        </h1>

        <div className={styles.checkoutContent}>
          {step === 'address' && (
            <form onSubmit={handleAddressSubmit} className={styles.addressForm}>
              <div className={styles.addressCard}>
                <h3 className={styles.sectionTitle}>Куда доставить?</h3>
                
                <div className={styles.field}>
                  <label>Город</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className={styles.input}
                    placeholder="Москва"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label>Почтовый индекс</label>
                  <input
                    type="text"
                    value={address.zipCode}
                    onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                    className={styles.input}
                    placeholder="101000"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label>Улица</label>
                  <input
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className={styles.input}
                    placeholder="ул. Пушкина"
                    required
                  />
                </div>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label>Дом</label>
                    <input
                      type="text"
                      value={address.building}
                      onChange={(e) => setAddress({ ...address, building: e.target.value })}
                      className={styles.input}
                      placeholder="12"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label>Квартира (необязательно)</label>
                    <input
                      type="text"
                      value={address.apartment}
                      onChange={(e) => setAddress({ ...address, apartment: e.target.value })}
                      className={styles.input}
                      placeholder="45"
                    />
                  </div>
                </div>

                <RippleButton type="submit" className={styles.nextBtn}>
                  Перейти к оплате →
                </RippleButton>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <>
              <form onSubmit={handlePayment} className={styles.paymentForm}>
                <div className={styles.addressSummary}>
                  <h3 className={styles.sectionTitle}>📍 Адрес доставки</h3>
                  <p className={styles.addressText}>{formatAddress()}</p>
                  <button type="button" className={styles.changeAddressBtn} onClick={() => setStep('address')}>
                    Изменить
                  </button>
                </div>

                <div className={styles.paymentMethods}>
                  <h3 className={styles.sectionTitle}>Способ оплаты</h3>
                  
                  <div className={styles.methodsGrid}>
                    <label className={`${styles.methodCard} ${paymentMethod === 'card' ? styles.selected : ''}`}>
                      <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                      <span className={styles.methodIcon}>💳</span>
                      <span className={styles.methodName}>Банковская карта</span>
                    </label>

                    <label className={`${styles.methodCard} ${paymentMethod === 'sbp' ? styles.selected : ''}`}>
                      <input type="radio" name="payment" value="sbp" checked={paymentMethod === 'sbp'} onChange={() => setPaymentMethod('sbp')} />
                      <span className={styles.methodIcon}>🏦</span>
                      <span className={styles.methodName}>СБП</span>
                    </label>

                    <label className={`${styles.methodCard} ${paymentMethod === 'paypal' ? styles.selected : ''}`}>
                      <input type="radio" name="payment" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} />
                      <span className={styles.methodIcon}>🅿️</span>
                      <span className={styles.methodName}>PayPal</span>
                    </label>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className={styles.cardDetails}>
                    <h3 className={styles.sectionTitle}>Данные карты</h3>
                    
                    <div className={styles.field}>
                      <label>Номер карты</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        className={styles.input}
                        placeholder="0000 0000 0000 0000"
                        required
                      />
                    </div>

                    <div className={styles.fieldRow}>
                      <div className={styles.field}>
                        <label>Срок действия</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className={styles.input}
                          placeholder="ММ/ГГ"
                          required
                        />
                      </div>
                      <div className={styles.field}>
                        <label>CVV</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                          className={styles.input}
                          placeholder="•••"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'sbp' && (
                  <div className={styles.sbpInfo}>
                    <div className={styles.qrPlaceholder}>
                      <span className={styles.qrIcon}>📱</span>
                      <p>QR-код для оплаты через СБП</p>
                      <p className={styles.qrHint}>Отсканируйте QR-код в приложении вашего банка</p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className={styles.paypalInfo}>
                    <span className={styles.paypalIcon}>🅿️</span>
                    <p>Вы будете перенаправлены на страницу PayPal</p>
                  </div>
                )}

                <RippleButton type="submit" className={styles.payBtn} disabled={processing}>
                  {processing ? 'Обработка...' : `Оплатить ${total.toLocaleString('ru-RU')} ₽`}
                </RippleButton>
              </form>

              <div className={styles.orderSummary}>
                <h3 className={styles.summaryTitle}>Ваш заказ</h3>
                
                <div className={styles.summaryItems}>
                  {items.map(item => (
                    <div key={item.product.id} className={styles.summaryItem}>
                      <img src={item.product.image} alt={item.product.name} className={styles.summaryItemImage} />
                      <div className={styles.summaryItemInfo}>
                        <span className={styles.summaryItemName}>{item.product.name}</span>
                        <span className={styles.summaryItemQty}>{item.quantity} шт</span>
                      </div>
                      <span className={styles.summaryItemPrice}>
                        {(item.product.price * item.quantity).toLocaleString('ru-RU')} ₽
                      </span>
                    </div>
                  ))}
                </div>

                <div className={styles.summaryTotal}>
                  <span>Итого:</span>
                  <span className={styles.summaryTotalPrice}>{total.toLocaleString('ru-RU')} ₽</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
