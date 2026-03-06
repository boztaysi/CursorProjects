# Mezun Yönetim Sistemi - Backend

FastAPI backend. Frontend'in beklediği API'yi sağlar (`http://localhost:8000/api`).

## Kurulum

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

## Çalıştırma

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API: http://localhost:8000
- Swagger: http://localhost:8000/docs
- Varsayılan giriş: **admin** / **admin**

## Veritabanı (MySQL / Docker)

Varsayılan: `mysql+pymysql://root:password@localhost:3307/mezun_yonetim?charset=utf8mb4` (Docker port 3307)

`.env` ile özelleştirin:

```env
DATABASE_URL=mysql+pymysql://root:password@localhost:3307/mezun_yonetim?charset=utf8mb4
SECRET_KEY=guclu-bir-jwt-anahtari
```

**Önemli:** Veritabanında zaten tablolar varsa, `init_db()` sadece **olmayan** tabloları oluşturur; mevcut tablolara dokunmaz. Tablo isimleri veya sütunlar farklıysa, modelleri mevcut şemaya uyarlamamız gerekir (isterseniz mevcut tablo yapınızı paylaşın).

## Ortam

İsteğe bağlı `.env`:

- `DATABASE_URL`: MySQL bağlantı URL’i (yukarıdaki formatta)
- `SECRET_KEY`: JWT için

## Frontend

Frontend'i aynı projada çalıştırmak için:

```bash
cd ..   # mezun-yonetim-design
pnpm install
pnpm dev
```

Frontend: http://localhost:5173 → API: `VITE_API_URL` (varsayılan http://localhost:8000/api)
