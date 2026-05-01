import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n-context';

gsap.registerPlugin(ScrollTrigger);

const TechGrid = () => {
    const gridRef = useRef(null);
    const { t } = useI18n();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to('.grid-item', {
                opacity: 1,
                y: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section-spacer" ref={gridRef}>
            <style>{`
                .section-spacer {
                    padding: 100px 20px; display: flex; flex-direction: column;
                    align-items: center; background: #000;
                }
                .section-spacer h2 {
                    color: #D4AF37; font-family: 'Arial Black', sans-serif;
                    letter-spacing: 3px; margin-bottom: 40px; text-transform: uppercase;
                }
                .grid-container {
                    display: grid; grid-template-columns: repeat(3, 1fr);
                    gap: 20px; width: 100%; max-width: 800px;
                }
                .grid-item {
                    height: 120px; background: #0a0a0a; border-radius: 4px;
                    opacity: 0; transform: translateY(50px);
                    display: flex; justify-content: center; align-items: center;
                    border: 1px solid #1a1a1a; color: #fff; font-weight: bold;
                    letter-spacing: 2px; transition: border-color 0.3s ease;
                }
                .grid-item:hover { border-color: #D4AF37; background: #111; color: #D4AF37; }
                @media (max-width: 600px) { .grid-container { grid-template-columns: repeat(2, 1fr); } }
            `}</style>

            <h2>{t('tech.title')}</h2>
            <div className="grid-container">
                <div className="grid-item">JS</div>
                <div className="grid-item">HTML</div>
                <div className="grid-item">CSS</div>
                <div className="grid-item">GIT</div>
                <div className="grid-item">DOCKER</div>
                <div className="grid-item">AWS</div>
            </div>
        </section>
    );
};

export default TechGrid;
