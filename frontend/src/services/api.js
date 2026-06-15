// Base URL configuration - if empty, we fall back to Client-Side Mock Mode (LocalStorage)
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// --- MOCK DATABASE (LOCAL STORAGE FALLBACK FOR EASY DEPLOYMENT) ---
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Daikin Sensira A++ 12000 BTU Inverter Klima",
    category: "klima",
    price: 26500,
    description: "Daikin kalitesiyle üstün Japon teknolojisi. Sessiz çalışma (21 dB), yüksek sezonsal verimlilik ve R32 çevre dostu gaz teknolojisine sahip duvar tipi inverter split klima.",
    image: "/images/klimalar/Klima1.png",
    specs: {
      "Kapasite": "12000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "Daikin",
      "Ses Seviyesi": "21 dB(A)",
      "Garanti Süresi": "3 Yıl"
    },
    published: true
  },
  {
    id: 2,
    name: "Demirdöküm Nitromix P 24 kW Yoğuşmalı Kombi",
    category: "kombi",
    price: 21800,
    description: "Çift eşanjör yapısı ve tam yoğuşma teknolojisiyle yüksek yakıt tasarrufu. Kompakt boyutları ve dijital kontrol paneliyle kullanım kolaylığı sunar.",
    image: "/images/kombiler/kombi1.jpg",
    specs: {
      "Kapasite": "24 kW (20.000 kcal/h)",
      "Verim Sınıfı": "A (%94 Yoğuşma)",
      "Marka": "Demirdöküm",
      "Eşanjör Tipi": "Çift Eşanjör",
      "Garanti Süresi": "3 Yıl"
    },
    published: true
  },
  {
    id: 3,
    name: "E.C.A. Panel Radyatör PKKP 600x1200 mm",
    category: "petek",
    price: 2150,
    description: "Korozyona karşı üstün direnç gösteren özel kataforez boya kaplaması. Optimal kanal geometrisi sayesinde hızlı ısı transferi ve yüksek ısıl güç çıkışı sağlar.",
    image: "/images/petekler/petek1.jpg",
    specs: {
      "Tip": "PKKP 22",
      "Yükseklik": "600 mm",
      "Genişlik": "1200 mm",
      "Marka": "E.C.A.",
      "Maks. Basınç": "10 Bar"
    },
    published: true
  },
  {
    id: 4,
    name: "Baymak Elegant Plus 12000 BTU Duvar Tipi Klima",
    category: "klima",
    price: 22400,
    description: "4 yönlü otomatik hava yönlendirme, ECO modu ve aktif karbon filtreleme. Fiyat/performans oranı en yüksek, kullanıcı dostu inverter klima modellerinden biri.",
    image: "/images/klimalar/Klima2.png",
    specs: {
      "Kapasite": "12000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "Baymak",
      "Hava Yönlendirme": "4 Yönlü Otomatik",
      "Filtre Tipi": "Aktif Carbon"
    },
    published: true
  },
  {
    id: 5,
    name: "E.C.A. Proteus Premix 24 kW Tam Yoğuşmalı Kombi",
    category: "kombi",
    price: 23200,
    description: "Yüksek modülasyon oranı (1:10) sayesinde enerji tasarrufunda lider. Sessiz çalışma, akıllı oda termostatı entegrasyonu ve paslanmaz çelik brülör kalitesi.",
    image: "/images/kombiler/kombi2.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Modülasyon Oranı": "1:10",
      "Marka": "E.C.A.",
      "Brülör Tipi": "Paslanmaz Çelik",
      "Ses Seviyesi": "49 dB"
    },
    published: true
  },
  {
    id: 6,
    name: "Dikey Dekoratif Antrasit Radyatör (1800x600 mm)",
    category: "petek",
    price: 5400,
    description: "Dar alanlar ve modern salon tasarımları için şık dikey radyatör çözümü. Çizilmeye dayanıklı mat antrasit fırın boyası ile evinize estetik katar.",
    image: "/images/petekler/petek2.jpg",
    specs: {
      "Tasarım": "Dikey Panel",
      "Renk": "Mat Antrasit",
      "Yükseklik": "1800 mm",
      "Genişlik": "600 mm",
      "Malzeme": "Çelik"
    },
    published: true
  },
  {
    id: 7,
    name: "Mitsubishi Heavy Premium Inverter 18000 BTU Klima",
    category: "klima",
    price: 43500,
    description: "3D Auto hava dağılımı, alerjen temizleme filtresi ve çok yüksek soğutma verimliliği sunan üst düzey klima çözümü. Geniş salonlar ve ofisler için idealdir.",
    image: "/images/klimalar/klima3.jpg",
    specs: {
      "Kapasite": "18000 BTU",
      "Enerji Sınıfı": "A+++",
      "Marka": "Mitsubishi Heavy",
      "Hava Akışı": "3D Otomatik",
      "Garanti Süresi": "5 Yıl"
    },
    published: true
  },
  {
    id: 8,
    name: "Vaillant ecoTEC Intro 24 kW Yoğuşmalı Kombi",
    category: "kombi",
    price: 25900,
    description: "Alman mühendisliği ile üretilmiş son derece kompakt ve şık tasarımlı tam yoğuşmalı kombi. Dokunmatik cam panel arayüzü ile modern kontrol sağlar.",
    image: "/images/kombiler/kombi3.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Marka": "Vaillant",
      "Kontrol Paneli": "Dokunmatik LCD",
      "Üretim Yeri": "Almanya",
      "Boyutlar": "626 x 400 x 270 mm"
    },
    published: true
  },
  {
    id: 9,
    name: "Banyo Havlupan Petek Krom (1200x500 mm)",
    category: "petek",
    price: 3100,
    description: "Banyolarınız için hem havlu kurutucu hem de yüksek ısıtmalı şık krom kaplama radyatör. Kolay temizlenen yüzey ve paslanmaz çelik gövde.",
    image: "/images/petekler/petek3.jpg",
    specs: {
      "Tip": "Havlupan",
      "Kaplama": "Parlak Krom",
      "Yükseklik": "1200 mm",
      "Genişlik": "500 mm",
      "Aks Aralığı": "450 mm"
    },
    published: true
  },
  {
    id: 10,
    name: "E.C.A. Dekoratif Yatay Panel Radyatör (600x800 mm)",
    category: "petek",
    price: 2450,
    description: "Yüksek ısıl verim sunan, modern yatay panel tasarımı ve E.C.A. kalitesiyle uzun ömürlü kullanım sağlayan dekoratif panel radyatör petek.",
    image: "/images/petekler/petek4.jpg",
    specs: {
      "Tip": "Yatay Panel",
      "Yükseklik": "600 mm",
      "Genişlik": "800 mm",
      "Marka": "E.C.A.",
      "Garanti Süresi": "5 Yıl"
    },
    published: true
  },
  {
    id: 11,
    name: "Bosch Climate 3000i 9000 BTU Inverter Klima",
    category: "klima",
    price: 19800,
    description: "Bireysel iklimlendirme ihtiyacınız için yüksek performans. Kendi kendini temizleme fonksiyonu ve 'Benim Modum' kişiselleştirilebilir işletim hafızası.",
    image: "/images/klimalar/klima4.jpg",
    specs: {
      "Kapasite": "9000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "Bosch",
      "Filtreleme": "HD Toz Filtresi",
      "Garanti Süresi": "3 Yıl"
    },
    published: true
  },
  {
    id: 12,
    name: "E.C.A. Spylos A++ 12000 BTU Inverter Klima",
    category: "klima",
    price: 21200,
    description: "Hızlı ısıtma ve soğutma (Turbo) modu. Akıllı kanat hafızası ve düşük enerji tüketimiyle konforu bütçenizi yormadan sağlar.",
    image: "/images/klimalar/klima5.png",
    specs: {
      "Kapasite": "12000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "E.C.A.",
      "Turbo Modu": "Var",
      "Uyku Modu": "Var"
    },
    published: true
  },
  {
    id: 13,
    name: "Bosch Condens 2200i W 24 kW Tam Yoğuşmalı Kombi",
    category: "kombi",
    price: 24900,
    description: "Bosch kalitesiyle şık tasarım ve yüksek tasarruf. 1:5 geniş modülasyon aralığı ve sessiz çalışma konseptiyle evinize huzur getirir.",
    image: "/images/kombiler/kombi4.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Marka": "Bosch",
      "Modülasyon": "1:5 Modülasyon Oranı",
      "Ses Seviyesi": "43 dB",
      "Garanti Süresi": "3 Yıl"
    },
    published: true
  },
  {
    id: 14,
    name: "Baymak Duo Tec Compact 24 kW Yoğuşmalı Kombi",
    category: "kombi",
    price: 22800,
    description: "Yeni nesil pirinç hidrolik blok yapısı sayesinde yüksek dayanıklılık. Minimalist tasarımıyla mutfak veya dolap içlerine kolayca sığar.",
    image: "/images/kombiler/kombi5.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Marka": "Baymak",
      "Blok Yapısı": "Pirinç Hidrolik Blok",
      "Pompa Tipi": "Frekans Konvertörlü",
      "Boyut": "Compact (Küçük Ebat)"
    },
    published: true
  },
  {
    id: 15,
    name: "Demirdöküm Panel Radyatör PKKP 600x1000 mm",
    category: "petek",
    price: 1980,
    description: "Dünya standartlarında yüksek ısıl verimlilik. Özel çinko fosfat kaplaması ve elektrostatik toz boyasıyla paslanmaya karşı maksimum koruma sağlar.",
    image: "/images/petekler/petek5.jpg",
    specs: {
      "Tip": "PKKP 22",
      "Yükseklik": "600 mm",
      "Genişlik": "1000 mm",
      "Marka": "Demirdöküm",
      "Maks. Çalışma Sıcaklığı": "110 °C"
    },
    published: true
  }
];

const DEFAULT_SETTINGS = {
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
};

// Helper functions for localStorage
const getLocalProducts = () => {
  const data = localStorage.getItem('ottoma_products');
  if (!data) {
    localStorage.setItem('ottoma_products', JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }
  return JSON.parse(data);
};

const saveLocalProducts = (products) => {
  localStorage.setItem('ottoma_products', JSON.stringify(products));
};

const getLocalSettings = () => {
  const data = localStorage.getItem('ottoma_settings');
  if (!data) {
    localStorage.setItem('ottoma_settings', JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
  return JSON.parse(data);
};

const saveLocalSettings = (settings) => {
  localStorage.setItem('ottoma_settings', JSON.stringify(settings));
};

const getLocalUploadedImages = () => {
  const data = localStorage.getItem('ottoma_uploaded_images');
  return data ? JSON.parse(data) : [];
};

const saveLocalUploadedImages = (images) => {
  localStorage.setItem('ottoma_uploaded_images', JSON.stringify(images));
};

// --- API IMPLEMENTATION ---

export const getProducts = async (category = 'hepsi', admin = false) => {
  if (!API_BASE_URL) {
    // Client-side mock fallback
    let list = getLocalProducts();
    if (!admin) {
      list = list.filter(p => p.published !== false);
    }
    if (category && category !== 'hepsi') {
      list = list.filter(p => p.category === category);
    }
    return list;
  }

  try {
    let url = `${API_BASE_URL}/products?`;
    if (category && category !== 'hepsi') {
      url += `category=${category}&`;
    }
    if (admin) {
      url += `admin=true`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error('Ürünler yüklenirken bir hata oluştu');
    return response.json();
  } catch (error) {
    console.warn("Backend API connection failed, falling back to Local Mock Data:", error);
    // Fallback to local storage if remote API fails
    let list = getLocalProducts();
    if (!admin) {
      list = list.filter(p => p.published !== false);
    }
    if (category && category !== 'hepsi') {
      list = list.filter(p => p.category === category);
    }
    return list;
  }
};

export const getProduct = async (id) => {
  if (!API_BASE_URL) {
    const list = getLocalProducts();
    const product = list.find(p => p.id === parseInt(id));
    if (!product) throw new Error('Ürün bulunamadı');
    return product;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Ürün detayı yüklenirken bir hata oluştu');
    return response.json();
  } catch (error) {
    console.warn("Backend API connection failed, falling back to Local Mock Data:", error);
    const list = getLocalProducts();
    const product = list.find(p => p.id === parseInt(id));
    if (!product) throw new Error('Ürün bulunamadı');
    return product;
  }
};

export const login = async (username, password) => {
  if (!API_BASE_URL) {
    if (username === 'admin' && password === 'admin123') {
      return { success: true, token: 'mock-jwt-token-123456789', message: 'Giriş başarılı' };
    } else {
      throw new Error('Hatalı kullanıcı adı veya şifre!');
    }
  }

  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Giriş yapılamadı');
    return data;
  } catch (error) {
    console.warn("Backend API connection failed, using Local authentication:", error);
    if (username === 'admin' && password === 'admin123') {
      return { success: true, token: 'mock-jwt-token-123456789', message: 'Giriş başarılı' };
    } else {
      throw new Error('Hatalı kullanıcı adı veya şifre!');
    }
  }
};

export const createProduct = async (productData, token) => {
  if (!API_BASE_URL) {
    const list = getLocalProducts();
    const newProduct = {
      ...productData,
      id: list.length > 0 ? Math.max(...list.map(p => p.id)) + 1 : 1,
      price: Number(productData.price),
      published: productData.published !== undefined ? productData.published : true,
      specs: productData.specs || {}
    };
    list.push(newProduct);
    saveLocalProducts(list);
    return { success: true, product: newProduct };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(productData)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Ürün eklenemedi');
    return data;
  } catch (error) {
    console.warn("Backend API failed, updating Local Storage instead:", error);
    const list = getLocalProducts();
    const newProduct = {
      ...productData,
      id: list.length > 0 ? Math.max(...list.map(p => p.id)) + 1 : 1,
      price: Number(productData.price),
      published: productData.published !== undefined ? productData.published : true,
      specs: productData.specs || {}
    };
    list.push(newProduct);
    saveLocalProducts(list);
    return { success: true, product: newProduct };
  }
};

export const updateProduct = async (id, productData, token) => {
  if (!API_BASE_URL) {
    const list = getLocalProducts();
    const index = list.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error('Ürün bulunamadı');
    list[index] = {
      ...list[index],
      ...productData,
      price: productData.price !== undefined ? Number(productData.price) : list[index].price,
      specs: productData.specs || list[index].specs
    };
    saveLocalProducts(list);
    return { success: true, product: list[index] };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(productData)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Ürün güncellenemedi');
    return data;
  } catch (error) {
    console.warn("Backend API failed, updating Local Storage instead:", error);
    const list = getLocalProducts();
    const index = list.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error('Ürün bulunamadı');
    list[index] = {
      ...list[index],
      ...productData,
      price: productData.price !== undefined ? Number(productData.price) : list[index].price,
      specs: productData.specs || list[index].specs
    };
    saveLocalProducts(list);
    return { success: true, product: list[index] };
  }
};

export const deleteProduct = async (id, token) => {
  if (!API_BASE_URL) {
    let list = getLocalProducts();
    list = list.filter(p => p.id !== parseInt(id));
    saveLocalProducts(list);
    return { success: true, message: 'Ürün başarıyla silindi.' };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { 
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Ürün silinemedi');
    return data;
  } catch (error) {
    console.warn("Backend API failed, deleting from Local Storage instead:", error);
    let list = getLocalProducts();
    list = list.filter(p => p.id !== parseInt(id));
    saveLocalProducts(list);
    return { success: true, message: 'Ürün başarıyla silindi.' };
  }
};

export const getSettings = async () => {
  if (!API_BASE_URL) {
    return getLocalSettings();
  }

  try {
    const response = await fetch(`${API_BASE_URL}/settings`);
    if (!response.ok) throw new Error('Ayarlar yüklenemedi');
    return response.json();
  } catch (error) {
    console.warn("Backend API failed, using Local settings:", error);
    return getLocalSettings();
  }
};

export const updateSettings = async (settingsData, token) => {
  if (!API_BASE_URL) {
    const current = getLocalSettings();
    const updated = { ...current, ...settingsData };
    saveLocalSettings(updated);
    return { success: true, settings: updated };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/settings`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(settingsData)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Ayarlar güncellenemedi');
    return data;
  } catch (error) {
    console.warn("Backend API failed, updating Local settings:", error);
    const current = getLocalSettings();
    const updated = { ...current, ...settingsData };
    saveLocalSettings(updated);
    return { success: true, settings: updated };
  }
};

export const uploadImage = async (filename, base64) => {
  if (!API_BASE_URL) {
    // Save image base64 locally in local storage for demo purposes
    const images = getLocalUploadedImages();
    const imageUrl = base64; // We can use the base64 URI directly as URL in client mode!
    images.push(imageUrl);
    saveLocalUploadedImages(images);
    return { success: true, url: imageUrl };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename, base64 })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Resim yüklenemedi');
    return data;
  } catch (error) {
    console.warn("Backend API failed, storing image in Local Storage:", error);
    const images = getLocalUploadedImages();
    const imageUrl = base64;
    images.push(imageUrl);
    saveLocalUploadedImages(images);
    return { success: true, url: imageUrl };
  }
};

export const getUploadedImages = async () => {
  if (!API_BASE_URL) {
    return getLocalUploadedImages();
  }

  try {
    const response = await fetch(`${API_BASE_URL}/uploads`);
    if (!response.ok) throw new Error('Yüklenen resimler alınamadı');
    return response.json();
  } catch (error) {
    console.warn("Backend API failed, getting images from Local Storage:", error);
    return getLocalUploadedImages();
  }
};
