import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomeScreen from './pages/HomeScreen';
import ProductDetailScreen from './pages/ProductDetailScreen';
import AIAssistantScreen from './pages/AIAssistantScreen';
import AdminPanel from './pages/AdminPanel';
import AIChatWidget from './components/AIChatWidget';
import { MessageSquareCode, MessageCircle } from 'lucide-react';
import { getSettings } from './services/api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || null);
  const [selectedCategory, setSelectedCategory] = useState('hepsi');
  const [scrollPos, setScrollPos] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [settings, setSettings] = useState({
    whatsappNumber: '905321234567',
    campaignText: '🔥 YAZA ÖZEL DEV FIRSAT: Seçili Duvar Tipi Klima Alımlarında Montaj ve İlk Gaz Dolumu Yetkili Servisimizden HEDİYE! ❄️ KIŞA HAZIRLIK KAMPANYASI: Kombi Değişimlerinde İGDAŞ Mühendislik Onay Belgesi ve Proje Bedeli Bizden! ⚡ Tüm Klima, Kombi ve Petek Modellerinde Müşterilerimize Özel Nakit Ödeme İndirimleri Başladı!'
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (err) {
        console.error('Ayarlar yüklenemedi, varsayılanlar kullanılıyor:', err);
      }
    }
    loadSettings();
  }, []);

  const handleLogin = (newToken) => {
    setToken(newToken);
    localStorage.setItem('adminToken', newToken);
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('adminToken');
  };

  return (
    <Router>
      <div className="app-container">
        {/* Navbar */}
        <Navbar isAuthenticated={!!token} onLogout={handleLogout} />

        {/* Main Content Area */}
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <HomeScreen 
                  category={selectedCategory} 
                  setCategory={setSelectedCategory} 
                  scrollPos={scrollPos}
                  setScrollPos={setScrollPos}
                />
              } 
            />
            <Route path="/product/:id" element={<ProductDetailScreen />} />
            <Route path="/ai-assistant" element={<AIAssistantScreen />} />
            <Route 
              path="/admin" 
              element={
                <AdminPanel 
                  token={token} 
                  onLogin={handleLogin} 
                  onLogout={handleLogout} 
                />
              } 
            />
          </Routes>
        </main>

        {/* Desktop-only Global Floating Actions (WhatsApp & AI helper) */}
        <div className="desktop-floating-actions" style={{ position: 'fixed', bottom: '2rem', right: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 999 }}>
          {/* WhatsApp Support Callout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', justifyContent: 'flex-end' }}>
            <span className="floating-label" style={{ 
              background: '#25d366', 
              color: 'white', 
              padding: '0.4rem 0.8rem', 
              borderRadius: '20px', 
              fontSize: '0.75rem', 
              fontWeight: 700, 
              boxShadow: '0 2px 10px rgba(37, 211, 102, 0.2)',
              pointerEvents: 'none',
              userSelect: 'none'
            }}>
              WhatsApp Destek
            </span>
            <a 
              href={`https://wa.me/${settings.whatsappNumber}`} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ 
                background: 'var(--whatsapp-color)', 
                color: 'white', 
                width: '56px', 
                height: '56px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
                transition: 'transform 0.3s'
              }}
              className="floating-btn"
              title="WhatsApp Destek Hattı"
            >
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.764.456 3.48 1.332 5.004L2 22l5.136-1.332c1.476.804 3.144 1.236 4.876 1.236 5.532 0 10.012-4.476 10.012-10.012C22.024 6.48 17.544 2 12.012 2zm6.012 14.532c-.252.708-1.476 1.38-2.028 1.452-.504.072-1.164.132-3.372-.78-2.82-1.164-4.632-4.032-4.776-4.224-.144-.192-1.14-1.512-1.14-2.892 0-1.38.72-2.052.972-2.328.252-.276.552-.348.732-.348.18 0 .36 0 .516.012.168.012.396-.06.624.492.228.552.78 1.908.852 2.052.072.144.12.312.024.492-.096.192-.144.312-.288.48-.144.168-.3.384-.432.516-.144.144-.3.3-.132.588.168.288.756 1.248 1.62 2.016.9 1.104 1.656 1.44 1.956 1.584.3.144.468.12.648-.072.18-.192.78-.9 1-.12.216.78 1.056 1.536 1.14 1.716.084.18.084.336.042.42-.042.084-.252.18-.504.288z"/>
              </svg>
            </a>
          </div>

          {/* AI Helper Toggle Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', justifyContent: 'flex-end' }}>
            <span className="floating-label" style={{ 
              background: 'linear-gradient(135deg, #38bdf8, #0284c7)', 
              color: 'white', 
              padding: '0.4rem 0.8rem', 
              borderRadius: '20px', 
              fontSize: '0.75rem', 
              fontWeight: 700, 
              boxShadow: '0 2px 10px rgba(2, 132, 199, 0.2)',
              pointerEvents: 'none',
              userSelect: 'none'
            }}>
              Yapay Zeka Sor-Cevap
            </span>
            <button 
              onClick={() => setIsChatOpen(!isChatOpen)}
              style={{ 
                background: 'linear-gradient(135deg, #38bdf8, #0284c7)', 
                color: 'white', 
                width: '56px', 
                height: '56px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(2, 132, 199, 0.4)',
                transition: 'transform 0.3s',
                border: 'none',
                cursor: 'pointer'
              }}
              className="floating-btn"
              title="Yapay Zeka Asistanı"
            >
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8V4H8" />
                <rect width="16" height="12" x="4" y="8" rx="2" />
                <path d="M2 14h2" />
                <path d="M20 14h2" />
                <path d="M15 13v2" />
                <path d="M9 13v2" />
              </svg>
            </button>
          </div>
        </div>

        {/* Global AI Live Chat Widget (Triggered by both desktop float button and mobile bottom nav tab) */}
        <AIChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

        {/* Mobile Bottom Navigation Bar */}
        <div className="mobile-bottom-nav">
          <button onClick={() => { window.location.href = '/'; setSelectedCategory('hepsi'); }} className="mobile-nav-item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <span>Ürünler</span>
          </button>
          
          <button onClick={() => setIsChatOpen(!isChatOpen)} className="mobile-nav-item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 8V4H8" />
              <rect width="16" height="12" x="4" y="8" rx="2" />
              <path d="M2 14h2" />
              <path d="M20 14h2" />
              <path d="M15 13v2" />
              <path d="M9 13v2" />
            </svg>
            <span>Yapay Zeka</span>
          </button>

          <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="mobile-nav-item mobile-nav-item-special">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.764.456 3.48 1.332 5.004L2 22l5.136-1.332c1.476.804 3.144 1.236 4.876 1.236 5.532 0 10.012-4.476 10.012-10.012C22.024 6.48 17.544 2 12.012 2zm6.012 14.532c-.252.708-1.476 1.38-2.028 1.452-.504.072-1.164.132-3.372-.78-2.82-1.164-4.632-4.032-4.776-4.224-.144-.192-1.14-1.512-1.14-2.892 0-1.38.72-2.052.972-2.328.252-.276.552-.348.732-.348.18 0 .36 0 .516.012.168.012.396-.06.624.492.228.552.78 1.908.852 2.052.072.144.12.312.024.492-.096.192-.144.312-.288.48-.144.168-.3.384-.432.516-.144.144-.3.3-.132.588.168.288.756 1.248 1.62 2.016.9 1.104 1.656 1.44 1.956 1.584.3.144.468.12.648-.072.18-.192.78-.9 1-.12.216.78 1.056 1.536 1.14 1.716.084.18.084.336.042.42-.042.084-.252.18-.504.288z"/>
            </svg>
            <span>WhatsApp</span>
          </a>

          <button onClick={() => {
            const el = document.getElementById('contact-section');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.location.href = '/#contact-section';
            }
          }} className="mobile-nav-item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>İletişim</span>
          </button>
        </div>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid var(--border-color)', padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', background: 'rgba(0,0,0,0.1)' }}>
          <div className="container">
            <p>© {new Date().getFullYear()} Ottoma İklimlendirme & Mühendislik Hizmetleri. Tüm hakları saklıdır.</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Klima, kombi, petek bakım, onarım ve montaj çözümleri.
            </p>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .floating-btn:hover {
          transform: scale(1.1) rotate(5deg);
        }
      `}} />
    </Router>
  );
}
