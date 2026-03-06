# Mezun Bilgi Sistemi - Frontend

Üniversite mezun yönetim sistemi için React + Vite + TailwindCSS ile geliştirilmiş modern web uygulaması.

## 🚀 Özellikler

### Sayfalar
1. **Login** - Kullanıcı girişi
2. **Mezun Listesi** - Mezun arama ve listeleme
3. **Mezun Detay** - Detaylı mezun bilgileri (Genel Bilgiler, Tezler, Yayınlar, İş Hayatı)
4. **Tez Yönetimi** - Tez ekleme ve düzenleme
5. **Yayın Yönetimi** - Yayın ekleme ve düzenleme
6. **İş Geçmişi Yönetimi** - İş geçmişi ekleme ve düzenleme
7. **Mezun Ekle** - Yeni mezun kaydı oluşturma

### Teknik Özellikler
- ⚛️ React 18 + TypeScript
- ⚡ Vite
- 🎨 TailwindCSS v4
- 🧭 React Router v7
- 📦 ShadCN UI components
- 🔒 Protected routes
- 🎯 Mock data için hazır yapı
- 🔌 FastAPI entegrasyonu için hazır API servisleri

## 📋 Gereksinimler

- Node.js 18+
- pnpm (önerilen) veya npm

## 🛠️ Kurulum

1. **Bağımlılıkları yükleyin:**
   ```bash
   pnpm install
   # veya
   npm install
   ```

2. **Environment değişkenlerini ayarlayın:**
   ```bash
   cp .env.example .env
   ```
   
   `.env` dosyasını düzenleyin:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   pnpm dev
   # veya
   npm run dev
   ```

4. **Uygulamayı açın:**
   Tarayıcınızda [http://localhost:5173](http://localhost:5173) adresine gidin.

## 🏗️ Proje Yapısı

```
src/
├── app/
│   ├── components/          # React bileşenleri
│   │   ├── ui/             # ShadCN UI bileşenleri
│   │   ├── Layout.tsx      # Ana layout
│   │   ├── ProtectedRoute.tsx
│   │   └── ...
│   ├── pages/              # Sayfa bileşenleri
│   │   ├── LoginPage.tsx
│   │   ├── MezunListesiPage.tsx
│   │   ├── MezunDetayPage.tsx
│   │   ├── TezlerPage.tsx
│   │   ├── YayinlarPage.tsx
│   │   ├── IsHayatiPage.tsx
│   │   └── MezunEklePage.tsx
│   ├── services/           # API servisleri
│   │   └── api.ts
│   ├── data/               # Mock data
│   │   └── mockData.ts
│   ├── types/              # TypeScript type tanımları
│   │   └── graduate.ts
│   └── App.tsx             # Ana uygulama ve routing
├── styles/                 # Global stiller
└── ...
```

## 🔐 Authentication

Uygulama basit bir localStorage tabanlı authentication kullanır. Production'da aşağıdaki değişiklikleri yapın:

1. `LoginPage.tsx` içinde gerçek API çağrısı yapın
2. JWT token'ları güvenli şekilde saklayın
3. `ProtectedRoute.tsx` içinde token doğrulaması ekleyin

## 🔌 Backend Entegrasyonu

### FastAPI Backend ile Kullanım

1. Backend API'yi çalıştırın (varsayılan: `http://localhost:8000`)

2. `.env` dosyasında API URL'ini ayarlayın:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

3. `src/app/services/api.ts` dosyasındaki API fonksiyonlarını kullanın:

   ```typescript
   import api from "./services/api";

   // Login
   const { token, user } = await api.auth.login(username, password);

   // Mezun arama
   const graduates = await api.graduate.search({ ad: "Ahmet" });

   // Tez ekleme
   await api.thesis.create({ graduateId: 1, baslik: "..." });
   ```

4. Mock data yerine gerçek API çağrıları yapın:
   - `MezunListesiPage.tsx` içinde `handleSearch` fonksiyonunu güncelleyin
   - `MezunDetayPage.tsx` içinde `useEffect` ile API'den veri çekin
   - Diğer sayfalarda benzer değişiklikler yapın

## 🎨 Tasarım Sistemi

- **Ana Renk:** #0075C8 (Mavi)
- **Menü Rengi:** #1e3a5f (Lacivert)
- **Font:** Segoe UI
- **UI Framework:** ShadCN UI
- **Stil:** TailwindCSS v4

## 📝 Mock Data

Mock data `/src/app/data/mockData.ts` dosyasında bulunur. Backend hazır olana kadar bu data kullanılır.

## 🚢 Production Build

```bash
pnpm build
# veya
npm run build
```

Build dosyaları `dist/` klasörüne oluşturulur.

## 🔧 Konfigürasyon

### Vite Config
`vite.config.ts` dosyasında proxy, port ve diğer ayarları yapabilirsiniz.

### Environment Variables
- `VITE_API_URL` - Backend API URL
- `VITE_ENV` - Environment (development/production)

## 📚 Kullanılan Teknolojiler

- React 18
- TypeScript
- Vite
- React Router v7
- TailwindCSS v4
- ShadCN UI
- Lucide Icons
- Date-fns
- React Hook Form

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 İletişim

Sorularınız için: [email@example.com](mailto:email@example.com)

---

**Not:** Bu proje Figma Make ile oluşturulmuştur ve backend entegrasyonu için hazırdır.
