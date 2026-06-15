# ❄️ Ottoma İklimlendirme ve Mühendislik Yönetim Paneli & Müşteri Portalı ❄️

Ottoma, modern web teknolojileriyle geliştirilmiş, şık tasarımlı, mobil uyumlu ve yapay zeka destekli bir iklimlendirme (kombi, klima, petek/radyatör) tanıtım ve yönetim platformudur.

Bu proje; ziyaretçilere ürünleri sergileyen, yapay zeka asistanı ile teknik soruları cevaplayan bir **Müşteri Portalı** ile yöneticilerin tüm siteyi, kampanyaları ve ürünleri dinamik olarak güncelleyebildikleri **Admin Paneli** olmak üzere iki ana bölümden oluşmaktadır.

---

## ✨ Öne Çıkan Özellikler

### 📱 1. Premium & Mobil Uyumlu Arayüz (Responsive)
- Tüm akıllı telefon, tablet ve masaüstü cihazlara tam uyumlu, şık ve modern cam morfolojisi (glassmorphism) efektleriyle zenginleştirilmiş kullanıcı deneyimi.
- Detaylı ürün inceleme pencereleri ve akıcı sayfa içi geçiş animasyonları.

### 🤖 2. Yapay Zeka Destekli Akıllı Asistan
- Müşterilerin doğru klima kapasitesi (BTU) hesabı yapabilmelerine veya kombi arızaları hakkında anında bilgi alabilmelerine yardımcı olan entegre **AI Asistanı**.
- Hızlı soru şablonları ve dinamik anahtar kelime eşleştirme yeteneği.

### 💬 3. WhatsApp Entegrasyonu & Akıllı Teklif Sistemi
- Ziyaretçiler tek bir tıkla ilgilendikleri ürünün adı, görseli ve fiyat bilgisi otomatik olarak oluşturulmuş hazır bir WhatsApp mesajıyla teklif isteyebilirler.
- Tüm sayfalarda yüzen (floating) WhatsApp müşteri hattı butonu.

### ✍️ 4. Kesintisiz Kayan Müşteri Yorumları (Marquee Carousel)
- Gerçekçi kullanıcı deneyimlerini içeren ve fareyle üzerine gelindiğinde duraksayan modern kayan yorumlar bölümü.

### 🔐 5. Tam Donanımlı Yönetici (Admin) Paneli
- Giriş korumalı admin paneli arayüzü (`/admin`).
- **Ürün Yönetimi (CRUD):** Yeni ürün ekleme, özellikleri düzenleme, silme.
- **Hızlı Durum Yönetimi (Yayında / Taslak):** Ürünleri tek tıklamayla yayına alma veya yayından kaldırma. Taslak ürünler sadece admin panelinde listelenir, ana sayfada gösterilmez.
- **Genel Site Ayarları:** WhatsApp iletişim numarasını, en üstte kayan duyuru metinlerini ve ana sayfadaki kampanya kartı başlık/açıklama/linklerini tek bir noktadan düzenleme kolaylığı.
- **Görsel Deposu (Resim Galerisi):** Sunucuya görsel yükleme, kalıcı depolama ve kopyalanabilir linkler üreterek ürün formunda hızlıca kullanabilme.

---

## 🛠️ Kullanılan Teknolojiler

| Katman | Teknoloji / Kütüphane | Açıklama |
| :--- | :--- | :--- |
| **Frontend** | React (Vite) | Hızlı ve bileşen tabanlı modern arayüz geliştirme |
| **Frontend Stil** | Vanilla CSS | Hızlı yükleme ve tam piksel kontrolü |
| **İkonlar** | Lucide React | Modern ve minimalist vektörel ikon seti |
| **Backend** | Node.js + Express | RESTful API hizmeti sağlayan mock sunucu |
| **Dosya Sistemi** | Native Node fs | Görselleri base64 formatında sunucu diskine kaydetme |

---

## 🚀 Kurulum ve Çalıştırma

Projenin çalıştırılabilmesi için bilgisayarınızda **Node.js** kurulmuş olmalıdır.

### 1. Adım: Sunucuyu (Backend) Başlatma
1. Yeni bir terminal açın ve `backend` dizinine geçin:
   ```bash
   cd backend
   ```
2. Bağımlılıkları yükleyin (İlk kez çalıştırıyorsanız):
   ```bash
   npm install
   ```
3. Sunucuyu başlatın:
   ```bash
   npm start
   ```
   *Backend sunucusu varsayılan olarak **`http://localhost:5000`** adresinde çalışacaktır.*

### 2. Adım: Arayüzü (Frontend) Başlatma
1. İkinci bir terminal açın ve `frontend` dizinine geçin:
   ```bash
   cd frontend
   ```
2. Bağımlılıkları yükleyin (İlk kez çalıştırıyorsanız):
   ```bash
   npm install
   ```
3. Geliştirici sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   *Terminal penceresinde belirtilen adresi (örn: **`http://localhost:5173`**) tarayıcınızda açabilirsiniz.*

---

## 🔐 Yönetici Giriş Bilgileri

Yönetici paneline erişmek için tarayıcınızda direkt olarak `/admin` rotasına gidin (Örn: `http://localhost:5173/admin`).

* **Kullanıcı Adı:** `admin`
* **Şifre:** `admin123`

---

## 📂 Dosya Yapısı

```text
Ottoma/
├── backend/
│   ├── public/              # Statik dosyalar ve yüklenen görsellerin tutulduğu klasör
│   │   ├── uploads/         # Resim deposuna yüklenen kullanıcı görselleri [Kalıcı]
│   │   └── images/          # Varsayılan ürün görselleri
│   ├── server.js            # Express API sunucusu, veri modeli ve upload mekanizması
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Ortak arayüz bileşenleri (Navbar, Footer vb.)
│   │   ├── pages/
│   │   │   ├── HomeScreen.jsx          # Ana sayfa portali, filtrelemeler ve kampanyalar
│   │   │   ├── ProductDetailScreen.jsx # Ürün detay ve WhatsApp yönlendirme sayfası
│   │   │   ├── AIAssistantScreen.jsx   # Yapay zeka asistanı ekranı
│   │   │   └── AdminPanel.jsx          # Ürün/Ayar yönetimi ve Görsel deposu arayüzü
│   │   ├── services/
│   │   │   └── api.js                  # Sunucu isteklerini yöneten servis katmanı
│   │   ├── App.jsx                     # Rota yönetimi ve uygulama iskeleti
│   │   ├── index.css                   # Global CSS değişkenleri, temalandırma ve animasyonlar
│   │   └── main.jsx
│   └── package.json
│
└── README.md                # Proje genel dökümantasyonu
```

---

## 📧 İletişim & Destek

Bu yazılım geliştirme sürecindeki tüm soru, görüş ve özelleştirme talepleriniz için teknik destek birimiyle iletişime geçebilirsiniz.
