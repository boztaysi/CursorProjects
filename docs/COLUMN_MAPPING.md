# Frontend Forms ↔ Database Columns Mapping

Use this to align your MySQL tables in `mezun_yonetim` with the frontend forms and the backend API.

---

## 1. Mezun (Graduate) – Table: `graduates`

| Frontend form field (camelCase) | DB column (snake_case) | Form / page |
|---------------------------------|------------------------|-------------|
| ogrenciNo                        | ogrenci_no             | Mezun Ekle, Arama |
| tckn                             | tckn                   | Mezun Ekle, Arama (tcKimlikNo) |
| ad                               | ad                     | Mezun Ekle, Arama |
| soyad                             | soyad                  | Mezun Ekle, Arama |
| cinsiyet                          | cinsiyet               | Mezun Ekle |
| dogumTarihi                       | dogum_tarihi           | Mezun Ekle |
| uyruk                             | uyruk                  | Mezun Ekle |
| telefon                           | telefon                | Mezun Ekle |
| email                             | email                  | Mezun Ekle |
| linkedinAdresi                    | linkedin_adresi        | Mezun Ekle |
| orcid                             | orcid                  | Mezun Ekle |
| adres                             | adres                  | Mezun Ekle |
| foto                              | foto                   | (API/display) |
| programBilgileri                  | program_bilgileri (JSON) | (nested, see below) |
| —                                 | created_at, updated_at | Backend only |

**Program bilgileri** (stored as JSON array in `graduates.program_bilgileri`):

| Frontend key (in each object) | Stored as (in JSON) |
|------------------------------|----------------------|
| birim                        | birim |
| bolum                        | bolum |
| program                      | program |
| seviyesi                     | seviyesi |
| kayitTarihi                  | kayitTarihi |
| mezuniyetTarihi              | mezuniyetTarihi |
| tezDanisman                  | tezDanisman |

---

## 2. Mezun Arama (Search) – query params, no table

| Frontend SearchCriteria | API query param | Used in DB |
|-------------------------|-----------------|------------|
| ogrenciNo               | ogrenciNo       | graduates.ogrenci_no |
| program                 | program         | graduates.program_bilgileri (JSON) |
| anabilimDali            | anabilimDali    | graduates.program_bilgileri (JSON, bolum) |
| ad                      | ad              | graduates.ad |
| soyad                   | soyad           | graduates.soyad |
| tcKimlikNo              | tcKimlikNo      | graduates.tckn |

---

## 3. Tez (Thesis) – Table: `theses`

| Frontend form field (camelCase) | DB column (snake_case) | Form |
|---------------------------------|------------------------|------|
| graduate_id / graduateId        | graduate_id (FK)       | Tez Ekle (mezun seçimi) |
| universite                      | universite              | Tez Ekle |
| enstitü / enstitu               | enstitu                 | Tez Ekle |
| anabilimDali                    | anabilim_dali           | Tez Ekle |
| program                         | program                 | (optional) |
| tezNo                           | tez_no                  | (optional) |
| yazar                           | yazar                   | (optional) |
| tezYili / yil                   | yil                     | Tez Ekle |
| turkceTezAdi                    | tez_turkce_adi          | Tez Ekle |
| ingilizceTezAdi                | tez_ingilizce_adi       | Tez Ekle |
| tezDili / dili                 | dili                    | Tez Ekle |
| tezTuru                        | tez_turu                | Tez Ekle |
| danismanUnvan + danismanAdi    | danisman (single)       | Tez Ekle |
| esDanisman                     | es_danisman             | (optional) |
| ozet                           | ozet                    | Tez Ekle |
| anahtar_kelimeler              | anahtar_kelimeler       | Tez Ekle |

---

## 4. Yayın (Publication) – Table: `publications`

| Frontend form field (camelCase) | DB column (snake_case) | Form |
|---------------------------------|------------------------|------|
| graduate_id / graduateId        | graduate_id (FK)       | Yayın Ekle (mezun seçimi) |
| yayinTuru                       | yayin_turu / tip        | Yayın Ekle |
| makaleBasligi                   | makale_basligi / baslik | Yayın Ekle |
| yazarlar                        | yazarlar / authors       | Yayın Ekle |
| dergiAdi                        | dergi_adi               | Yayın Ekle (Dergi Makalesi) |
| yayinYili / year                | yayin_yili / year        | Yayın Ekle |
| cilt                            | cilt                    | Yayın Ekle |
| sayi                            | sayi                    | Yayın Ekle |
| sayfalar                        | sayfalar                | Yayın Ekle |
| doi                             | doi                     | Yayın Ekle |
| issn                            | issn                    | Yayın Ekle |
| konferansAdi                    | konferans_adi           | Yayın Ekle (Konferans) |
| konferansYeri                   | konferans_yeri          | Yayın Ekle |
| konferansTarihi                 | konferans_tarihi        | Yayın Ekle |
| ozet                            | ozet                    | Yayın Ekle |
| anahtar_kelimeler               | anahtar_kelimeler       | Yayın Ekle |

---

## 5. İş Geçmişi (Work history) – Table: `calisma_durumu`

| Frontend form field (camelCase) | DB column (snake_case) | Form |
|---------------------------------|------------------------|------|
| graduate_id / graduateId        | graduate_id (FK)       | İş Geçmişi Ekle (öğrenci no ile) |
| pozisyon                        | pozisyon                | İş Geçmişi Ekle |
| kurum                           | kurum                   | İş Geçmişi Ekle |
| calismaTipi                     | calisma_tipi            | İş Geçmişi Ekle |
| baslangicTarihi / baslangic     | baslangic               | İş Geçmişi Ekle |
| bitisTarihi / bitis             | bitis                   | İş Geçmişi Ekle (boş = "halen çalışıyor") |
| halaCalisiyor                   | —                       | Frontend only (bitis boş bırakılır) |
| sektor                          | sektor                  | İş Geçmişi Ekle |
| sehir                           | sehir                   | İş Geçmişi Ekle |
| ulke                            | ulke                    | İş Geçmişi Ekle |
| aciklama                        | aciklama                | İş Geçmişi Ekle |

---

## 6. Auth – Table: `users`

| Purpose     | DB column        | Frontend / API   |
|------------|------------------|------------------|
| Login name | username         | username (login) |
| Password   | hashed_password  | password (login) |
| —          | id, created_at   | Backend only     |

---

## Expected MySQL table names (backend)

- `users`
- `graduates`
- `theses`
- `publications`
- `calisma_durumu`

If your MySQL tables have **different names or column names**, you can either:

1. **Rename your tables/columns** to match the table/column names above, or  
2. **Share your current schema** (e.g. `SHOW CREATE TABLE` for each table), and the backend models can be adapted to use your existing names (e.g. with `__tablename__` and column names in the ORM).

---

## Quick reference: Frontend → API payload (camelCase)

The frontend sends **camelCase** to the API. The backend maps to **snake_case** for the database as in the tables above. No change is needed on the frontend for these mappings.
