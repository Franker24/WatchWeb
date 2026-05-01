import React, { useEffect, useState } from 'react';
import { useSpring, animated as Animated } from '@react-spring/web';
import HorizontalScroll from '../components/HorizontalScroll';
import SplitText from "../components/SplitText";
import Reviews from '../components/Reviews';
import CinemaSection from '../components/CinemaSection';
import { useI18n } from '../i18n-context';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [resenas, setResenas] = useState([]);
    const { t } = useI18n();

    // 1. Configuración de React Spring para el movimiento del mouse
    const [{ x, y }, api] = useSpring(() => ({
        x: 0,
        y: 0,
        config: { mass: 3, tension: 200, friction: 50 }
    }));

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const moveX = (clientX - window.innerWidth / 2) / 25;
        const moveY = (clientY - window.innerHeight / 2) / 25;
        api.start({ x: moveX, y: moveY });
    };

    const handleMouseLeave = () => {
        api.start({ x: 0, y: 0 });
    };

    // Función actualizada para redirigir al componente Contact
    const scrollToContact = () => {
        window.location.href = '/contact';
    };

    useEffect(() => {
        fetch('/data/relojes.json')
            .then(res => res.json())
            .then(data => setFeaturedProducts(data.productos.filter(p => p.destacado)));

        fetch('/data/resenas.json')
            .then(res => res.json())
            .then(data => setResenas(data.resenas));
    }, []);

    return (
        <div className="home-page-wrapper">
            <style>{`
                body, html { margin: 0; padding: 0; width: 100%; overflow-x: hidden; background: #000; }
                
                .hero-section {
                    width: 100vw;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    position: relative;
                    overflow: hidden;
                    cursor: default;
                }

                .hero-layer {
                    position: absolute;
                    width: 110%;
                    height: 110%;
                    top: -5%;
                    left: -5%;
                    will-change: transform;
                }

                .hero-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    opacity: 0.6;
                }

                .hero-content {
                    position: relative;
                    z-index: 10;
                    text-align: center;
                    color: white;
                    pointer-events: none;
                }

                .hero-actions {
                    pointer-events: auto;
                    margin-top: 30px;
                    display: flex;
                    justify-content: center;
                    gap: 20px;
                }

                .custom-split-text {
                    font-family: 'Arial Black', sans-serif;
                    font-size: clamp(3.5rem, 12vw, 9rem);
                    line-height: 0.9;
                    text-transform: uppercase;
                    letter-spacing: -2px;
                    display: inline-block;
                }

                .hero-top-info { font-size: 0.8rem; letter-spacing: 0.6rem; margin-bottom: 15px; color: #D4AF37; }
                .hero-subtitle { font-family: serif; font-style: italic; color: #ccc; margin-bottom: 30px; }
                
                /* BOTONES */
                .btn-primary {
                    background: #fff; 
                    color: #000; 
                    padding: 18px 40px; 
                    font-weight: 900; 
                    border: none; 
                    cursor: pointer; 
                    transition: 0.3s cubic-bezier(0.23, 1, 0.32, 1);
                    text-transform: uppercase;
                    letter-spacing: 2px;
                }
                .btn-primary:hover { background: #D4AF37; color: white; transform: translateY(-3px); }

                .btn-secondary {
                    background: transparent;
                    color: #fff;
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    padding: 18px 40px;
                    cursor: pointer;
                    font-family: inherit;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                    font-size: 0.8rem;
                    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
                }

                .btn-secondary:hover {
                    border-color: #D4AF37;
                    background: #D4AF37;
                    color: #000;
                    transform: translateY(-3px);
                    box-shadow: 0 10px 20px rgba(212, 175, 55, 0.2);
                }
            `}</style>

            <section
                className="hero-section"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <Animated.div
                    className="hero-layer"
                    style={{
                        transform: x.to(x => `translate3d(${x * -1}px, ${y.get() * -1}px, 0) scale(1.05)`)
                    }}
                >
                    <img src="/Homeimg.jpg" className="hero-img" alt={t('media.cover')} />
                </Animated.div>

                <Animated.div
                    className="hero-overlay"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 1,
                        background: x.to(x => `radial-gradient(circle at ${50 + x}% ${50 + y.get()}%, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.85) 100%)`)
                    }}
                />

                <Animated.div
                    className="hero-content"
                    style={{
                        transform: x.to(x => `translate3d(${x * 1.5}px, ${y.get() * 1.5}px, 0)`)
                    }}
                >
                    <div className="hero-top-info">
                        <span>EST. 2026</span>
                        <span style={{ margin: '0 15px' }}>|</span>
                        <span>{t('home.collection')}</span>
                    </div>

                    <div className="title-container">
                        <SplitText
                            text="TIMELESS"
                            className="custom-split-text"
                            delay={40}
                            animationFrom={{ opacity: 0, y: 50 }}
                            animationTo={{ opacity: 1, y: 0 }}
                            easing="power4.out"
                        />
                    </div>

                    <p className="hero-subtitle">
                        {t('home.subtitle')} <br />
                        {t('home.subtitle2')}
                    </p>

                    <div className="hero-actions">
                        <button className="btn-primary" onClick={() => window.location.href = '/store'}>
                            {t('home.explore')}
                        </button>
                        <button className="btn-secondary" onClick={scrollToContact}>
                            {t('home.order')}
                        </button>
                    </div>
                </Animated.div>
            </section>

            {featuredProducts.length > 0 && <HorizontalScroll items={featuredProducts} />}
            {resenas.length > 0 && <Reviews resenas={resenas} />}
            <CinemaSection />
        </div>
    );
};

export default Home;