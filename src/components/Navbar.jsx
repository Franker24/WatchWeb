import { Link } from 'react-router-dom';
import { useI18n } from '../i18n-context';

const Navbar = ({ onOpenCart }) => {
  const { language, t, toggleLanguage } = useI18n();

  return (
    <nav className="sidebar">
      <div className="sidebar-content">
        <div className="logo">
          <Link to="/">L<span>W</span></Link>
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <span className="nav-text">{t('nav.home')}</span>
            </Link>
          </li>

          <li>
            <Link to="/store">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="7" />
                <polyline points="12 9 12 12 13.5 13.5" />
                <path d="M16.51 7.35l.49-4.35M7.49 7.35l-.49-4.35M16.51 16.65l.49 4.35M7.49 16.65l-.49 4.35" />
              </svg>
              <span className="nav-text">{t('nav.store')}</span>
            </Link>
          </li>

          <li>
            <Link to="/heritage">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="nav-text">{t('nav.heritage')}</span>
            </Link>
          </li>

          <li>
            <Link to="/contact">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="nav-text">{t('nav.contact')}</span>
            </Link>
          </li>

          <li className="cart-item-trigger" onClick={onOpenCart} style={{ cursor: 'pointer' }}>
            <div className="nav-link-mock">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <span className="nav-text">{t('nav.bag')}</span>
            </div>
          </li>
        </ul>

        <div className="sidebar-footer">
          <button className="language-switch" onClick={toggleLanguage} aria-label="Switch language">
            {language === 'es' ? 'EN' : 'ES'}
          </button>
          <div className="social-line"></div>
        </div>
      </div>

      <style>{`
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          width: 70px;
          background: #000;
          border-right: 0.5px solid rgba(212, 175, 55, 0.2);
          z-index: 2000;
          display: flex;
          flex-direction: column;
          transition: width 0.4s cubic-bezier(0.7, 0, 0.3, 1);
          overflow: hidden;
        }

        .sidebar:hover { width: 200px; }

        .sidebar-content {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 40px 0;
        }

        .logo {
          display: flex;
          justify-content: center;
          margin-bottom: 40px;
        }

        .logo a {
          font-weight: 200;
          font-size: 1.4rem;
          letter-spacing: 1px;
          text-decoration: none;
          color: #fff;
        }

        .logo span {
          color: #D4AF37;
          font-weight: 700;
        }

        .nav-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 35px;
        }

        .nav-links a, .nav-link-mock {
          text-decoration: none;
          display: flex;
          align-items: center;
          padding: 0 23px;
          color: #fff;
          transition: 0.3s;
          white-space: nowrap;
        }

        .nav-icon {
          width: 22px;
          height: 22px;
          stroke: #D4AF37;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .nav-links li:hover .nav-icon { transform: scale(1.1); }

        .nav-text {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-left: 20px;
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.3s ease;
        }

        .sidebar:hover .nav-text {
          opacity: 0.8;
          transform: translateX(0);
        }

        .nav-links li:hover .nav-text {
          opacity: 1;
          color: #D4AF37;
        }

        .sidebar-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          gap: 18px;
        }

        .language-switch {
          width: 42px;
          height: 42px;
          border: 1px solid rgba(212, 175, 55, 0.45);
          background: transparent;
          color: #D4AF37;
          font-size: 0.68rem;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .language-switch:hover {
          background: #D4AF37;
          color: #000;
        }

        .social-line {
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, #D4AF37, transparent);
          opacity: 0.4;
        }

        @media (max-width: 768px) {
          .sidebar {
            width: 100%;
            height: 65px;
            bottom: 0;
            top: auto;
            border-right: none;
            border-top: 0.5px solid rgba(212, 175, 55, 0.2);
          }
          .sidebar:hover { width: 100%; }
          .sidebar-content {
            flex-direction: row;
            align-items: center;
            padding: 0 14px;
          }
          .logo { margin-bottom: 0; margin-right: 12px; }
          .nav-links {
            flex-direction: row;
            gap: 12px;
            flex-grow: 1;
            justify-content: space-around;
          }
          .nav-links a, .nav-link-mock { padding: 0 4px; }
          .nav-text, .social-line { display: none; }
          .sidebar-footer { flex-direction: row; }
          .language-switch { width: 38px; height: 38px; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
