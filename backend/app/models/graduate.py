from datetime import datetime
from sqlalchemy import String, Text, DateTime, ForeignKey, Integer, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(100), unique=True, nullable=False, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class Graduate(Base):
    """Graduate/alumni. Required: ad, soyad. Optional: ogrenci_no, tckn, and all others.
    For existing DBs: ALTER TABLE graduates MODIFY ogrenci_no VARCHAR(20) NULL, MODIFY tckn VARCHAR(11) NULL;
    """
    __tablename__ = "graduates"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ogrenci_no: Mapped[str | None] = mapped_column(String(20), unique=True, nullable=True, index=True)
    tckn: Mapped[str | None] = mapped_column(String(11), nullable=True, index=True)
    ad: Mapped[str] = mapped_column(String(100), nullable=False)
    soyad: Mapped[str] = mapped_column(String(100), nullable=False)
    cinsiyet: Mapped[str] = mapped_column(String(20), nullable=True)
    uyruk: Mapped[str] = mapped_column(String(100), nullable=True)
    dogum_tarihi: Mapped[str] = mapped_column(String(20), nullable=True)
    telefon: Mapped[str] = mapped_column(String(30), nullable=True)
    email: Mapped[str] = mapped_column(String(255), nullable=True)
    linkedin_adresi: Mapped[str] = mapped_column(String(255), nullable=True)
    orcid: Mapped[str] = mapped_column(String(50), nullable=True)
    adres: Mapped[str] = mapped_column(Text, nullable=True)
    foto: Mapped[str] = mapped_column(String(500), nullable=True)
    program_bilgileri: Mapped[list | None] = mapped_column(JSON, nullable=True)  # list of ProgramBilgisi dicts
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    calisma_durumu: Mapped[list["CalismaDurumu"]] = relationship("CalismaDurumu", back_populates="graduate", cascade="all, delete-orphan")
    tezler: Mapped[list["Thesis"]] = relationship("Thesis", back_populates="graduate", cascade="all, delete-orphan")
    yayinlar: Mapped[list["Publication"]] = relationship("Publication", back_populates="graduate", cascade="all, delete-orphan")


class CalismaDurumu(Base):
    __tablename__ = "calisma_durumu"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    graduate_id: Mapped[int] = mapped_column(Integer, ForeignKey("graduates.id", ondelete="CASCADE"), nullable=False)
    pozisyon: Mapped[str] = mapped_column(String(200), nullable=True)
    kurum: Mapped[str] = mapped_column(String(200), nullable=True)
    calisma_tipi: Mapped[str] = mapped_column(String(50), nullable=True)
    baslangic: Mapped[str] = mapped_column(String(20), nullable=True)
    bitis: Mapped[str] = mapped_column(String(20), nullable=True)
    # İş Geçmişi formu alanları
    sektor: Mapped[str] = mapped_column(String(100), nullable=True)
    sehir: Mapped[str] = mapped_column(String(100), nullable=True)
    ulke: Mapped[str] = mapped_column(String(100), nullable=True)
    aciklama: Mapped[str] = mapped_column(Text, nullable=True)

    graduate: Mapped["Graduate"] = relationship("Graduate", back_populates="calisma_durumu")


class Thesis(Base):
    __tablename__ = "theses"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    graduate_id: Mapped[int] = mapped_column(Integer, ForeignKey("graduates.id", ondelete="CASCADE"), nullable=False)
    universite: Mapped[str] = mapped_column(String(200), nullable=True)
    enstitu: Mapped[str] = mapped_column(String(200), nullable=True)
    anabilim_dali: Mapped[str] = mapped_column(String(200), nullable=True)
    program: Mapped[str] = mapped_column(String(200), nullable=True)
    tez_no: Mapped[str] = mapped_column(String(50), nullable=True)
    yazar: Mapped[str] = mapped_column(String(200), nullable=True)
    yil: Mapped[str] = mapped_column(String(10), nullable=True)
    tez_turkce_adi: Mapped[str] = mapped_column(String(500), nullable=True)
    tez_ingilizce_adi: Mapped[str] = mapped_column(String(500), nullable=True)
    dili: Mapped[str] = mapped_column(String(50), nullable=True)
    tez_turu: Mapped[str] = mapped_column(String(100), nullable=True)
    danisman: Mapped[str] = mapped_column(String(200), nullable=True)
    es_danisman: Mapped[str] = mapped_column(String(200), nullable=True)
    # Tez Ekle formu alanları
    ozet: Mapped[str] = mapped_column(Text, nullable=True)
    anahtar_kelimeler: Mapped[str] = mapped_column(String(500), nullable=True)

    graduate: Mapped["Graduate"] = relationship("Graduate", back_populates="tezler")


class Publication(Base):
    __tablename__ = "publications"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    graduate_id: Mapped[int] = mapped_column(Integer, ForeignKey("graduates.id", ondelete="CASCADE"), nullable=False)
    tip: Mapped[str] = mapped_column(String(100), nullable=True)
    baslik: Mapped[str] = mapped_column(String(500), nullable=True)
    authors: Mapped[str] = mapped_column(String(500), nullable=True)
    source: Mapped[str] = mapped_column(String(500), nullable=True)
    year: Mapped[str] = mapped_column(String(10), nullable=True)
    citation: Mapped[str] = mapped_column(String(20), nullable=True)
    # Extended fields (optional, for detailed publication forms)
    yayin_turu: Mapped[str] = mapped_column(String(100), nullable=True)
    makale_basligi: Mapped[str] = mapped_column(String(500), nullable=True)
    yazarlar: Mapped[str] = mapped_column(String(500), nullable=True)
    dergi_adi: Mapped[str] = mapped_column(String(300), nullable=True)
    yayin_yili: Mapped[str] = mapped_column(String(10), nullable=True)
    cilt: Mapped[str] = mapped_column(String(20), nullable=True)
    sayi: Mapped[str] = mapped_column(String(20), nullable=True)
    sayfalar: Mapped[str] = mapped_column(String(50), nullable=True)
    doi: Mapped[str] = mapped_column(String(200), nullable=True)
    issn: Mapped[str] = mapped_column(String(50), nullable=True)
    konferans_adi: Mapped[str] = mapped_column(String(300), nullable=True)
    konferans_yeri: Mapped[str] = mapped_column(String(200), nullable=True)
    konferans_tarihi: Mapped[str] = mapped_column(String(20), nullable=True)
    ozet: Mapped[str] = mapped_column(Text, nullable=True)
    anahtar_kelimeler: Mapped[str] = mapped_column(String(500), nullable=True)

    graduate: Mapped["Graduate"] = relationship("Graduate", back_populates="yayinlar")
