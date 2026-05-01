import React from 'react';
import { useI18n } from '../i18n-context';

const Footer = () => {
    const { t } = useI18n();

    return (
        <footer className="footer-container">
            <style>{`
                .footer-container {
                    background-color: #000; color: #fff; padding: 80px 5% 40px;
                    font-family: 'serif', sans-serif; border-top: 1px solid rgba(255, 255, 255, 0.05);
                }
                .footer-content {
                    max-width: 1200px; margin: 0 auto; display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 60px;
                }
                .footer-section h3 {
                    color: #D4AF37; font-size: 0.9rem; letter-spacing: 4px;
                    text-transform: uppercase; margin-bottom: 30px; font-weight: 400;
                }
                .footer-section p, .footer-section li {
                    color: rgba(255, 255, 255, 0.5); font-size: 0.85rem;
                    line-height: 2; list-style: none; margin-bottom: 12px; font-weight: 300;
                }
                .footer-section ul { padding: 0; }
                .social-icons-wrapper { display: flex; gap: 15px; margin-top: 25px; }
                .icon-box {
                    position: relative; width: 40px; height: 40px; display: flex;
                    justify-content: center; align-items: center; border-radius: 50%;
                    background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.1);
                    color: #fff; text-decoration: none; overflow: hidden; transition: all 0.4s ease;
                    font-size: 0.7rem; letter-spacing: 1px;
                }
                .icon-box .bg-fill {
                    position: absolute; top: 100%; left: 0; width: 100%; height: 100%;
                    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1); z-index: 1;
                }
                .icon-box span { z-index: 2; }
                .icon-box:hover { border-color: transparent; color: #fff; }
                .icon-box:hover .bg-fill { top: 0; }
                .icon-box[data-social="instagram"] .bg-fill { background: linear-gradient(45deg, #405de6, #fd1f1f); }
                .icon-box[data-social="linkedin"] .bg-fill { background-color: #0274b3; }
                .icon-box[data-social="youtube"] .bg-fill { background-color: #ff0000; }
                .icon-box[data-social="facebook"] .bg-fill { background-color: #1877f2; }
                .footer-bottom {
                    text-align: center; margin-top: 80px; padding-top: 30px;
                    border-top: 1px solid rgba(255, 255, 255, 0.03);
                    color: rgba(255, 255, 255, 0.2); font-size: 0.7rem;
                    letter-spacing: 2px; text-transform: uppercase;
                }
                .highlight { color: #D4AF37; opacity: 0.8; }
            `}</style>

            <div className="footer-content">
                <div className="footer-section">
                    <h3>Luxury Watches</h3>
                    <p>{t('footer.description')}</p>
                </div>

                <div className="footer-section">
                    <h3>{t('footer.contact')}</h3>
                    <ul>
                        <li><span className="highlight">{t('footer.addressLabel')}:</span> {t('footer.address')}</li>
                        <li><span className="highlight">{t('footer.phoneLabel')}:</span> +54 11 1234-5678</li>
                        <li><span className="highlight">Email:</span> info@luxurywatches.com</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>{t('footer.community')}</h3>
                    <p>{t('footer.communityText')}</p>
                    <div className="social-icons-wrapper">
                        {[
                            ['instagram', 'IG'],
                            ['facebook', 'FB'],
                            ['linkedin', 'IN'],
                            ['youtube', 'YT'],
                        ].map(([network, label]) => (
                            <a href="#" className="icon-box" data-social={network} aria-label={network} key={network}>
                                <div className="bg-fill"></div>
                                <span>{label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>(c) 2026 LUXURY WATCHES - <span className="highlight">{t('footer.tagline')}</span>. {t('footer.rights')}</p>
            </div>
        </footer>
    );
};

export default Footer;
