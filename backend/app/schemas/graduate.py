from typing import Optional, Any
from pydantic import BaseModel, ConfigDict


# Program bilgisi (nested in graduate, stored as JSON)
class ProgramBilgisi(BaseModel):
    birim: Optional[str] = None
    bolum: Optional[str] = None
    program: Optional[str] = None
    seviyesi: Optional[str] = None
    kayitTarihi: Optional[str] = None
    mezuniyetTarihi: Optional[str] = None
    tezDanisman: Optional[str] = None


# Work history / Calisma durumu
class CalismaDurumuBase(BaseModel):
    pozisyon: Optional[str] = None
    kurum: Optional[str] = None
    calismaTipi: Optional[str] = None
    baslangic: Optional[str] = None
    bitis: Optional[str] = None


class CalismaDurumuCreate(CalismaDurumuBase):
    graduate_id: int


class CalismaDurumuUpdate(BaseModel):
    pozisyon: Optional[str] = None
    kurum: Optional[str] = None
    calismaTipi: Optional[str] = None
    baslangic: Optional[str] = None
    bitis: Optional[str] = None


class CalismaDurumuResponse(CalismaDurumuBase):
    id: int
    graduate_id: int
    model_config = ConfigDict(from_attributes=True)


# Thesis
class ThesisBase(BaseModel):
    universite: Optional[str] = None
    enstitu: Optional[str] = None
    anabilimDali: Optional[str] = None
    program: Optional[str] = None
    tezNo: Optional[str] = None
    yazar: Optional[str] = None
    yil: Optional[str] = None
    tezTurkceAdi: Optional[str] = None
    tezIngilizceAdi: Optional[str] = None
    dili: Optional[str] = None
    tezTuru: Optional[str] = None
    danisman: Optional[str] = None
    esDanisman: Optional[str] = None


class ThesisCreate(ThesisBase):
    graduate_id: int


class ThesisUpdate(BaseModel):
    universite: Optional[str] = None
    enstitu: Optional[str] = None
    anabilimDali: Optional[str] = None
    program: Optional[str] = None
    tezNo: Optional[str] = None
    yazar: Optional[str] = None
    yil: Optional[str] = None
    tezTurkceAdi: Optional[str] = None
    tezIngilizceAdi: Optional[str] = None
    dili: Optional[str] = None
    tezTuru: Optional[str] = None
    danisman: Optional[str] = None
    esDanisman: Optional[str] = None


class ThesisResponse(ThesisBase):
    id: int
    graduate_id: int
    model_config = ConfigDict(from_attributes=True)


# Publication (frontend uses both simple and extended fields)
class PublicationBase(BaseModel):
    tip: Optional[str] = None
    baslik: Optional[str] = None
    authors: Optional[str] = None
    source: Optional[str] = None
    year: Optional[str] = None
    citation: Optional[str] = None
    yayinTuru: Optional[str] = None
    makaleBasligi: Optional[str] = None
    yazarlar: Optional[str] = None
    dergiAdi: Optional[str] = None
    yayinYili: Optional[str] = None
    cilt: Optional[str] = None
    sayi: Optional[str] = None
    sayfalar: Optional[str] = None
    doi: Optional[str] = None
    issn: Optional[str] = None
    konferansAdi: Optional[str] = None
    konferansYeri: Optional[str] = None
    konferansTarihi: Optional[str] = None
    ozet: Optional[str] = None
    anahtar_kelimeler: Optional[str] = None

    model_config = ConfigDict(extra="allow")


class PublicationCreate(PublicationBase):
    graduate_id: int


class PublicationUpdate(BaseModel):
    tip: Optional[str] = None
    baslik: Optional[str] = None
    authors: Optional[str] = None
    source: Optional[str] = None
    year: Optional[str] = None
    citation: Optional[str] = None
    yayinTuru: Optional[str] = None
    makaleBasligi: Optional[str] = None
    yazarlar: Optional[str] = None
    dergiAdi: Optional[str] = None
    yayinYili: Optional[str] = None
    cilt: Optional[str] = None
    sayi: Optional[str] = None
    sayfalar: Optional[str] = None
    doi: Optional[str] = None
    issn: Optional[str] = None
    konferansAdi: Optional[str] = None
    konferansYeri: Optional[str] = None
    konferansTarihi: Optional[str] = None
    ozet: Optional[str] = None
    anahtar_kelimeler: Optional[str] = None

    model_config = ConfigDict(extra="allow")


class PublicationResponse(PublicationBase):
    id: int
    graduate_id: int
    model_config = ConfigDict(from_attributes=True)


# Graduate — required: ad, soyad; optional: all others
class GraduateBase(BaseModel):
    ad: Optional[str] = None
    soyad: Optional[str] = None
    email: Optional[str] = None
    telefon: Optional[str] = None
    linkedinAdresi: Optional[str] = None
    orcid: Optional[str] = None
    dogumTarihi: Optional[str] = None
    uyruk: Optional[str] = None
    cinsiyet: Optional[str] = None
    adres: Optional[str] = None
    foto: Optional[str] = None
    ogrenciNo: Optional[str] = None
    tckn: Optional[str] = None
    programBilgileri: Optional[list[dict[str, Any]]] = None

    model_config = ConfigDict(extra="allow")


class GraduateCreate(BaseModel):
    """Create graduate. Only ad and soyad are required."""
    ad: str
    soyad: str
    ogrenciNo: Optional[str] = None
    tckn: Optional[str] = None
    email: Optional[str] = None
    telefon: Optional[str] = None
    linkedinAdresi: Optional[str] = None
    orcid: Optional[str] = None
    dogumTarihi: Optional[str] = None
    uyruk: Optional[str] = None
    cinsiyet: Optional[str] = None
    adres: Optional[str] = None
    foto: Optional[str] = None
    programBilgileri: Optional[list[dict[str, Any]]] = None

    model_config = ConfigDict(extra="allow")


class GraduateUpdate(BaseModel):
    ogrenciNo: Optional[str] = None
    tckn: Optional[str] = None
    ad: Optional[str] = None
    soyad: Optional[str] = None
    cinsiyet: Optional[str] = None
    uyruk: Optional[str] = None
    dogumTarihi: Optional[str] = None
    telefon: Optional[str] = None
    email: Optional[str] = None
    linkedinAdresi: Optional[str] = None
    orcid: Optional[str] = None
    adres: Optional[str] = None
    foto: Optional[str] = None
    programBilgileri: Optional[list[dict[str, Any]]] = None

    model_config = ConfigDict(extra="allow")


def _program_to_camel(rows: list | None) -> list[dict] | None:
    if not rows:
        return None
    return [
        {
            "birim": r.get("birim"),
            "bolum": r.get("bolum"),
            "program": r.get("program"),
            "seviyesi": r.get("seviyesi"),
            "kayitTarihi": r.get("kayitTarihi"),
            "mezuniyetTarihi": r.get("mezuniyetTarihi"),
            "tezDanisman": r.get("tezDanisman"),
        }
        for r in rows
    ]


def graduate_to_response(g, calisma: list, tezler: list, yayinlar: list) -> dict:
    """Build frontend-shaped Graduate response (camelCase, nested lists)."""
    return {
        "id": str(g.id),
        "ogrenciNo": g.ogrenci_no or "",
        "tckn": g.tckn or "",
        "ad": g.ad or "",
        "soyad": g.soyad or "",
        "cinsiyet": g.cinsiyet or "",
        "uyruk": g.uyruk or "",
        "dogumTarihi": g.dogum_tarihi or "",
        "telefon": g.telefon or "",
        "email": g.email or "",
        "linkedinAdresi": g.linkedin_adresi or "",
        "orcid": g.orcid or "",
        "adres": g.adres or "",
        "foto": g.foto,
        "programBilgileri": _program_to_camel(g.program_bilgileri) or [],
        "calismaDurumu": [
            {
                "pozisyon": c.pozisyon,
                "kurum": c.kurum,
                "calismaTipi": c.calisma_tipi,
                "baslangic": c.baslangic,
                "bitis": c.bitis,
                "sektor": getattr(c, "sektor", None),
                "sehir": getattr(c, "sehir", None),
                "ulke": getattr(c, "ulke", None),
                "aciklama": getattr(c, "aciklama", None),
            }
            for c in calisma
        ],
        "tezler": [
            {
                "universite": t.universite,
                "enstitu": t.enstitu,
                "anabilimDali": t.anabilim_dali,
                "program": t.program,
                "tezNo": t.tez_no,
                "yazar": t.yazar,
                "yil": t.yil,
                "tezTurkceAdi": t.tez_turkce_adi,
                "tezIngilizceAdi": t.tez_ingilizce_adi,
                "dili": t.dili,
                "tezTuru": t.tez_turu,
                "danisman": t.danisman,
                "esDanisman": t.es_danisman,
                "ozet": getattr(t, "ozet", None),
                "anahtar_kelimeler": getattr(t, "anahtar_kelimeler", None),
            }
            for t in tezler
        ],
        "yayinlar": [
            {
                "tip": p.tip or p.yayin_turu,
                "baslik": p.baslik or p.makale_basligi,
                "authors": p.authors or p.yazarlar,
                "source": p.source or p.dergi_adi or p.konferans_adi,
                "year": p.year or p.yayin_yili,
                "citation": p.citation,
            }
            for p in yayinlar
        ],
    }


def graduate_to_list_item(g) -> dict:
    """Minimal graduate for list/search (id, ogrenciNo, ad, soyad, etc.)."""
    return {
        "id": str(g.id),
        "ogrenciNo": g.ogrenci_no or "",
        "tckn": g.tckn or "",
        "ad": g.ad or "",
        "soyad": g.soyad or "",
        "cinsiyet": g.cinsiyet or "",
        "uyruk": g.uyruk or "",
        "dogumTarihi": g.dogum_tarihi or "",
        "telefon": g.telefon or "",
        "email": g.email or "",
        "linkedinAdresi": g.linkedin_adresi or "",
        "orcid": g.orcid or "",
        "adres": g.adres or "",
        "foto": g.foto,
        "programBilgileri": _program_to_camel(g.program_bilgileri) or [],
        "calismaDurumu": [],
        "tezler": [],
        "yayinlar": [],
    }
