import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getSettings } from '../services/api';
import { Wind, Flame, Grid, ShieldCheck, PhoneCall, CheckCircle } from 'lucide-react';

export default function HomeScreen({ category, setCategory, scrollPos, setScrollPos }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [settings, setSettings] = useState({
    whatsappNumber: '905321234567',
    campaignText: '🔥 YAZA ÖZEL DEV FIRSAT: Seçili Duvar Tipi Klima Alımlarında Montaj ve İlk Gaz Dolumu Yetkili Servisimizden HEDİYE! ❄️ KIŞA HAZIRLIK KAMPANYASI: Kombi Değişimlerinde İGDAŞ Mühendislik Onay Belgesi ve Proje Bedeli Bizden! ⚡ Tüm Klima, Kombi ve Petek Modellerinde Müşterilerimize Özel Nakit Ödeme İndirimleri Başladı!',
    discount1Title: 'Klima + Montaj Paketi',
    discount1Value: '%15 İNDİRİM',
    discount1Desc: 'Seçili duvar tipi klimalarda geçerli; ücretsiz ön keşif, 5 metreye kadar bakır borulama, montaj ve gaz dolumu dahil avantajlı paket fırsatı.',
    discount1Link: 'https://wa.me/905321234567?text=Klima%20Montaj%20Kampanyası%20hakkında%20bilgi%20almak%20istiyorum.',
    discount2Title: 'Kombi Değişim Kampanyası',
    discount2Value: 'HEDİYELİ',
    discount2Desc: 'Eski kombisini getiren müşterilerimize Vaillant, Demirdöküm ve E.C.A. yoğuşmalı kombilerde özel indirim ve ücretsiz İGDAŞ proje onayı.',
    discount2Link: 'https://wa.me/905321234567?text=Kombi%20Değişim%20Kampanyası%20hakkında%20bilgi%20almak%20istiyorum.'
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (err) {
        console.error('Ayarlar yüklenemedi:', err);
      }
    }
    loadSettings();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const data = await getProducts(category);
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [category]);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollPos]);

  // Restore scroll position once products load
  useEffect(() => {
    if (!loading && products.length > 0 && scrollPos > 0) {
      // Small timeout to ensure DOM finishes rendering
      const timer = setTimeout(() => {
        window.scrollTo(0, scrollPos);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [loading, products, scrollPos]);

  const categories = [
    { id: 'hepsi', label: 'Tüm Ürünler', icon: <Grid size={16} /> },
    { id: 'klima', label: 'Klimalar', icon: <Wind size={16} /> },
    { id: 'kombi', label: 'Kombiler', icon: <Flame size={16} /> },
    { id: 'petek', label: 'Petekler / Radyatör', icon: <Flame size={16} style={{ transform: 'rotate(90deg)' }} /> }
  ];

  return (
    <div>
      {/* Sliding Marquee Announcement Bar */}
      <div style={{ background: '#e0f2fe', color: '#0284c7', overflow: 'hidden', whiteSpace: 'nowrap', padding: '0.6rem 0', fontSize: '0.9rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
        <div style={{ display: 'inline-block', paddingLeft: '100%', animation: 'marquee 25s linear infinite' }}>
          {settings.campaignText}
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.95)), url("https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&auto=format&fit=crop&q=80") center/cover',
        padding: '5rem 1.5rem',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '2.5rem'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '1rem', color: '#0284c7' }}>
            Evinizin İklimini Değiştirin
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#0284c7', maxWidth: '600px', margin: '0 auto 2rem auto', opacity: 0.85 }}>
            Yüksek verimli kombi, klima ve radyatör petek modelleriyle ideal sıcaklığa en ekonomik yoldan ulaşın.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f0f9ff', padding: '0.6rem 1.2rem', borderRadius: '30px', fontSize: '0.9rem', border: '1px solid rgba(2, 132, 199, 0.15)', color: '#0284c7' }}>
              <ShieldCheck size={18} color="#0284c7" />
              <span style={{ fontWeight: 600 }}>Yetkili Servis Güvencesi</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f0f9ff', padding: '0.6rem 1.2rem', borderRadius: '30px', fontSize: '0.9rem', border: '1px solid rgba(2, 132, 199, 0.15)', color: '#0284c7' }}>
              <PhoneCall size={18} color="#0284c7" />
              <span style={{ fontWeight: 600 }}>Hızlı Kurulum Desteği</span>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns & Special Offers */}
      <section style={{ marginBottom: '4.5rem' }} className="container">
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2.5rem', color: '#0284c7', textAlign: 'center' }}>
          Mevcut Kampanyalar & İndirimler
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          <div className="glass" style={{ padding: '2rem', background: 'linear-gradient(135deg, #ffffff, #e0f2fe)', position: 'relative', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#0284c7', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '30px', fontSize: '0.75rem', fontWeight: 'bold' }}>{settings.discount1Value}</span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.6rem', color: '#0284c7' }}>{settings.discount1Title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              {settings.discount1Desc}
            </p>
            <a href={settings.discount1Link.startsWith('http') ? settings.discount1Link : `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(settings.discount1Link)}`} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              WhatsApp'tan Teklif Al ➔
            </a>
          </div>

          <div className="glass" style={{ padding: '2rem', background: 'linear-gradient(135deg, #ffffff, #e0f2fe)', position: 'relative', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#0284c7', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '30px', fontSize: '0.75rem', fontWeight: 'bold' }}>{settings.discount2Value}</span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.6rem', color: '#0284c7' }}>{settings.discount2Title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              {settings.discount2Desc}
            </p>
            <a href={settings.discount2Link.startsWith('http') ? settings.discount2Link : `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(settings.discount2Link)}`} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              WhatsApp'tan Teklif Al ➔
            </a>
          </div>
          
        </div>
      </section>

      <div className="container">
        {/* Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className="glass"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                borderRadius: '30px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: 600,
                border: category === cat.id ? '1px solid #0284c7' : '1px solid var(--border-color)',
                background: category === cat.id ? '#e0f2fe' : 'var(--bg-card)',
                color: category === cat.id ? '#0284c7' : 'var(--text-secondary)',
                transition: 'all 0.2s'
              }}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>Yükleniyor...</div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#ef4444' }}>Hata: {error}</div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>Bu kategoride ürün bulunamadı.</div>
        ) : (
          <div className="grid-products">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="glass glass-interactive" 
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span 
                    className={`badge badge-${product.category}`} 
                    style={{ position: 'absolute', top: '1rem', left: '1rem' }}
                  >
                    {product.category}
                  </span>
                </div>
                
                <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', minHeight: '3.3rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', color: '#0f172a' }}>
                    {product.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.2rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>
                    {product.description}
                  </p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: 'auto' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Fiyat Teklifi İçin</span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0284c7' }}>
                        {product.price.toLocaleString('tr-TR')} TL
                      </span>
                    </div>
                    
                    <Link to={`/product/${product.id}`}>
                      <button 
                        className="nav-btn nav-btn-primary" 
                        style={{ 
                          fontSize: '0.85rem', 
                          padding: '0.5rem 1rem', 
                          background: 'linear-gradient(135deg, #38bdf8, #0284c7)'
                        }}
                      >
                        İncele
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Why Choose Us & Statistics */}
      <section style={{ marginTop: '5rem', padding: '4rem 0', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: '3rem', color: '#0284c7' }}>
            Neden Ottoma İklimlendirme?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: '#f0f9ff', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem auto' }}>
                <CheckCircle size={32} color="#0284c7" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#0f172a' }}>Orijinal Ürün Garantisi</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Distribütör garantili, açılmamış kutulu ve tam yetkili servis güvencesinde teslimatlar.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: '#f0f9ff', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem auto' }}>
                <CheckCircle size={32} color="#0284c7" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#0f172a' }}>Ücretsiz Ön Keşif</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>WhatsApp hattımızdan iletişime geçerek eviniz için en doğru ürün kapasitesini ücretsiz belirleyin.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: '#f0f9ff', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem auto' }}>
                <CheckCircle size={32} color="#0284c7" />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#0f172a' }}>Aynı Gün Mühendislik</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Kombi değişim ve proje onay işlemlerinde İGDAŞ yetkili mühendislik kadromuzla hızlı hizmet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section style={{ padding: '4rem 0', background: 'rgba(2, 132, 199, 0.02)', borderTop: '1px solid var(--border-color)', overflow: 'hidden' }}>
        <div style={{ padding: '0 1.5rem', marginBottom: '2.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0284c7', marginBottom: '0.5rem' }}>
            Müşterilerimizin Deneyimleri
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Bizi tercih eden müşterilerimizin gerçek ve samimi görüşleri
          </p>
        </div>
        
        <div className="reviews-marquee-container">
          <div className="reviews-marquee-track">
            {[
              {
                stars: 5,
                comment: "Salonumuza klima alırken BTU seçimi konusunda çok kararsızdık. Destek hattındaki yetkililer oda büyüklüğümüze göre Daikin modelini önerdi, ertesi gün de montaja geldiler. Çok memnun kaldık!",
                author: "Ahmet Yılmaz",
                role: "Klima Müşterisi",
                location: "Arnavutköy, İstanbul"
              },
              {
                stars: 5,
                comment: "Kombimiz kış ortasında bozulunca acil olarak Vaillant yoğuşmalı kombi sipariş ettik. WhatsApp üzerinden hızlıca fatura ve kurulum detaylarını netleştirdiler. Çok hızlı servis hizmeti verdiler.",
                author: "Mehmet Kaya",
                role: "Kombi Müşterisi",
                location: "Sarıyer, İstanbul"
              },
              {
                stars: 5,
                comment: "Isınmayan döküm peteklerimizi yenilemek için E.C.A. panel radyatör aldık. Evdeki ısıtma performansı inanılmaz derecede arttı. Doğalgaz faturamızda da gözle görülür bir düşüş oldu. Teşekkürler!",
                author: "Buse Demir",
                role: "Petek Müşterisi",
                location: "Kadıköy, İstanbul"
              },
              {
                stars: 5,
                comment: "Eski klimamızı söküp yenisini taktılar. Ustalar o kadar temiz ve titiz çalıştı ki şaşırdım. Evde tek bir toz parçası bile bırakmadılar. Güler yüzlü ve profesyonel hizmet.",
                author: "Mustafa Öztürk",
                role: "Klima Müşterisi",
                location: "Başakşehir, İstanbul"
              },
              {
                stars: 5,
                comment: "Baymak kombi montajımız için gelen teknik ekip son derece tecrübeliydi. İGDAŞ projesini ve onayını aynı gün içinde halledip kombiyi devreye aldılar. Güvenilir bir firma arayanlara tavsiye ederim.",
                author: "Fatma Aslan",
                role: "Kombi Müşterisi",
                location: "Beylikdüzü, İstanbul"
              },
              {
                stars: 5,
                comment: "Tüm evimizin petek tesisatını baştan sona yenilettik. İşçilik kalitesi harikaydı, her odada homojen bir ısınma sağlandı. Fiyat teklifi de piyasaya göre oldukça makuldu.",
                author: "Ali Rıza Şen",
                role: "Tesisat Müşterisi",
                location: "Arnavutköy, İstanbul"
              },
              {
                stars: 5,
                comment: "Daikin marka klima sipariş ettikten 24 saat sonra montaj tamamlanmıştı. İnternet üzerinden aldığım en hızlı ve sorunsuz hizmetlerden biri oldu. WhatsApp destek ekibine teşekkür ederim.",
                author: "Zeynep Koç",
                role: "Klima Müşterisi",
                location: "Beşiktaş, İstanbul"
              },
              {
                stars: 5,
                comment: "Kombi yıllık bakımını ve petek temizliğini yaptırdım. Peteklerden çıkan kiri görünce neden ısınamadığımızı anladım. İşlem sonrası ev sıcacık oldu, yakıt tüketimimiz düştü.",
                author: "Murat Yıldız",
                role: "Bakım Müşterisi",
                location: "Esenyurt, İstanbul"
              }
            ].concat([
              {
                stars: 5,
                comment: "Salonumuza klima alırken BTU seçimi konusunda çok kararsızdık. Destek hattındaki yetkililer oda büyüklüğümüze göre Daikin modelini önerdi, ertesi gün de montaja geldiler. Çok memnun kaldık!",
                author: "Ahmet Yılmaz",
                role: "Klima Müşterisi",
                location: "Arnavutköy, İstanbul"
              },
              {
                stars: 5,
                comment: "Kombimiz kış ortasında bozulunca acil olarak Vaillant yoğuşmalı kombi sipariş ettik. WhatsApp üzerinden hızlıca fatura ve kurulum detaylarını netleştirdiler. Çok hızlı servis hizmeti verdiler.",
                author: "Mehmet Kaya",
                role: "Kombi Müşterisi",
                location: "Sarıyer, İstanbul"
              },
              {
                stars: 5,
                comment: "Isınmayan döküm peteklerimizi yenilemek için E.C.A. panel radyatör aldık. Evdeki ısıtma performansı inanılmaz derecede arttı. Doğalgaz faturamızda da gözle görülür bir düşüş oldu. Teşekkürler!",
                author: "Buse Demir",
                role: "Petek Müşterisi",
                location: "Kadıköy, İstanbul"
              },
              {
                stars: 5,
                comment: "Eski klimamızı söküp yenisini taktılar. Ustalar o kadar temiz ve titiz çalıştı ki şaşırdım. Evde tek bir toz parçası bile bırakmadılar. Güler yüzlü ve profesyonel hizmet.",
                author: "Mustafa Öztürk",
                role: "Klima Müşterisi",
                location: "Başakşehir, İstanbul"
              },
              {
                stars: 5,
                comment: "Baymak kombi montajımız için gelen teknik ekip son derece tecrübeliydi. İGDAŞ projesini ve onayını aynı gün içinde halledip kombiyi devreye aldılar. Güvenilir bir firma arayanlara tavsiye ederim.",
                author: "Fatma Aslan",
                role: "Kombi Müşterisi",
                location: "Beylikdüzü, İstanbul"
              },
              {
                stars: 5,
                comment: "Tüm evimizin petek tesisatını baştan sona yenilettik. İşçilik kalitesi harikaydı, her odada homojen bir ısınma sağlandı. Fiyat teklifi de piyasaya göre oldukça makuldu.",
                author: "Ali Rıza Şen",
                role: "Tesisat Müşterisi",
                location: "Arnavutköy, İstanbul"
              },
              {
                stars: 5,
                comment: "Daikin marka klima sipariş ettikten 24 saat sonra montaj tamamlanmıştı. İnternet üzerinden aldığım en hızlı ve sorunsuz hizmetlerden biri oldu. WhatsApp destek ekibine teşekkür ederim.",
                author: "Zeynep Koç",
                role: "Klima Müşterisi",
                location: "Beşiktaş, İstanbul"
              },
              {
                stars: 5,
                comment: "Kombi yıllık bakımını ve petek temizliğini yaptırdım. Peteklerden çıkan kiri görünce neden ısınamadığımızı anladım. İşlem sonrası ev sıcacık oldu, yakıt tüketimimiz düştü.",
                author: "Murat Yıldız",
                role: "Bakım Müşterisi",
                location: "Esenyurt, İstanbul"
              }
            ]).map((rev, idx) => (
              <div key={idx} className="review-card-premium">
                <div>
                  <div style={{ color: '#f59e0b', fontSize: '1.1rem', marginBottom: '0.6rem' }}>
                    {'★'.repeat(rev.stars)}
                  </div>
                  <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.2rem', fontStyle: 'italic' }}>
                    "{rev.comment}"
                  </p>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>
                    {rev.author}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.1rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#0284c7', fontWeight: 500 }}>
                      {rev.role}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {rev.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact and Map Section */}
      <section id="contact-section" style={{ padding: '4rem 0', borderTop: '1px solid var(--border-color)', background: '#ffffff' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: '3rem', color: '#0284c7' }}>
            İletişim & Ulaşım Bilgileri
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'stretch' }}>
            
            {/* Left: Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem', color: '#0f172a' }}>
                  Karadeniz Mühendislik & İklimlendirme Showroom
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem' }}>
                  Klimadan kombiye, radyatör sistemlerinden akıllı iklimlendirme ünitelerine kadar tüm ürün modellerimizi showroomumuzda yakından inceleyebilirsiniz.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f0f9ff', padding: '0.6rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#0284c7', fontSize: '1.2rem', fontWeight: 'bold' }}>📞</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Telefon Müşteri Hattı</span>
                      <a href={`tel:+${settings.whatsappNumber}`} style={{ fontWeight: 700, color: '#0f172a' }}>
                        +{settings.whatsappNumber.replace(/(\d{2})(\d{3})(\d{3})(\d{2})(\d{2})/, "$1 ($2) $3 $4 $5")}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f0f9ff', padding: '0.6rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#0284c7', fontSize: '1.2rem', fontWeight: 'bold' }}>✉️</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>E-Posta Adresi</span>
                      <a href="mailto:destek@ottomaiklimlendirme.com" style={{ fontWeight: 700, color: '#0f172a' }}>destek@ottomaiklimlendirme.com</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f0f9ff', padding: '0.6rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#0284c7', fontSize: '1.2rem', fontWeight: 'bold' }}>📍</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Adres Bilgisi</span>
                      <address style={{ fontStyle: 'normal', fontWeight: 700, color: '#0f172a' }}>
                        Taşoluk Mahallesi, Arnavutköy / İstanbul
                      </address>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#f0f9ff', padding: '0.6rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: '#0284c7', fontSize: '1.2rem', fontWeight: 'bold' }}>🕒</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Çalışma Saatleri</span>
                      <span style={{ fontWeight: 700, color: '#0f172a' }}>Pazartesi - Cumartesi: 09:00 - 19:00 (Pazar: Kapalı)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right: Embedded Interactive Map */}
            <div className="glass" style={{ borderRadius: '16px', overflow: 'hidden', height: '380px', border: '1px solid var(--border-color)', position: 'relative' }}>
              <iframe 
                src="https://maps.google.com/maps?q=41.1900253,28.7360128&t=&z=17&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Google Maps Location"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
