import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n-context';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const Heritage = () => {
    const containerRef = useRef(null);
    const { t } = useI18n();

    useGSAP(() => {
        const sections = gsap.utils.toArray('.heritage-content');

        sections.forEach((section) => {
            gsap.from(section, {
                opacity: 0,
                y: 50,
                duration: 1.5,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        gsap.to('.hero-bg', {
            scale: 1.1,
            scrollTrigger: {
                trigger: '.heritage-hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });
    }, { scope: containerRef });

    return (
        <main ref={containerRef} className="heritage-page">
            <style>{`
                .heritage-page { background: #000; color: #fff; min-height: 100vh; }
                .heritage-hero {
                    height: 80vh; position: relative; display: flex;
                    align-items: center; justify-content: center; overflow: hidden;
                }
                .hero-bg {
                    position: absolute; inset: 0;
                    background: linear-gradient(to bottom, rgba(0,0,0,0.3), #000),
                                url('https://images.unsplash.com/photo-1547996160-81dfa63595dd?auto=format&fit=crop&q=80&w=2000');
                    background-size: cover; background-position: center; z-index: 1;
                }
                .hero-title-box { position: relative; z-index: 2; text-align: center; }
                .hero-title-box span {
                    color: #D4AF37; letter-spacing: 10px; text-transform: uppercase;
                    font-size: 0.8rem; display: block; margin-bottom: 20px;
                }
                .hero-title-box h1 {
                    font-size: clamp(3rem, 8vw, 6rem); font-weight: 200;
                    margin: 0; letter-spacing: 0; text-transform: uppercase;
                }
                .heritage-section {
                    padding: 150px 10%; display: grid; grid-template-columns: 1fr 1fr;
                    gap: 100px; align-items: center;
                }
                .heritage-section.reverse { direction: rtl; }
                .heritage-section.reverse .heritage-text { direction: ltr; }
                .heritage-image-box {
                    width: 100%; aspect-ratio: 4/5; overflow: hidden;
                    border: 0.5px solid rgba(212, 175, 55, 0.3);
                }
                .heritage-image-box img { width: 100%; height: 100%; object-fit: cover; opacity: 0.8; }
                .heritage-text span { color: #D4AF37; font-family: monospace; font-size: 0.9rem; text-transform: uppercase; }
                .heritage-text h2 { font-size: 2.5rem; font-weight: 300; margin: 20px 0; color: #fff; }
                .heritage-text p { color: rgba(255,255,255,0.6); line-height: 1.8; font-size: 1.1rem; max-width: 500px; }
                .legacy-quote { padding: 100px 10%; text-align: center; }
                .legacy-quote blockquote {
                    font-size: 2rem; font-weight: 200; font-style: italic;
                    color: #D4AF37; max-width: 900px; margin: 0 auto;
                }
                @media (max-width: 768px) {
                    .heritage-section { grid-template-columns: 1fr; padding: 80px 5%; gap: 50px; }
                }
            `}</style>

            <section className="heritage-hero">
                <div className="hero-bg"></div>
                <div className="hero-title-box">
                    <span>{t('heritage.eyebrow')}</span>
                    <h1>{t('heritage.title')}</h1>
                </div>
            </section>

            <section className="heritage-section heritage-content">
                <div className="heritage-image-box">
                    <img src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1000" alt={t('heritage.craftAlt')} />
                </div>
                <div className="heritage-text">
                    <span>{t('heritage.firstTag')}</span>
                    <h2>{t('heritage.firstTitle')}</h2>
                    <p>{t('heritage.firstText')}</p>
                </div>
            </section>

            <section className="legacy-quote heritage-content">
                <blockquote>{t('heritage.quote')}</blockquote>
            </section>

            <section className="heritage-section reverse heritage-content">
                <div className="heritage-image-box">
                    <img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a1e?auto=format&fit=crop&q=80&w=1000" alt={t('heritage.materialsAlt')} />
                </div>
                <div className="heritage-text">
                    <span>{t('heritage.secondTag')}</span>
                    <h2>{t('heritage.secondTitle')}</h2>
                    <p>{t('heritage.secondText')}</p>
                </div>
            </section>

            <footer style={{ padding: '100px', textAlign: 'center', opacity: 0.3 }}>
                <p>{t('heritage.footer')}</p>
            </footer>
        </main>
    );
};

export default Heritage;
