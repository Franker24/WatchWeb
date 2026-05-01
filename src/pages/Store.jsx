import React, { useState, useEffect, useMemo, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import ProductDetail from '../pages/ProductDetail';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useCart } from '../components/cart-context';
import { useI18n } from '../i18n-context';

const Store = () => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const containerRef = useRef(null);
    const { addToCart } = useCart();
    const { locale, t, getText } = useI18n();

    useEffect(() => {
        fetch('/data/relojes.json')
            .then(res => res.json())
            .then(data => setProducts(data.productos))
            .catch(err => console.error('Error al cargar la boutique:', err));
    }, []);

    const productsView = useMemo(() => products.map(product => ({
        ...product,
        nombreText: getText(product.nombre),
        categoriaText: getText(product.categoria),
        movimientoText: getText(product.movimiento),
        materialText: getText(product.material),
        descripcionText: getText(product.descripcion),
        correaText: getText(product.correa),
    })), [products, getText]);

    const categories = useMemo(() => {
        const unique = [...new Set(productsView.map(p => p.categoriaText))];
        return ['All', ...unique];
    }, [productsView]);

    const activeFilter = categories.includes(filter) ? filter : 'All';

    const filteredProducts = activeFilter === 'All'
        ? productsView
        : productsView.filter(p => p.categoriaText === activeFilter);

    useGSAP(() => {
        if (filteredProducts.length > 0) {
            gsap.fromTo('.product-grid-item',
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: 'expo.out',
                    overwrite: true
                }
            );
        }
    }, { scope: containerRef, dependencies: [filteredProducts] });

    const formatPrice = (price) => {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0
        }).format(price);
    };

    const handleAddToCart = (product, e = null) => {
        if (e) e.stopPropagation();
        addToCart(product);
        setSelectedProduct(null);
    };

    return (
        <main ref={containerRef} className="store-page">
            <style>{`
                .store-page { padding: 100px 5% 50px; background: #000; min-height: 100vh; color: #fff; }
                .store-header { margin-bottom: 54px; text-align: center; }
                .store-header h1 { font-size: 3.5rem; font-weight: 200; letter-spacing: 0; margin-top: 10px; text-transform: uppercase; }
                .store-header span { color: #D4AF37; font-size: 0.7rem; letter-spacing: 6px; text-transform: uppercase; opacity: 0.8; }

                .filter-bar {
                    display: flex; justify-content: center; gap: 24px;
                    margin-bottom: 52px; padding-bottom: 15px;
                    border-bottom: 1px solid rgba(212, 175, 55, 0.1);
                    flex-wrap: wrap;
                }

                .filter-btn {
                    background: none; border: none; color: #777;
                    font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px;
                    cursor: pointer; transition: all 0.4s ease; position: relative;
                    padding: 0 0 4px;
                }

                .filter-btn:hover { color: #fff; }
                .filter-btn.active { color: #D4AF37; }
                .filter-btn.active::after {
                    content: ''; position: absolute; bottom: -16px; left: 0;
                    width: 100%; height: 1px; background: #D4AF37;
                }

                .products-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 54px 30px;
                }

                .item-info {
                    margin-top: 20px; display: flex;
                    justify-content: space-between; align-items: flex-start; gap: 18px; padding: 0 5px;
                }

                .item-details h3 { font-size: 1.1rem; font-weight: 300; margin: 0; }
                .item-details p { font-size: 0.65rem; color: #D4AF37; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 4px; }
                .item-meta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px; color: #999; font-size: 0.68rem; letter-spacing: 1px; text-transform: uppercase; }
                .item-meta span { border: 1px solid rgba(255,255,255,0.1); padding: 5px 8px; }

                .item-action { text-align: right; flex: 0 0 auto; }
                .item-price { font-size: 1rem; font-weight: 300; color: #fff; opacity: 0.9; margin-bottom: 8px; }

                .btn-add-cart {
                    background: none; border: 1px solid rgba(212, 175, 55, 0.4);
                    color: #D4AF37; font-size: 0.6rem; text-transform: uppercase;
                    letter-spacing: 2px; padding: 8px 16px; cursor: pointer;
                    transition: all 0.3s ease;
                }

                .btn-add-cart:hover { background: #D4AF37; color: #000; border-color: #D4AF37; }
                .empty-store { text-align: center; color: #888; letter-spacing: 1px; }

                @media (max-width: 768px) {
                    .store-page { padding: 80px 18px 110px; }
                    .store-header h1 { font-size: 2.35rem; }
                    .filter-bar { gap: 16px; justify-content: flex-start; overflow-x: auto; flex-wrap: nowrap; }
                    .item-info { flex-direction: column; }
                    .item-action { text-align: left; }
                }
            `}</style>

            <header className="store-header">
                <span>{t('store.eyebrow')}</span>
                <h1>{t('store.title')}</h1>
            </header>

            <nav className="filter-bar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                        onClick={() => setFilter(cat)}
                    >
                        {cat === 'All' ? t('store.all') : cat}
                    </button>
                ))}
            </nav>

            <div className="products-grid">
                {filteredProducts.map(product => (
                    <div key={product.id} className="product-grid-item">
                        <ProductCard
                            product={{
                                id: product.id,
                                name: product.nombreText,
                                collection: product.marca,
                                imageUrl: product.imagen,
                                videoUrl: product.video,
                                viewLabel: t('store.viewDetails'),
                                videoLabel: t('store.video'),
                            }}
                            onClick={() => setSelectedProduct(product)}
                        />

                        <div className="item-info">
                            <div className="item-details">
                                <p>{product.marca}</p>
                                <h3>{product.nombreText}</h3>
                                <div className="item-meta">
                                    <span>{product.categoriaText}</span>
                                    <span>{product.movimientoText}</span>
                                    <span>{t('store.stock')}: {product.stock}</span>
                                </div>
                            </div>
                            <div className="item-action">
                                <div className="item-price">{formatPrice(product.precio)}</div>
                                <button className="btn-add-cart" onClick={(e) => handleAddToCart(product, e)}>
                                    {t('store.buy')}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProducts.length === 0 && <p className="empty-store">{t('store.noProducts')}</p>}

            {selectedProduct && (
                <ProductDetail
                    watch={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={(p) => handleAddToCart(p)}
                />
            )}
        </main>
    );
};

export default Store;
