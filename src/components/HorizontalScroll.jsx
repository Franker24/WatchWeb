import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useI18n } from '../i18n-context';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll = () => {
    const wrapperRef = useRef();
    const contentRef = useRef();
    const { t } = useI18n();

    useGSAP(() => {
        const panels = gsap.utils.toArray('.panel');

        gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: 'none',
            scrollTrigger: {
                trigger: wrapperRef.current,
                pin: true,
                scrub: 1,
                end: () => '+=' + contentRef.current.offsetWidth,
                invalidateOnRefresh: true,
            },
        });

        panels.forEach((panel) => {
            const elements = panel.querySelectorAll('.panel-tag, .panel-title, .panel-description, .panel-line');

            gsap.from(elements, {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: panel,
                    start: 'left 70%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }, { scope: wrapperRef });

    return (
        <>
            <style>{`
                body { margin: 0; overflow-x: hidden; background: #000; }
                .horizontal-wrapper { width: 100vw; overflow: hidden; }
                .horizontal-content { display: flex; width: 300%; height: 100vh; }
                .panel {
                    width: 100vw; height: 100vh; display: flex;
                    position: relative; overflow: hidden; flex-shrink: 0;
                }
                .panel-media {
                    position: absolute; inset: 0; width: 100%; height: 100%;
                    object-fit: cover; z-index: 0;
                }
                .panel-info-overlay {
                    position: absolute; bottom: 0; left: 0; width: 100%;
                    padding: 80px 60px; background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
                    z-index: 2; color: white; text-align: left; box-sizing: border-box;
                }
                .panel-tag {
                    display: block; color: #D4AF37; font-size: 0.8rem;
                    letter-spacing: 5px; text-transform: uppercase; margin-bottom: 10px; font-weight: 600;
                }
                .panel-title {
                    font-family: 'Arial Black', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem);
                    margin: 0 0 20px 0; letter-spacing: 2px; text-transform: uppercase; line-height: 1;
                }
                .panel-description {
                    font-family: 'Georgia', serif; font-size: 1.1rem; color: #bbb;
                    max-width: 560px; line-height: 1.6; margin: 0; font-style: italic;
                }
                .panel-line { width: 50px; height: 2px; background: #D4AF37; margin-top: 30px; }
            `}</style>

            <div ref={wrapperRef} className="horizontal-wrapper">
                <div ref={contentRef} className="horizontal-content">
                    <div className="panel p1">
                        <img src="/relojA.jpg" alt={t('horizontal.panel1Title')} className="panel-media" />
                        <div className="panel-info-overlay">
                            <span className="panel-tag">{t('horizontal.panel1Tag')}</span>
                            <h3 className="panel-title">{t('horizontal.panel1Title')}</h3>
                            <p className="panel-description">{t('horizontal.panel1Text')}</p>
                            <div className="panel-line"></div>
                        </div>
                    </div>

                    <div className="panel p2">
                        <video className="panel-media" autoPlay loop muted playsInline>
                            <source src="/reloj1.mp4" type="video/mp4" />
                        </video>
                        <div className="panel-info-overlay">
                            <span className="panel-tag">{t('horizontal.panel2Tag')}</span>
                            <h3 className="panel-title">{t('horizontal.panel2Title')}</h3>
                            <p className="panel-description">{t('horizontal.panel2Text')}</p>
                            <div className="panel-line"></div>
                        </div>
                    </div>

                    <div className="panel p3">
                        <img src="/relojB.jpg" alt={t('horizontal.panel3Title')} className="panel-media" />
                        <div className="panel-info-overlay">
                            <span className="panel-tag">{t('horizontal.panel3Tag')}</span>
                            <h3 className="panel-title">{t('horizontal.panel3Title')}</h3>
                            <p className="panel-description">{t('horizontal.panel3Text')}</p>
                            <div className="panel-line"></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HorizontalScroll;
