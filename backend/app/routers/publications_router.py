from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database import get_db
from app.models import Publication, User

router = APIRouter()


def publication_to_response(p: Publication) -> dict:
    return {
        "id": p.id,
        "graduate_id": p.graduate_id,
        "tip": p.tip or p.yayin_turu,
        "baslik": p.baslik or p.makale_basligi,
        "authors": p.authors or p.yazarlar,
        "source": p.source or p.dergi_adi or p.konferans_adi,
        "year": p.year or p.yayin_yili,
        "citation": p.citation,
        "yayinTuru": p.yayin_turu,
        "makaleBasligi": p.makale_basligi,
        "yazarlar": p.yazarlar,
        "dergiAdi": p.dergi_adi,
        "yayinYili": p.yayin_yili,
        "cilt": p.cilt,
        "sayi": p.sayi,
        "sayfalar": p.sayfalar,
        "doi": p.doi,
        "issn": p.issn,
        "konferansAdi": p.konferans_adi,
        "konferansYeri": p.konferans_yeri,
        "konferansTarihi": p.konferans_tarihi,
        "ozet": p.ozet,
        "anahtar_kelimeler": p.anahtar_kelimeler,
    }


@router.get("")
def get_publications_by_graduate(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
    graduate_id: int = Query(..., alias="graduate_id"),
):
    result = db.execute(select(Publication).where(Publication.graduate_id == graduate_id))
    pubs = result.scalars().all()
    return [publication_to_response(p) for p in pubs]


@router.post("")
def create_publication(
    body: dict,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    graduate_id = body.get("graduate_id") or body.get("graduateId")
    if not graduate_id:
        raise HTTPException(status_code=400, detail="graduate_id gerekli")
    pub = Publication(
        graduate_id=int(graduate_id),
        tip=body.get("tip") or body.get("yayinTuru"),
        baslik=body.get("baslik") or body.get("makaleBasligi"),
        authors=body.get("authors") or body.get("yazarlar"),
        source=body.get("source") or body.get("dergiAdi") or body.get("konferansAdi"),
        year=body.get("year") or body.get("yayinYili"),
        citation=body.get("citation"),
        yayin_turu=body.get("yayinTuru"),
        makale_basligi=body.get("makaleBasligi"),
        yazarlar=body.get("yazarlar"),
        dergi_adi=body.get("dergiAdi"),
        yayin_yili=body.get("yayinYili"),
        cilt=body.get("cilt"),
        sayi=body.get("sayi"),
        sayfalar=body.get("sayfalar"),
        doi=body.get("doi"),
        issn=body.get("issn"),
        konferans_adi=body.get("konferansAdi"),
        konferans_yeri=body.get("konferansYeri"),
        konferans_tarihi=body.get("konferansTarihi"),
        ozet=body.get("ozet"),
        anahtar_kelimeler=body.get("anahtar_kelimeler"),
    )
    db.add(pub)
    db.commit()
    db.refresh(pub)
    return publication_to_response(pub)


@router.put("/{publication_id}")
def update_publication(
    publication_id: int,
    body: dict,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(Publication).where(Publication.id == publication_id))
    pub = result.scalar_one_or_none()
    if not pub:
        raise HTTPException(status_code=404, detail="Yayın bulunamadı")
    mapping = [
        ("tip", "tip"), ("baslik", "baslik"), ("authors", "authors"), ("source", "source"),
        ("year", "year"), ("citation", "citation"), ("yayinTuru", "yayin_turu"),
        ("makaleBasligi", "makale_basligi"), ("yazarlar", "yazarlar"), ("dergiAdi", "dergi_adi"),
        ("yayinYili", "yayin_yili"), ("cilt", "cilt"), ("sayi", "sayi"), ("sayfalar", "sayfalar"),
        ("doi", "doi"), ("issn", "issn"), ("konferansAdi", "konferans_adi"),
        ("konferansYeri", "konferans_yeri"), ("konferansTarihi", "konferans_tarihi"),
        ("ozet", "ozet"), ("anahtar_kelimeler", "anahtar_kelimeler"),
    ]
    for key, db_attr in mapping:
        if key in body and body[key] is not None:
            setattr(pub, db_attr, body[key])
    db.commit()
    db.refresh(pub)
    return publication_to_response(pub)


@router.delete("/{publication_id}")
def delete_publication(
    publication_id: int,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(Publication).where(Publication.id == publication_id))
    pub = result.scalar_one_or_none()
    if not pub:
        raise HTTPException(status_code=404, detail="Yayın bulunamadı")
    db.delete(pub)
    db.commit()
    return {"message": "Silindi"}
