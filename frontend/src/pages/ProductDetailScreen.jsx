import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct, getSettings } from '../services/api';
import { ArrowLeft, MessageCircle, Info } from 'lucide-react';

export default function ProductDetailScreen() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [settings, setSettings] = useState({ whatsappNumber: '905321234567' });

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchProductAndSettings() {
      try {
        setLoading(true);
        const [prodData, settingsData] = await Promise.all([
          getProduct(id),
          getSettings().catch(err => {
            console.error(err);
            return { whatsappNumber: '905321234567' };
          })
        ]);
        setProduct(prodData);
        setSettings(settingsData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProductAndSettings();
  }, [id]);

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>Ürün detayları yükleniyor...</div>;
  }

  if (error || !product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '5rem' }}>
        <p style={{ color: '#ef4444', marginBottom: '1.5rem' }}>{error || 'Ürün bulunamadı.'}</p>
        <Link to="/" style={{ color: 'var(--color-cooling-start)', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={18} /> Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  // Create WhatsApp message link
  const whatsappMessage = encodeURIComponent(`Merhaba, web sitenizden "${product.name}" (Fiyat: ${product.price.toLocaleString('tr-TR')} TL) ürünü hakkında bilgi ve güncel kampanya detaylarını almak istiyorum.`);
  const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="container" style={{ marginTop: '3rem' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '2rem', hover: 'color: white' }}>
        <ArrowLeft size={20} /> Ürün Listesine Geri Dön
      </Link>

      <div className="glass product-detail-grid">
        
        {/* Product Image */}
        <div className="product-detail-image">
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Product Details */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem' }}>
              <span className={`badge badge-${product.category}`}>{product.category}</span>
              <span style={{ fontSize: '0.85rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.2rem', fontWeight: 600 }}>
                <Info size={14} /> Ücretsiz Keşif Desteği
              </span>
            </div>

            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '1rem' }}>{product.name}</h1>
            
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: '#10b981' }}>
                {product.price.toLocaleString('tr-TR')} TL
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>*KDV Dahil Değildir</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.7' }}>
              {product.description}
            </p>

            {/* Technical Specifications */}
            {product.specs && Object.keys(product.specs).length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--text-primary)' }}>Teknik Özellikler</h4>
                <div style={{ display: 'grid', gap: '0.6rem' }}>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div 
                      key={key} 
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        padding: '0.6rem 0.8rem', 
                        background: 'rgba(255,255,255,0.02)', 
                        border: '1px solid var(--border-color)', 
                        borderRadius: '6px',
                        fontSize: '0.9rem'
                      }}
                    >
                      <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{key}</span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <div>
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '0.8rem', 
                background: 'var(--whatsapp-color)', 
                color: 'white', 
                padding: '1rem 2rem', 
                borderRadius: '30px', 
                fontWeight: 700, 
                fontSize: '1.1rem',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.3)',
                transition: 'all 0.3s'
              }}
              className="whatsapp-btn"
            >
              <MessageCircle size={24} />
              <span>WhatsApp ile Teklif Al</span>
            </a>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5);
          opacity: 0.95;
        }
      `}} />
    </div>
  );
}
