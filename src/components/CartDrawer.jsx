import React, { useMemo, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCart } from './cart-context';
import { useI18n } from '../i18n-context';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, clearCart, cartTotal } = useCart();
    const { locale, t, getText } = useI18n();
    const [ticket, setTicket] = useState(null);

    const tax = useMemo(() => cartTotal * 0.21, [cartTotal]);

    useGSAP(() => {
        if (isOpen) {
            gsap.to('.cart-overlay', { opacity: 1, display: 'block', duration: 0.3 });
            gsap.to('.cart-panel', { x: 0, duration: 0.5, ease: 'expo.out' });
        } else {
            gsap.to('.cart-overlay', { opacity: 0, display: 'none', duration: 0.3 });
            gsap.to('.cart-panel', { x: '100%', duration: 0.5, ease: 'expo.in' });
        }
    }, [isOpen]);

    const formatPrice = (price) => {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0
        }).format(price);
    };

    const buildTicket = () => {
        const createdAt = new Date();
        setTicket({
            id: `LW-${createdAt.getFullYear()}-${String(createdAt.getTime()).slice(-6)}`,
            createdAt,
            items: cart.map(item => ({
                ...item,
                displayName: getText(item.nombre) || item.nombreText,
                lineTotal: item.precio * item.quantity,
            })),
            subtotal: cartTotal,
            tax,
            total: cartTotal,
        });
    };

    const closeTicket = () => {
        setTicket(null);
        clearCart();
        onClose();
    };

    return (
        <>
            <div className="cart-overlay" onClick={ticket ? undefined : onClose}></div>

            <div className="cart-panel">
                <style>{`
                    .cart-overlay {
                        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                        background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(4px);
                        z-index: 3000; display: none; opacity: 0;
                    }

                    .cart-panel {
                        position: fixed; top: 0; right: 0; width: min(460px, 100%); height: 100vh;
                        background: #0a0a0a; z-index: 3001; transform: translateX(100%);
                        border-left: 0.5px solid rgba(212, 175, 55, 0.3);
                        display: flex; flex-direction: column; padding: 40px; box-sizing: border-box;
                    }

                    .cart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 44px; gap: 20px; }
                    .cart-header h2 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 4px; font-weight: 300; margin: 0; }

                    .close-btn {
                        background: none; border: none; color: #D4AF37; cursor: pointer;
                        font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase;
                    }

                    .cart-items { flex-grow: 1; overflow-y: auto; scrollbar-width: none; }
                    .cart-items::-webkit-scrollbar { display: none; }

                    .cart-item {
                        display: flex; gap: 20px; padding: 20px 0;
                        border-bottom: 0.5px solid rgba(255, 255, 255, 0.1);
                        position: relative;
                    }

                    .item-img { width: 80px; height: 80px; background: #111; object-fit: contain; }
                    .item-info h3 { font-size: 0.9rem; font-weight: 400; margin: 0 0 5px 0; }
                    .item-info p { color: #D4AF37; font-size: 0.8rem; margin: 0; }

                    .remove-item {
                        background: none; border: none; color: #666; font-size: 0.6rem;
                        cursor: pointer; margin-top: 10px; padding: 0; text-transform: uppercase;
                        letter-spacing: 1px; transition: color 0.3s;
                    }
                    .remove-item:hover { color: #ff4d4d; }

                    .cart-footer { border-top: 0.5px solid rgba(212, 175, 55, 0.3); padding-top: 30px; }
                    .total-box, .ticket-row { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 14px; }
                    .total-label, .ticket-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; opacity: 0.5; }
                    .total-amount, .ticket-value { font-size: 1.1rem; color: #fff; white-space: nowrap; text-align: right; }

                    .checkout-btn, .ticket-action {
                        width: 100%; background: #D4AF37; color: #000; border: none; padding: 18px;
                        font-weight: 700; text-transform: uppercase; letter-spacing: 2px;
                        font-size: 0.7rem; cursor: pointer; transition: 0.3s;
                    }
                    .checkout-btn:hover, .ticket-action:hover { background: #fff; }
                    .ticket-action.secondary { background: transparent; color: #D4AF37; border: 1px solid rgba(212, 175, 55, 0.45); margin-top: 12px; }

                    .empty-msg { text-align: center; margin-top: 50px; opacity: 0.5; font-size: 0.8rem; letter-spacing: 1px; }

                    .ticket-panel { overflow-y: auto; scrollbar-width: none; }
                    .ticket-panel::-webkit-scrollbar { display: none; }
                    .ticket-status { color: #D4AF37; text-transform: uppercase; letter-spacing: 3px; font-size: 0.65rem; margin-bottom: 12px; }
                    .ticket-card {
                        background: #f7f2e8; color: #111; padding: 28px; border-radius: 4px;
                        font-family: 'Courier New', monospace; box-shadow: 0 25px 60px rgba(0,0,0,0.4);
                    }
                    .ticket-card h3 { margin: 0 0 8px; text-transform: uppercase; letter-spacing: 2px; font-size: 1rem; }
                    .ticket-card p { margin: 0; }
                    .ticket-meta { border-top: 1px dashed #999; border-bottom: 1px dashed #999; padding: 14px 0; margin: 18px 0; }
                    .ticket-item { display: grid; grid-template-columns: 1fr auto; gap: 12px; padding: 12px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
                    .ticket-item strong { display: block; font-size: 0.86rem; }
                    .ticket-item small { color: #555; }
                    .ticket-totals { margin-top: 18px; border-top: 1px dashed #999; padding-top: 14px; }
                    .ticket-note { margin: 20px 0 0; color: #555; font-size: 0.78rem; line-height: 1.6; }
                    .ticket-actions { margin-top: 22px; }

                    @media print {
                        body * { visibility: hidden; }
                        .ticket-card, .ticket-card * { visibility: visible; }
                        .ticket-card { position: fixed; inset: 20px; box-shadow: none; }
                    }

                    @media (max-width: 450px) { .cart-panel { padding: 32px 24px; } }
                `}</style>

                {ticket ? (
                    <div className="ticket-panel">
                        <div className="cart-header">
                            <div>
                                <div className="ticket-status">{t('cart.confirmed')}</div>
                                <h2>{t('cart.ticketTitle')}</h2>
                            </div>
                            <button className="close-btn" onClick={closeTicket}>{t('cart.finish')}</button>
                        </div>

                        <div className="ticket-card">
                            <h3>Luxury Watches</h3>
                            <p>{t('cart.ticketTitle')}</p>

                            <div className="ticket-meta">
                                <div className="ticket-row">
                                    <span>{t('cart.order')}</span>
                                    <strong>{ticket.id}</strong>
                                </div>
                                <div className="ticket-row">
                                    <span>{t('cart.date')}</span>
                                    <strong>{new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(ticket.createdAt)}</strong>
                                </div>
                                <div className="ticket-row">
                                    <span>{t('cart.client')}</span>
                                    <strong>{t('cart.guest')}</strong>
                                </div>
                            </div>

                            {ticket.items.map(item => (
                                <div key={item.id} className="ticket-item">
                                    <div>
                                        <strong>{item.displayName}</strong>
                                        <small>{item.marca} | {t('cart.units')}: {item.quantity} | {t('cart.unitPrice')}: {formatPrice(item.precio)}</small>
                                    </div>
                                    <strong>{formatPrice(item.lineTotal)}</strong>
                                </div>
                            ))}

                            <div className="ticket-totals">
                                <div className="ticket-row">
                                    <span>{t('cart.subtotal')}</span>
                                    <strong>{formatPrice(ticket.subtotal)}</strong>
                                </div>
                                <div className="ticket-row">
                                    <span>{t('cart.tax')}</span>
                                    <strong>{formatPrice(ticket.tax)}</strong>
                                </div>
                                <div className="ticket-row">
                                    <span>{t('cart.total')}</span>
                                    <strong>{formatPrice(ticket.total)}</strong>
                                </div>
                            </div>

                            <p className="ticket-note">{t('cart.note')}</p>
                        </div>

                        <div className="ticket-actions">
                            <button className="ticket-action" onClick={() => window.print()}>{t('cart.print')}</button>
                            <button className="ticket-action secondary" onClick={closeTicket}>{t('cart.continue')}</button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="cart-header">
                            <h2>{t('cart.title')}</h2>
                            <button className="close-btn" onClick={onClose}>{t('cart.close')}</button>
                        </div>

                        <div className="cart-items">
                            {cart.length === 0 ? (
                                <p className="empty-msg">{t('cart.empty')}</p>
                            ) : (
                                cart.map(item => {
                                    const itemName = getText(item.nombre) || item.nombreText;

                                    return (
                                        <div key={item.id} className="cart-item">
                                            <img src={item.imagen || item.img} alt={itemName} className="item-img" />
                                            <div className="item-info">
                                                <h3>{itemName}</h3>
                                                <p>{formatPrice(item.precio)} x {item.quantity}</p>
                                                <button className="remove-item" onClick={() => removeFromCart(item.id)}>
                                                    {t('cart.remove')}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="cart-footer">
                                <div className="total-box">
                                    <span className="total-label">{t('cart.subtotal')}</span>
                                    <span className="total-amount">{formatPrice(cartTotal)}</span>
                                </div>
                                <button className="checkout-btn" onClick={buildTicket}>{t('cart.checkout')}</button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default CartDrawer;
