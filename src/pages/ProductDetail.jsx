import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useI18n } from '../i18n-context';

const ProductDetail = ({ watch, onClose, onAddToCart }) => {
    const overlayRef = useRef(null);
    const panelRef = useRef(null);
    const { locale, t, getText } = useI18n();

    useGSAP(() => {
        if (!watch) return;
        const tl = gsap.timeline();

        tl.to(overlayRef.current, {
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out'
        })
            .to(panelRef.current, {
                x: 0,
                duration: 0.8,
                ease: 'expo.out'
            }, '-=0.2')
            .from('.detail-reveal', {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power3.out'
            }, '-=0.4');
    }, [watch]);

    if (!watch) return null;

    const name = watch.nombreText || getText(watch.nombre);
    const category = watch.categoriaText || getText(watch.categoria);
    const material = watch.materialText || getText(watch.material);
    const movement = watch.movimientoText || getText(watch.movimiento);
    const description = watch.descripcionText || getText(watch.descripcion) || t('detail.defaultDescription');
    const strap = watch.correaText || getText(watch.correa);

    const handleClose = () => {
        const tl = gsap.timeline({ onComplete: onClose });
        tl.to(panelRef.current, { x: '100%', duration: 0.6, ease: 'expo.in' })
            .to(overlayRef.current, { opacity: 0, duration: 0.3 }, '-=0.3');
    };

    return (
        <div ref={overlayRef} className="detail-overlay">
            <style>{`
                .detail-overlay {
                    position: fixed; top: 0; left: 0; width: 100%; height: 100vh;
                    background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
                    z-index: 5000; display: flex; justify-content: flex-end; opacity: 0;
                }
                .detail-panel {
                    width: 100%; max-width: 600px; height: 100%; background: #080808;
                    position: relative; padding: 60px 40px; transform: translateX(100%);
                    box-shadow: -20px 0 50px rgba(0,0,0,0.5); overflow-y: auto;
                    border-left: 1px solid rgba(212, 175, 55, 0.2); box-sizing: border-box;
                }
                .btn-close {
                    position: absolute; top: 30px; right: 30px; background: none;
                    border: 1px solid rgba(255,255,255,0.1); color: #fff;
                    width: 45px; height: 45px; border-radius: 50%; cursor: pointer;
                    font-size: 1.2rem; display: flex; align-items: center; justify-content: center;
                    transition: 0.3s;
                }
                .btn-close:hover { border-color: #D4AF37; color: #D4AF37; }

                .detail-brand { color: #D4AF37; letter-spacing: 5px; font-size: 0.75rem; text-transform: uppercase; }
                .detail-title { font-size: 2.8rem; font-weight: 200; margin: 15px 0; line-height: 1.1; }
                .detail-price { font-size: 1.5rem; color: #D4AF37; margin-bottom: 40px; }

                .detail-img-box {
                    width: 100%; background: #000;
                    margin-bottom: 40px; border-radius: 4px;
                    display: flex; align-items: center; justify-content: center;
                    aspect-ratio: 4 / 3; overflow: hidden;
                }
                .detail-img-box img, .detail-img-box video { width: 100%; height: 100%; object-fit: contain; }
                .detail-img-box video { object-fit: cover; }

                .detail-desc { line-height: 1.8; opacity: 0.72; margin-bottom: 40px; }

                .specs-grid { border-top: 1px solid #1a1a1a; margin-bottom: 50px; }
                .spec-item {
                    display: flex; justify-content: space-between; gap: 24px;
                    padding: 15px 0; border-bottom: 1px solid #1a1a1a;
                }
                .spec-label { opacity: 0.4; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; }
                .spec-value { text-align: right; }

                .add-to-cart-btn {
                    width: 100%; padding: 20px; background: #D4AF37; color: #000;
                    border: none; font-weight: bold; letter-spacing: 2px; cursor: pointer;
                    transition: 0.3s; margin-top: auto; text-transform: uppercase;
                }
                .add-to-cart-btn:hover { background: #fff; transform: translateY(-3px); }

                @media (max-width: 600px) {
                    .detail-panel { padding: 40px 20px; }
                    .detail-title { font-size: 2rem; }
                }
            `}</style>

            <div className="detail-bg-click" onClick={handleClose} style={{ flex: 1 }}></div>

            <div ref={panelRef} className="detail-panel">
                <button className="btn-close" onClick={handleClose} aria-label={t('detail.close')}>&times;</button>

                <div className="detail-content">
                    <span className="detail-brand detail-reveal">{watch.marca}</span>
                    <h2 className="detail-title detail-reveal">{name}</h2>
                    <p className="detail-price detail-reveal">
                        {new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(watch.precio)}
                    </p>

                    <div className="detail-img-box detail-reveal">
                        {watch.video ? (
                            <video autoPlay loop muted playsInline poster={watch.imagen}>
                                <source src={watch.video} type="video/mp4" />
                            </video>
                        ) : (
                            <img src={watch.imagen} alt={name} />
                        )}
                    </div>

                    <p className="detail-desc detail-reveal">{description}</p>

                    <div className="specs-grid detail-reveal">
                        <div className="spec-item">
                            <span className="spec-label">{t('detail.category')}</span>
                            <span className="spec-value">{category}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">{t('detail.material')}</span>
                            <span className="spec-value">{material}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">{t('detail.movement')}</span>
                            <span className="spec-value">{movement}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">{t('detail.caseSize')}</span>
                            <span className="spec-value">{watch.caja}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">{t('detail.waterResistance')}</span>
                            <span className="spec-value">{watch.resistencia_agua}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">{t('detail.strap')}</span>
                            <span className="spec-value">{strap}</span>
                        </div>
                    </div>

                    <button className="add-to-cart-btn detail-reveal" onClick={() => onAddToCart(watch)}>
                        {t('detail.add')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
