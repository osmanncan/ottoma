import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wind, LogOut, MessageCircle } from 'lucide-react';

export default function Navbar({ isAuthenticated, onLogout }) {
  const location = useLocation();

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If we are on detail page, go to home first then scroll (or fallback redirect)
      window.location.href = '/#contact-section';
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <Wind size={28} style={{ color: '#0284c7' }} />
          <span>Ottoma İklimlendirme</span>
        </Link>
        
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Ürünlerimiz
          </Link>
          
          <a 
            href="#contact-section" 
            onClick={handleScrollToContact}
            className="nav-link"
          >
            İletişim
          </a>

          {isAuthenticated && (
            <>
              <Link 
                to="/admin" 
                className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
                style={{ color: '#0284c7', fontWeight: 'bold' }}
              >
                Panel
              </Link>
              <button onClick={onLogout} className="nav-btn nav-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: '#ef4444', border: 'none' }}>
                <LogOut size={16} />
                Çıkış
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
