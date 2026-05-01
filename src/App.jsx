import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Store from './pages/Store';
import Heritage from './pages/Heritage';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import { CartProvider } from './components/CartContext';
import { LanguageProvider } from './i18n';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  return (
    <CartProvider>
      <LanguageProvider>
        <Router>
          <Navbar onOpenCart={toggleCart} />
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/store" element={<Store />} />
              <Route path="/heritage" element={<Heritage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          <Footer />

          <style>{`
            body {
              margin: 0;
              background: #000;
              color: white;
              font-family: 'Inter', sans-serif;
            }

            .main-content {
              min-height: 100vh;
              transition: padding 0.4s ease;
            }

            @media (min-width: 769px) {
              .main-content {
                padding-left: 70px;
                padding-top: 0;
              }
            }

            @media (max-width: 768px) {
              .main-content {
                padding-left: 0;
                padding-bottom: 65px;
              }
            }
          `}</style>
        </Router>
      </LanguageProvider>
    </CartProvider>
  );
}

export default App;
