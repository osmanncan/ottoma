import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env file
const rootEnvPath = path.join(__dirname, '..', '.env');
const localEnvPath = path.join(__dirname, '.env');
const envPath = fs.existsSync(rootEnvPath) ? rootEnvPath : (fs.existsSync(localEnvPath) ? localEnvPath : null);

if (envPath) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split(/\r?\n/).forEach(line => {
    if (line.trim().startsWith('#')) return;
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
      process.env[key.trim()] = valueParts.join('=').trim();
    }
  });
}

const app = express();
const PORT = 5000;

app.use(cors());
// Set a higher limit for base64 upload payloads
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

// Mock database in memory
let products = [
  {
    id: 1,
    name: "Daikin Sensira A++ 12000 BTU Inverter Klima",
    category: "klima",
    price: 26500,
    description: "Daikin kalitesiyle üstün Japon teknolojisi. Sessiz çalışma (21 dB), yüksek sezonsal verimlilik ve R32 çevre dostu gaz teknolojisine sahip duvar tipi inverter split klima.",
    image: "http://localhost:5000/images/klimalar/Klima1.png",
    specs: {
      "Kapasite": "12000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "Daikin",
      "Ses Seviyesi": "21 dB(A)",
      "Garanti Süresi": "3 Yıl"
    }
  },
  {
    id: 2,
    name: "Demirdöküm Nitromix P 24 kW Yoğuşmalı Kombi",
    category: "kombi",
    price: 21800,
    description: "Çift eşanjör yapısı ve tam yoğuşma teknolojisiyle yüksek yakıt tasarrufu. Kompakt boyutları ve dijital kontrol paneliyle kullanım kolaylığı sunar.",
    image: "http://localhost:5000/images/kombiler/kombi1.jpg",
    specs: {
      "Kapasite": "24 kW (20.000 kcal/h)",
      "Verim Sınıfı": "A (%94 Yoğuşma)",
      "Marka": "Demirdöküm",
      "Eşanjör Tipi": "Çift Eşanjör",
      "Garanti Süresi": "3 Yıl"
    }
  },
  {
    id: 3,
    name: "E.C.A. Panel Radyatör PKKP 600x1200 mm",
    category: "petek",
    price: 2150,
    description: "Korozyona karşı üstün direnç gösteren özel kataforez boya kaplaması. Optimal kanal geometrisi sayesinde hızlı ısı transferi ve yüksek ısıl güç çıkışı sağlar.",
    image: "http://localhost:5000/images/petekler/petek1.jpg",
    specs: {
      "Tip": "PKKP 22",
      "Yükseklik": "600 mm",
      "Genişlik": "1200 mm",
      "Marka": "E.C.A.",
      "Maks. Basınç": "10 Bar"
    }
  },
  {
    id: 4,
    name: "Baymak Elegant Plus 12000 BTU Duvar Tipi Klima",
    category: "klima",
    price: 22400,
    description: "4 yönlü otomatik hava yönlendirme, ECO modu ve aktif karbon filtreleme. Fiyat/performans oranı en yüksek, kullanıcı dostu inverter klima modellerinden biri.",
    image: "http://localhost:5000/images/klimalar/Klima2.png",
    specs: {
      "Kapasite": "12000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "Baymak",
      "Hava Yönlendirme": "4 Yönlü Otomatik",
      "Filtre Tipi": "Aktif Carbon"
    }
  },
  {
    id: 5,
    name: "E.C.A. Proteus Premix 24 kW Tam Yoğuşmalı Kombi",
    category: "kombi",
    price: 23200,
    description: "Yüksek modülasyon oranı (1:10) sayesinde enerji tasarrufunda lider. Sessiz çalışma, akıllı oda termostatı entegrasyonu ve paslanmaz çelik brülör kalitesi.",
    image: "http://localhost:5000/images/kombiler/kombi2.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Modülasyon Oranı": "1:10",
      "Marka": "E.C.A.",
      "Brülör Tipi": "Paslanmaz Çelik",
      "Ses Seviyesi": "49 dB"
    }
  },
  {
    id: 6,
    name: "Dikey Dekoratif Antrasit Radyatör (1800x600 mm)",
    category: "petek",
    price: 5400,
    description: "Dar alanlar ve modern salon tasarımları için şık dikey radyatör çözümü. Çizilmeye dayanıklı mat antrasit fırın boyası ile evinize estetik katar.",
    image: "http://localhost:5000/images/petekler/petek2.jpg",
    specs: {
      "Tasarım": "Dikey Panel",
      "Renk": "Mat Antrasit",
      "Yükseklik": "1800 mm",
      "Genişlik": "600 mm",
      "Malzeme": "Çelik"
    }
  },
  {
    id: 7,
    name: "Mitsubishi Heavy Premium Inverter 18000 BTU Klima",
    category: "klima",
    price: 43500,
    description: "3D Auto hava dağılımı, alerjen temizleme filtresi ve çok yüksek soğutma verimliliği sunan üst düzey klima çözümü. Geniş salonlar ve ofisler için idealdir.",
    image: "http://localhost:5000/images/klimalar/klima3.jpg",
    specs: {
      "Kapasite": "18000 BTU",
      "Enerji Sınıfı": "A+++",
      "Marka": "Mitsubishi Heavy",
      "Hava Akışı": "3D Otomatik",
      "Garanti Süresi": "5 Yıl"
    }
  },
  {
    id: 8,
    name: "Vaillant ecoTEC Intro 24 kW Yoğuşmalı Kombi",
    category: "kombi",
    price: 25900,
    description: "Alman mühendisliği ile üretilmiş son derece kompakt ve şık tasarımlı tam yoğuşmalı kombi. Dokunmatik cam panel arayüzü ile modern kontrol sağlar.",
    image: "http://localhost:5000/images/kombiler/kombi3.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Marka": "Vaillant",
      "Kontrol Paneli": "Dokunmatik LCD",
      "Üretim Yeri": "Almanya",
      "Boyutlar": "626 x 400 x 270 mm"
    }
  },
  {
    id: 9,
    name: "Banyo Havlupan Petek Krom (1200x500 mm)",
    category: "petek",
    price: 3100,
    description: "Banyolarınız için hem havlu kurutucu hem de yüksek ısıtmalı şık krom kaplama radyatör. Kolay temizlenen yüzey ve paslanmaz çelik gövde.",
    image: "http://localhost:5000/images/petekler/petek3.jpg",
    specs: {
      "Tip": "Havlupan",
      "Kaplama": "Parlak Krom",
      "Yükseklik": "1200 mm",
      "Genişlik": "500 mm",
      "Aks Aralığı": "450 mm"
    }
  },
  {
    id: 10,
    name: "E.C.A. Dekoratif Yatay Panel Radyatör (600x800 mm)",
    category: "petek",
    price: 2450,
    description: "Yüksek ısıl verim sunan, modern yatay panel tasarımı ve E.C.A. kalitesiyle uzun ömürlü kullanım sağlayan dekoratif panel radyatör petek.",
    image: "http://localhost:5000/images/petekler/petek4.jpg",
    specs: {
      "Tip": "Yatay Panel",
      "Yükseklik": "600 mm",
      "Genişlik": "800 mm",
      "Marka": "E.C.A.",
      "Garanti Süresi": "5 Yıl"
    }
  },
  {
    id: 11,
    name: "Bosch Climate 3000i 9000 BTU Inverter Klima",
    category: "klima",
    price: 19800,
    description: "Bireysel iklimlendirme ihtiyacınız için yüksek performans. Kendi kendini temizleme fonksiyonu ve 'Benim Modum' kişiselleştirilebilir işletim hafızası.",
    image: "http://localhost:5000/images/klimalar/klima4.jpg",
    specs: {
      "Kapasite": "9000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "Bosch",
      "Filtreleme": "HD Toz Filtresi",
      "Garanti Süresi": "3 Yıl"
    }
  },
  {
    id: 12,
    name: "E.C.A. Spylos A++ 12000 BTU Inverter Klima",
    category: "klima",
    price: 21200,
    description: "Hızlı ısıtma ve soğutma (Turbo) modu. Akıllı kanat hafızası ve düşük enerji tüketimiyle konforu bütçenizi yormadan sağlar.",
    image: "http://localhost:5000/images/klimalar/klima5.png",
    specs: {
      "Kapasite": "12000 BTU",
      "Enerji Sınıfı": "A++",
      "Marka": "E.C.A.",
      "Turbo Modu": "Var",
      "Uyku Modu": "Var"
    }
  },
  {
    id: 13,
    name: "Bosch Condens 2200i W 24 kW Tam Yoğuşmalı Kombi",
    category: "kombi",
    price: 24900,
    description: "Bosch kalitesiyle şık tasarım ve yüksek tasarruf. 1:5 geniş modülasyon aralığı ve sessiz çalışma konseptiyle evinize huzur getirir.",
    image: "http://localhost:5000/images/kombiler/kombi4.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Marka": "Bosch",
      "Modülasyon": "1:5 Modülasyon Oranı",
      "Ses Seviyesi": "43 dB",
      "Garanti Süresi": "3 Yıl"
    }
  },
  {
    id: 14,
    name: "Baymak Duo Tec Compact 24 kW Yoğuşmalı Kombi",
    category: "kombi",
    price: 22800,
    description: "Yeni nesil pirinç hidrolik blok yapısı sayesinde yüksek dayanıklılık. Minimalist tasarımıyla mutfak veya dolap içlerine kolayca sığar.",
    image: "http://localhost:5000/images/kombiler/kombi5.jpg",
    specs: {
      "Kapasite": "24 kW",
      "Marka": "Baymak",
      "Blok Yapısı": "Pirinç Hidrolik Blok",
      "Pompa Tipi": "Frekans Konvertörlü",
      "Boyut": "Compact (Küçük Ebat)"
    }
  },
  {
    id: 15,
    name: "Demirdöküm Panel Radyatör PKKP 600x1000 mm",
    category: "petek",
    price: 1980,
    description: "Dünya standartlarında yüksek ısıl verimlilik. Özel çinko fosfat kaplaması ve elektrostatik toz boyasıyla paslanmaya karşı maksimum koruma sağlar.",
    image: "http://localhost:5000/images/petekler/petek5.jpg",
    specs: {
      "Tip": "PKKP 22",
      "Yükseklik": "600 mm",
      "Genişlik": "1000 mm",
      "Marka": "Demirdöküm",
      "Maks. Çalışma Sıcaklığı": "110 °C"
    }
  }
];

// Admin login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const adminUser = process.env.ADMIN_USERNAME || 'admin';
  const adminPass = process.env.ADMIN_PASSWORD || 'admin123';
  const jwtSecret = process.env.JWT_SECRET || 'mock-jwt-token-123456789';

  if (username === adminUser && password === adminPass) {
    res.json({ success: true, token: jwtSecret, message: 'Giriş başarılı' });
  } else {
    res.status(401).json({ success: false, message: 'Hatalı kullanıcı adı veya şifre!' });
  }
});

// Get all products
app.get('/api/products', (req, res) => {
  const { category, admin } = req.query;
  let filtered = products;
  
  if (admin !== 'true') {
    filtered = filtered.filter(p => p.published !== false);
  }
  
  if (category && category !== 'hepsi') {
    filtered = filtered.filter(p => p.category === category);
  }
  res.json(filtered);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Ürün bulunamadı' });
  }
});

// Create product (Admin)
app.post('/api/products', (req, res) => {
  const { name, category, price, description, image, specs, published } = req.body;
  
  if (!name || !category || !price) {
    return res.status(400).json({ message: 'İsim, kategori ve fiyat alanları zorunludur.' });
  }

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    category,
    price: Number(price),
    description: description || '',
    image: image || 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=60',
    specs: specs || {},
    published: published !== undefined ? published : true
  };

  products.push(newProduct);
  res.status(201).json({ success: true, product: newProduct });
});

// Update product (Admin)
app.put('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === productId);

  if (index === -1) {
    return res.status(404).json({ message: 'Ürün bulunamadı.' });
  }

  const { name, category, price, description, image, specs, published } = req.body;

  products[index] = {
    ...products[index],
    name: name || products[index].name,
    category: category || products[index].category,
    price: price !== undefined ? Number(price) : products[index].price,
    description: description !== undefined ? description : products[index].description,
    image: image || products[index].image,
    specs: specs || products[index].specs,
    published: published !== undefined ? published : products[index].published
  };

  res.json({ success: true, product: products[index] });
});

// Delete product (Admin)
app.delete('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const initialLength = products.length;
  products = products.filter(p => p.id !== productId);

  if (products.length === initialLength) {
    return res.status(404).json({ message: 'Ürün bulunamadı.' });
  }

  res.json({ success: true, message: 'Ürün başarıyla silindi.' });
});

// Mock settings
let settings = {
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

// Get settings
app.get('/api/settings', (req, res) => {
  res.json(settings);
});

// Update settings (Admin)
app.put('/api/settings', (req, res) => {
  settings = { ...settings, ...req.body };
  res.json({ success: true, settings });
});

// Configure uploads directory in public folder
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Upload base64 image endpoint
app.post('/api/upload', (req, res) => {
  const { filename, base64 } = req.body;
  if (!filename || !base64) {
    return res.status(400).json({ message: 'Dosya adı ve base64 veri gereklidir.' });
  }

  const base64Data = base64.replace(/^data:image\/\w+;base64,/, "");
  const filePath = path.join(uploadsDir, filename);

  fs.writeFile(filePath, base64Data, 'base64', (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Dosya kaydedilirken hata oluştu.' });
    }
    const imageUrl = `http://localhost:5000/uploads/${filename}`;
    res.json({ success: true, url: imageUrl });
  });
});

// Get all uploaded images
app.get('/api/uploads', (req, res) => {
  fs.readdir(uploadsDir, (err, files) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Dosyalar okunurken hata oluştu.' });
    }
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'];
    const imageFiles = files.filter(file => imageExtensions.includes(path.extname(file).toLowerCase()));
    const imageUrls = imageFiles.map(file => `http://localhost:5000/uploads/${file}`);
    res.json(imageUrls);
  });
});

app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
});
