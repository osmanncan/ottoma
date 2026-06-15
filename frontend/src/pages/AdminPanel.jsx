import React, { useState, useEffect } from 'react';
import { login, getProducts, createProduct, updateProduct, deleteProduct, getSettings, updateSettings, uploadImage, getUploadedImages } from '../services/api';
import { Lock, Plus, Edit, Trash2, Save, X, Eye, EyeOff, FileSpreadsheet, Settings, ShoppingBag, Image, Copy, Check } from 'lucide-react';

export default function AdminPanel({ token, onLogin, onLogout }) {
  // Login States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tabs State
  const [activeTab, setActiveTab] = useState('products');

  // Settings State
  const [settings, setSettings] = useState({
    whatsappNumber: '',
    campaignText: '',
    discount1Title: '',
    discount1Value: '',
    discount1Desc: '',
    discount1Link: '',
    discount2Title: '',
    discount2Value: '',
    discount2Desc: '',
    discount2Link: ''
  });

  // Uploaded Images State
  const [uploadedImages, setUploadedImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState('');

  // Dashboard States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form States
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('klima');
  const [formPrice, setFormPrice] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formSpecs, setFormSpecs] = useState([{ key: '', value: '' }]);
  const [formPublished, setFormPublished] = useState(true);

  useEffect(() => {
    if (token) {
      fetchAdminProducts();
      fetchAdminSettings();
      fetchUploadedImages();
    }
  }, [token]);

  const fetchAdminSettings = async () => {
    try {
      const data = await getSettings();
      setSettings(data);
    } catch (err) {
      console.error('Ayarlar yüklenemedi:', err);
    }
  };

  const fetchUploadedImages = async () => {
    try {
      const data = await getUploadedImages();
      setUploadedImages(data);
    } catch (err) {
      console.error('Resimler yüklenemedi:', err);
    }
  };

  const fetchAdminProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts(undefined, true);
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoginError('');
      const data = await login(username, password);
      onLogin(data.token);
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const handleSpecChange = (index, field, val) => {
    const updated = [...formSpecs];
    updated[index][field] = val;
    setFormSpecs(updated);
  };

  const addSpecField = () => {
    setFormSpecs([...formSpecs, { key: '', value: '' }]);
  };

  const removeSpecField = (index) => {
    setFormSpecs(formSpecs.filter((_, i) => i !== index));
  };

  const resetForm = () => {
    setFormName('');
    setFormCategory('klima');
    setFormPrice('');
    setFormImage('');
    setFormDescription('');
    setFormSpecs([{ key: '', value: '' }]);
    setFormPublished(true);
    setIsEditing(false);
    setEditId(null);
  };

  const handleEditClick = (product) => {
    setIsEditing(true);
    setEditId(product.id);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(product.price);
    setFormImage(product.image);
    setFormDescription(product.description);
    setFormPublished(product.published !== false);
    
    // Map specs object back to key-value array
    if (product.specs && Object.keys(product.specs).length > 0) {
      setFormSpecs(Object.entries(product.specs).map(([key, value]) => ({ key, value })));
    } else {
      setFormSpecs([{ key: '', value: '' }]);
    }
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
      try {
        await deleteProduct(id, token);
        alert('Ürün silindi!');
        fetchAdminProducts();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Parse specs array to object
    const specsObj = {};
    formSpecs.forEach(item => {
      if (item.key.trim() && item.value.trim()) {
        specsObj[item.key.trim()] = item.value.trim();
      }
    });

    const payload = {
      name: formName,
      category: formCategory,
      price: Number(formPrice),
      image: formImage || undefined,
      description: formDescription,
      specs: specsObj,
      published: formPublished
    };

    try {
      if (isEditing) {
        await updateProduct(editId, payload, token);
        alert('Ürün başarıyla güncellendi!');
      } else {
        await createProduct(payload, token);
        alert('Ürün başarıyla eklendi!');
      }
      resetForm();
      fetchAdminProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleTogglePublish = async (product) => {
    try {
      const updatedStatus = product.published === false ? true : false;
      await updateProduct(product.id, { ...product, published: updatedStatus }, token);
      fetchAdminProducts();
    } catch (err) {
      alert('Durum güncellenirken hata oluştu: ' + err.message);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        setUploading(true);
        await uploadImage(file.name, reader.result);
        alert('Görsel başarıyla depoya yüklendi!');
        fetchUploadedImages();
      } catch (err) {
        alert(err.message);
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(''), 2000);
  };

  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateSettings(settings, token);
      alert('Genel site ayarları başarıyla güncellendi!');
      fetchAdminSettings();
    } catch (err) {
      alert(err.message);
    }
  };

  // 1. LOGIN SCREEN
  if (!token) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', borderRadius: '16px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'inline-flex', background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
              <Lock size={32} color="#3b82f6" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Admin Girişi</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Ottoma İklimlendirme Yönetim Paneli</p>
          </div>

          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label">Kullanıcı Adı</label>
              <input 
                type="text" 
                required 
                className="form-input" 
                placeholder="admin" 
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: '1.8rem' }}>
              <label className="form-label">Şifre</label>
              <input 
                type="password" 
                required 
                className="form-input" 
                placeholder="••••••••" 
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            {loginError && (
              <div style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center', fontWeight: 600 }}>
                {loginError}
              </div>
            )}

            <button type="submit" className="nav-btn nav-btn-primary" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px' }}>
              Giriş Yap
            </button>
          </form>
          
          <div style={{ marginTop: '1.5rem', padding: '0.8rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <strong>Demo Giriş Bilgileri:</strong><br />
            Kullanıcı adı: <code>admin</code><br />
            Şifre: <code>admin123</code>
          </div>
        </div>
      </div>
    );
  }

  // 2. PANEL DASHBOARD SCREEN
  return (
    <div className="container" style={{ marginTop: '2.5rem' }}>
      
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0284c7' }}>Yönetici Paneli</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Sistemdeki tüm ürünleri ve site genel ayarlarını yönetin.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setActiveTab('products')} 
            className="nav-btn" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: activeTab === 'products' ? '#0284c7' : 'white', 
              color: activeTab === 'products' ? 'white' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
              fontWeight: 700
            }}
          >
            <ShoppingBag size={18} />
            Ürün Yönetimi
          </button>
          
          <button 
            onClick={() => setActiveTab('settings')} 
            className="nav-btn" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: activeTab === 'settings' ? '#0284c7' : 'white', 
              color: activeTab === 'settings' ? 'white' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
              fontWeight: 700
            }}
          >
            <Settings size={18} />
            Genel Site Ayarları
          </button>

          <button 
            onClick={() => setActiveTab('images')} 
            className="nav-btn" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: activeTab === 'images' ? '#0284c7' : 'white', 
              color: activeTab === 'images' ? 'white' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
              fontWeight: 700
            }}
          >
            <Image size={18} />
            Resim Deposu
          </button>
          
          <button 
            onClick={onLogout} 
            className="nav-btn" 
            style={{ background: '#ef4444', color: 'white', border: 'none', fontWeight: 700 }}
          >
            Güvenli Çıkış
          </button>
        </div>
      </div>

      {/* 2A. TAB: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>
          
          {/* Left Form: Add/Edit Product */}
          <div className="glass" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: isEditing ? '#f59e0b' : '#0284c7' }}>
                {isEditing ? <Edit size={20} /> : <Plus size={20} />}
                {isEditing ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
              </h2>
              {isEditing && (
                <button onClick={resetForm} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}>Temizle</button>
              )}
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label className="form-label">Ürün Adı</label>
                <input 
                  type="text" 
                  required 
                  className="form-input" 
                  placeholder="Örn: A+++ Klima 12000 BTU" 
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Kategori</label>
                  <select 
                    className="form-input" 
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value)}
                    style={{ background: '#ffffff', color: 'var(--text-primary)', cursor: 'pointer' }}
                  >
                    <option value="klima">Klima</option>
                    <option value="kombi">Kombi</option>
                    <option value="petek">Petek</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Fiyat (TL)</label>
                  <input 
                    type="number" 
                    required 
                    className="form-input" 
                    placeholder="24500" 
                    value={formPrice}
                    onChange={e => setFormPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Görsel URL'i (Unsplash vb.)</label>
                <input 
                  type="url" 
                  className="form-input" 
                  placeholder="https://images.unsplash.com/..." 
                  value={formImage}
                  onChange={e => setFormImage(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Ürün Açıklaması</label>
                <textarea 
                  className="form-input" 
                  rows="4" 
                  placeholder="Detaylı ürün bilgisi..."
                  value={formDescription}
                  onChange={e => setFormDescription(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Dynamic specs fields */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Teknik Özellikler</span>
                  <button 
                    type="button" 
                    onClick={addSpecField} 
                    style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 700 }}
                  >
                    + Satır Ekle
                  </button>
                </label>

                {formSpecs.map((spec, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="Örn: Garanti" 
                      className="form-input" 
                      value={spec.key}
                      onChange={e => handleSpecChange(idx, 'key', e.target.value)}
                      style={{ flex: 1, padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
                    />
                    <input 
                      type="text" 
                      placeholder="Örn: 3 Yıl" 
                      className="form-input" 
                      value={spec.value}
                      onChange={e => handleSpecChange(idx, 'value', e.target.value)}
                      style={{ flex: 1, padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
                    />
                    {formSpecs.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removeSpecField(idx)} 
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Yayınlama Durumu */}
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', margin: '1rem 0 1.5rem 0' }}>
                <input 
                  type="checkbox" 
                  id="formPublished"
                  checked={formPublished}
                  onChange={e => setFormPublished(e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="formPublished" className="form-label" style={{ marginBottom: 0, cursor: 'pointer', fontWeight: 700 }}>
                  Ürünü Yayına Al (Sitede Gösterilsin)
                </label>
              </div>

              {/* Form Actions */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="nav-btn nav-btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <Save size={18} />
                  {isEditing ? 'Kaydet' : 'Ekle'}
                </button>
                {isEditing && (
                  <button type="button" onClick={resetForm} className="nav-btn" style={{ background: 'rgba(0,0,0,0.05)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <X size={18} />
                    İptal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Right Table/List: Manage existing products */}
          <div className="glass" style={{ padding: '2rem', overflowX: 'auto' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileSpreadsheet size={20} color="#10b981" />
              Mevcut Ürünler ({products.length})
            </h2>

            {loading ? (
              <p style={{ color: 'var(--text-secondary)' }}>Yükleniyor...</p>
            ) : error ? (
              <p style={{ color: '#ef4444' }}>{error}</p>
            ) : (
              <div>
                {/* 1. Klima Table */}
                {(() => {
                  const items = products.filter(p => p.category === 'klima');
                  return (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0284c7', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.3rem', margin: '1.2rem 0 0.6rem 0' }}>
                        ❄️ Klimalar ({items.length})
                      </h3>
                      {items.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.2rem' }}>Klima ürünü bulunmuyor.</p>
                      ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                              <th style={{ padding: '0.6rem 0.3rem', width: '50px' }}>Görsel</th>
                              <th style={{ padding: '0.6rem 0.3rem' }}>Adı</th>
                              <th style={{ padding: '0.6rem 0.3rem', width: '80px' }}>Fiyat</th>
                              <th style={{ padding: '0.6rem 0.3rem', textAlign: 'center', width: '85px' }}>Durum</th>
                              <th style={{ padding: '0.6rem 0.3rem', textAlign: 'right', width: '70px' }}>İşlem</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map(p => (
                              <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                                <td style={{ padding: '0.5rem 0.3rem' }}>
                                  <img src={p.image} alt={p.name} style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', fontWeight: 600, maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.name}>
                                  {p.name}
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', color: '#0284c7', fontWeight: 700 }}>
                                  {p.price.toLocaleString('tr-TR')} TL
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', textAlign: 'center' }}>
                                  <button 
                                    onClick={() => handleTogglePublish(p)} 
                                    style={{ 
                                      background: 'none', 
                                      border: 'none', 
                                      color: p.published !== false ? '#10b981' : '#ef4444', 
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.25rem',
                                      fontWeight: 600
                                    }}
                                    title={p.published !== false ? 'Yayından Kaldır' : 'Yayına Al'}
                                  >
                                    {p.published !== false ? <Eye size={14} /> : <EyeOff size={14} />}
                                    <span style={{ fontSize: '0.7rem' }}>{p.published !== false ? 'Yayında' : 'Taslak'}</span>
                                  </button>
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                                    <button onClick={() => handleEditClick(p)} style={{ background: 'none', border: 'none', color: '#f59e0b', cursor: 'pointer' }} title="Düzenle">
                                      <Edit size={14} />
                                    </button>
                                    <button onClick={() => handleDeleteClick(p.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} title="Sil">
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  );
                })()}

                {/* 2. Kombi Table */}
                {(() => {
                  const items = products.filter(p => p.category === 'kombi');
                  return (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0284c7', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.3rem', margin: '1.2rem 0 0.6rem 0' }}>
                        🔥 Kombiler ({items.length})
                      </h3>
                      {items.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.2rem' }}>Kombi ürünü bulunmuyor.</p>
                      ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                              <th style={{ padding: '0.6rem 0.3rem', width: '50px' }}>Görsel</th>
                              <th style={{ padding: '0.6rem 0.3rem' }}>Adı</th>
                              <th style={{ padding: '0.6rem 0.3rem', width: '80px' }}>Fiyat</th>
                              <th style={{ padding: '0.6rem 0.3rem', textAlign: 'center', width: '85px' }}>Durum</th>
                              <th style={{ padding: '0.6rem 0.3rem', textAlign: 'right', width: '70px' }}>İşlem</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map(p => (
                              <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                                <td style={{ padding: '0.5rem 0.3rem' }}>
                                  <img src={p.image} alt={p.name} style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', fontWeight: 600, maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.name}>
                                  {p.name}
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', color: '#0284c7', fontWeight: 700 }}>
                                  {p.price.toLocaleString('tr-TR')} TL
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', textAlign: 'center' }}>
                                  <button 
                                    onClick={() => handleTogglePublish(p)} 
                                    style={{ 
                                      background: 'none', 
                                      border: 'none', 
                                      color: p.published !== false ? '#10b981' : '#ef4444', 
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.25rem',
                                      fontWeight: 600
                                    }}
                                    title={p.published !== false ? 'Yayından Kaldır' : 'Yayına Al'}
                                  >
                                    {p.published !== false ? <Eye size={14} /> : <EyeOff size={14} />}
                                    <span style={{ fontSize: '0.7rem' }}>{p.published !== false ? 'Yayında' : 'Taslak'}</span>
                                  </button>
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                                    <button onClick={() => handleEditClick(p)} style={{ background: 'none', border: 'none', color: '#f59e0b', cursor: 'pointer' }} title="Düzenle">
                                      <Edit size={14} />
                                    </button>
                                    <button onClick={() => handleDeleteClick(p.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} title="Sil">
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  );
                })()}

                {/* 3. Petek Table */}
                {(() => {
                  const items = products.filter(p => p.category === 'petek');
                  return (
                    <div style={{ marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0284c7', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.3rem', margin: '1.2rem 0 0.6rem 0' }}>
                        📦 Petekler / Radyatörler ({items.length})
                      </h3>
                      {items.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.2rem' }}>Petek ürünü bulunmuyor.</p>
                      ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                              <th style={{ padding: '0.6rem 0.3rem', width: '50px' }}>Görsel</th>
                              <th style={{ padding: '0.6rem 0.3rem' }}>Adı</th>
                              <th style={{ padding: '0.6rem 0.3rem', width: '80px' }}>Fiyat</th>
                              <th style={{ padding: '0.6rem 0.3rem', textAlign: 'center', width: '85px' }}>Durum</th>
                              <th style={{ padding: '0.6rem 0.3rem', textAlign: 'right', width: '70px' }}>İşlem</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map(p => (
                              <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                                <td style={{ padding: '0.5rem 0.3rem' }}>
                                  <img src={p.image} alt={p.name} style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', fontWeight: 600, maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.name}>
                                  {p.name}
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', color: '#0284c7', fontWeight: 700 }}>
                                  {p.price.toLocaleString('tr-TR')} TL
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', textAlign: 'center' }}>
                                  <button 
                                    onClick={() => handleTogglePublish(p)} 
                                    style={{ 
                                      background: 'none', 
                                      border: 'none', 
                                      color: p.published !== false ? '#10b981' : '#ef4444', 
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.25rem',
                                      fontWeight: 600
                                    }}
                                    title={p.published !== false ? 'Yayından Kaldır' : 'Yayına Al'}
                                  >
                                    {p.published !== false ? <Eye size={14} /> : <EyeOff size={14} />}
                                    <span style={{ fontSize: '0.7rem' }}>{p.published !== false ? 'Yayında' : 'Taslak'}</span>
                                  </button>
                                </td>
                                <td style={{ padding: '0.5rem 0.3rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                                    <button onClick={() => handleEditClick(p)} style={{ background: 'none', border: 'none', color: '#f59e0b', cursor: 'pointer' }} title="Düzenle">
                                      <Edit size={14} />
                                    </button>
                                    <button onClick={() => handleDeleteClick(p.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} title="Sil">
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2B. TAB: SYSTEM SETTINGS */}
      {activeTab === 'settings' && (
        <div className="glass" style={{ padding: '2rem', maxWidth: '850px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0284c7' }}>
            <Settings size={20} />
            Genel Site & Kampanya Ayarları
          </h2>

          <form onSubmit={handleSettingsSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              
              <div className="form-group">
                <label className="form-label" style={{ fontWeight: 700 }}>WhatsApp Müşteri Hattı Numarası (Ülke kodu ile bitişik, Örn: 905321234567)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={settings.whatsappNumber}
                  onChange={e => setSettings({ ...settings, whatsappNumber: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontWeight: 700 }}>Üst Kayan Duyuru Metni (Kırmızı/Mavi Kayan Reklam)</label>
                <textarea 
                  className="form-input" 
                  rows="3" 
                  value={settings.campaignText}
                  onChange={e => setSettings({ ...settings, campaignText: e.target.value })}
                />
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0' }} />
              
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0284c7', marginBottom: '1rem' }}>Kampanya Kartı 1 (Klima Montaj Fırsatı vb.)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Kampanya Başlığı</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={settings.discount1Title}
                      onChange={e => setSettings({ ...settings, discount1Title: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Kampanya Değeri (Etiket, örn: %15 İNDİRİM)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={settings.discount1Value}
                      onChange={e => setSettings({ ...settings, discount1Value: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Kampanya Detay Açıklaması</label>
                  <textarea 
                    className="form-input" 
                    rows="2" 
                    value={settings.discount1Desc}
                    onChange={e => setSettings({ ...settings, discount1Desc: e.target.value })}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">WhatsApp Tıklandığında Gönderilecek Hazır Mesaj / Link</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={settings.discount1Link}
                    onChange={e => setSettings({ ...settings, discount1Link: e.target.value })}
                  />
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0' }} />

              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0284c7', marginBottom: '1rem' }}>Kampanya Kartı 2 (Kombi Değişim Fırsatı vb.)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Kampanya Başlığı</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={settings.discount2Title}
                      onChange={e => setSettings({ ...settings, discount2Title: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Kampanya Değeri (Etiket, örn: HEDİYELİ)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={settings.discount2Value}
                      onChange={e => setSettings({ ...settings, discount2Value: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Kampanya Detay Açıklaması</label>
                  <textarea 
                    className="form-input" 
                    rows="2" 
                    value={settings.discount2Desc}
                    onChange={e => setSettings({ ...settings, discount2Desc: e.target.value })}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label">WhatsApp Tıklandığında Gönderilecek Hazır Mesaj / Link</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={settings.discount2Link}
                    onChange={e => setSettings({ ...settings, discount2Link: e.target.value })}
                  />
                </div>
              </div>

            </div>

            <button type="submit" className="nav-btn nav-btn-primary" style={{ width: '100%', padding: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <Save size={18} />
              Tüm Site Ayarlarını Kaydet ve Yayınla
            </button>
          </form>
        </div>
      )}

      {/* 2C. TAB: IMAGE GALLERY */}
      {activeTab === 'images' && (
        <div className="glass" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0284c7', marginBottom: '0.25rem' }}>
                <Image size={20} />
                Ürün Resim Deposu
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Ürünleriniz için görseller yükleyin, saklayın ve linklerini kopyalayarak ürün ekleme formunda kullanın.</p>
            </div>
            
            <div>
              <label 
                className="nav-btn nav-btn-primary" 
                style={{ 
                  cursor: 'pointer', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  fontWeight: 700,
                  opacity: uploading ? 0.7 : 1,
                  pointerEvents: uploading ? 'none' : 'auto'
                }}
              >
                <Plus size={18} />
                {uploading ? 'Yükleniyor...' : 'Yeni Resim Yükle'}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  style={{ display: 'none' }} 
                  disabled={uploading}
                />
              </label>
            </div>
          </div>

          {uploadedImages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', border: '2px dashed var(--border-color)', borderRadius: '8px' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Depoda henüz yüklenmiş resim bulunmuyor.</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Yukarıdaki "Yeni Resim Yükle" butonunu kullanarak ilk görselinizi yükleyebilirsiniz.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
              {uploadedImages.map((imgUrl, index) => {
                const filename = imgUrl.substring(imgUrl.lastIndexOf('/') + 1);
                const isCopied = copiedUrl === imgUrl;
                return (
                  <div key={index} className="glass" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    <div style={{ width: '100%', height: '140px', borderRadius: '8px', overflow: 'hidden', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img 
                        src={imgUrl} 
                        alt={filename} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300';
                        }}
                      />
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }} title={filename}>
                        {filename}
                      </span>
                    </div>

                    <button 
                      onClick={() => handleCopyUrl(imgUrl)}
                      className="nav-btn"
                      style={{ 
                        width: '100%', 
                        padding: '0.5rem', 
                        fontSize: '0.75rem', 
                        fontWeight: 700, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '0.4rem',
                        background: isCopied ? '#10b981' : 'white',
                        color: isCopied ? 'white' : 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                        marginTop: 'auto'
                      }}
                    >
                      {isCopied ? <Check size={14} /> : <Copy size={14} />}
                      {isCopied ? 'Kopyalandı!' : 'Linki Kopyala'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
