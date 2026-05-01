import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n-context';

gsap.registerPlugin(ScrollTrigger);

const Reviews = ({ resenas }) => {
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    const { t, getText } = useI18n();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.reviews-header > *', {
                opacity: 0,
                y: -30,
                stagger: 0.2,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 85%',
                }
            });

            gsap.to('.review-card', {
                opacity: 1,
                y: 0,
                stagger: 0.15,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="reviews-section" ref={sectionRef}>
            <style>{`
                .reviews-section {
                    background-color: #000;
                    padding: 100px 20px;
                    color: white;
                    text-align: center;
                    overflow: hidden;
                }

                .reviews-header { margin-bottom: 60px; }
                .reviews-header h2 {
                    color: #D4AF37;
                    font-family: 'Arial Black', sans-serif;
                    font-size: clamp(2rem, 5vw, 3rem);
                    letter-spacing: 4px;
                    text-transform: uppercase;
                }

                .gold-line {
                    width: 60px;
                    height: 2px;
                    background: #D4AF37;
                    margin: 20px auto;
                }

                .reviews-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 30px;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .review-card {
                    background: #0a0a0a;
                    border: 1px solid #1a1a1a;
                    border-radius: 8px;
                    padding: 40px 30px;
                    position: relative;
                    opacity: 0;
                    transform: translateY(50px);
                    transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
                    overflow: hidden;
                }

                .review-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -150%;
                    width: 50%;
                    height: 100%;
                    background: linear-gradient(to right, transparent, rgba(212, 175, 55, 0.1), transparent);
                    transform: skewX(-25deg);
                    transition: 0.7s;
                    z-index: 1;
                }

                .review-card:hover {
                    border-color: #D4AF37;
                    background: #111;
                    transform: translateY(-10px) !important;
                    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
                }

                .review-card:hover::before { left: 150%; }

                .quote-icon {
                    position: absolute;
                    top: 15px;
                    right: 20px;
                    font-size: 2.5rem;
                    color: rgba(212, 175, 55, 0.05);
                    font-family: serif;
                    z-index: 0;
                }

                .avatar {
                    width: 70px;
                    height: 70px;
                    border-radius: 50%;
                    border: 1px solid rgba(212, 175, 55, 0.3);
                    padding: 4px;
                    margin-bottom: 20px;
                    object-fit: cover;
                    position: relative;
                    z-index: 2;
                }

                .stars { color: #D4AF37; font-size: 0.7rem; margin-bottom: 15px; letter-spacing: 2px; }

                .comment {
                    font-family: 'Georgia', serif;
                    font-style: italic;
                    color: #aaa;
                    line-height: 1.8;
                    margin-bottom: 25px;
                    position: relative;
                    z-index: 2;
                }

                .client-info {
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                    padding-top: 20px;
                    position: relative;
                    z-index: 2;
                }

                .client-name {
                    display: block;
                    font-weight: 600;
                    letter-spacing: 1.5px;
                    text-transform: uppercase;
                    font-size: 0.8rem;
                    color: #fff;
                }

                .client-puesto {
                    display: block;
                    color: #D4AF37;
                    font-size: 0.6rem;
                    margin-top: 6px;
                    letter-spacing: 2px;
                    opacity: 0.8;
                    text-transform: uppercase;
                }
            `}</style>

            <div className="reviews-header">
                <h2>{t('reviews.title')}</h2>
                <div className="gold-line"></div>
                <p style={{ color: '#555', letterSpacing: '3px', fontSize: '0.75rem', fontWeight: '300', textTransform: 'uppercase' }}>
                    {t('reviews.subtitle')}
                </p>
            </div>

            <div className="reviews-grid" ref={gridRef}>
                {resenas.map((res) => (
                    <div key={res.id} className="review-card">
                        <div className="quote-icon">"</div>
                        <img src={res.foto} alt={res.nombre} className="avatar" />
                        <div className="stars" aria-label={`${res.estrellas}/5`}>
                            {'*'.repeat(res.estrellas)}{'-'.repeat(5 - res.estrellas)}
                        </div>
                        <p className="comment">"{getText(res.comentario)}"</p>
                        <div className="client-info">
                            <span className="client-name">{res.nombre}</span>
                            <span className="client-puesto">{getText(res.puesto)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Reviews;
