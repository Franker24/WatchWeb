import React from 'react';
import gsap from 'gsap';
import { useI18n } from '../i18n-context';

const ProductCard = ({ product, onClick }) => {
    const { t } = useI18n();

    const onMouseEnter = (e) => {
        const image = e.currentTarget.querySelector('.product-image, .product-video');
        const info = e.currentTarget.querySelector('.product-overlay');

        gsap.to(image, { scale: 1.08, duration: 0.8, ease: "power2.out" });
        gsap.to(info, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
    };

    const onMouseLeave = (e) => {
        const image = e.currentTarget.querySelector('.product-image, .product-video');
        const info = e.currentTarget.querySelector('.product-overlay');

        gsap.to(image, { scale: 1, duration: 0.8, ease: "power2.out" });
        gsap.to(info, { opacity: 0, y: 10, duration: 0.5, ease: "power2.out" });
    };

    return (
        <div
            className="product-card"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick} // Ahora ejecuta la función de apertura
        >
            <style>{`
                .product-card {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 3 / 4;
                    background: #0a0a0a;
                    overflow: hidden;
                    border: 1px solid rgba(212, 175, 55, 0.05);
                    cursor: pointer;
                    transition: border 0.4s ease;
                }

                .product-card:hover {
                    border: 1px solid rgba(212, 175, 55, 0.3);
                }

                .image-container {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px;
                    box-sizing: border-box;
                }

                .product-image {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    filter: drop-shadow(0 10px 30px rgba(0,0,0,0.8));
                }

                .product-video {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    filter: saturate(0.9) contrast(1.05);
                }

                .video-badge {
                    position: absolute;
                    top: 14px;
                    right: 14px;
                    color: #D4AF37;
                    border: 1px solid rgba(212, 175, 55, 0.45);
                    background: rgba(0,0,0,0.45);
                    padding: 7px 9px;
                    font-size: 0.58rem;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                    z-index: 2;
                }

                /* Overlay que aparece en hover */
                .product-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.4);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                    transform: translateY(10px);
                    pointer-events: none;
                    backdrop-filter: blur(2px);
                }

                .view-detail-btn {
                    color: #fff;
                    font-size: 0.65rem;
                    text-transform: uppercase;
                    letter-spacing: 4px;
                    border: 1px solid rgba(212, 175, 55, 0.5);
                    padding: 12px 20px;
                    background: rgba(0,0,0,0.5);
                }
            `}</style>

            <div className="image-container">
                {product?.videoUrl ? (
                    <>
                        <video className="product-video" autoPlay loop muted playsInline poster={product?.imageUrl}>
                            <source src={product.videoUrl} type="video/mp4" />
                        </video>
                        <span className="video-badge">{product.videoLabel}</span>
                    </>
                ) : (
                    <img
                        src={product?.imageUrl || "https://images.unsplash.com/photo-1547996160-81dfa63595dd?q=80&w=600"}
                        alt={product?.name}
                        className="product-image"
                    />
                )}
            </div>

            <div className="product-overlay">
                <span className="view-detail-btn">{product?.viewLabel || t('store.viewDetails')}</span>
            </div>
        </div>
    );
};

export default ProductCard;
