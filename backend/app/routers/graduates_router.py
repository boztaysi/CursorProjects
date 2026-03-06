from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.security import get_current_user
from app.database import get_db
from app.models import Graduate, User
from app.schemas.graduate import (
    GraduateCreate,
    GraduateUpdate,
    graduate_to_list_item,
    graduate_to_response,
)

router = APIRouter()


def _program_to_db(program_bilgileri: list[dict] | None) -> list[dict] | None:
    if not program_bilgileri:
        return None
    return [
        {
            "birim": p.get("birim"),
            "bolum": p.get("bolum"),
            "program": p.get("program"),
            "seviyesi": p.get("seviyesi"),
            "kayitTarihi": p.get("kayitTarihi"),
            "mezuniyetTarihi": p.get("mezuniyetTarihi"),
            "tezDanisman": p.get("tezDanisman"),
        }
        for p in program_bilgileri
    ]


@router.get("/search")
def search_graduates(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
    ogrenciNo: Optional[str] = Query(None),
    program: Optional[str] = Query(None),
    anabilimDali: Optional[str] = Query(None),
    ad: Optional[str] = Query(None),
    soyad: Optional[str] = Query(None),
    tcKimlikNo: Optional[str] = Query(None),
):
    q = select(Graduate)
    if ogrenciNo:
        q = q.where(Graduate.ogrenci_no.ilike(f"%{ogrenciNo}%"))
    if tcKimlikNo:
        q = q.where(Graduate.tckn == tcKimlikNo)
    if ad:
        q = q.where(Graduate.ad.ilike(f"%{ad}%"))
    if soyad:
        q = q.where(Graduate.soyad.ilike(f"%{soyad}%"))
    result = db.execute(q)
    graduates = list(result.scalars().all())
    if program or anabilimDali:
        def matches(g: Graduate) -> bool:
            progs = g.program_bilgileri or []
            for p in progs:
                if isinstance(p, dict):
                    if program and (p.get("program") or "").lower().find((program or "").lower()) >= 0:
                        return True
                    if anabilimDali and (p.get("anabilimDali") or p.get("bolum") or "").lower().find((anabilimDali or "").lower()) >= 0:
                        return True
            return not (program or anabilimDali)
        graduates = [g for g in graduates if matches(g)]
    return [graduate_to_list_item(g) for g in graduates]


@router.get("/{graduate_id}")
def get_graduate(
    graduate_id: int,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(
        select(Graduate)
        .where(Graduate.id == graduate_id)
        .options(
            selectinload(Graduate.calisma_durumu),
            selectinload(Graduate.tezler),
            selectinload(Graduate.yayinlar),
        )
    )
    graduate = result.scalar_one_or_none()
    if not graduate:
        raise HTTPException(status_code=404, detail="Mezun bulunamadı")
    return graduate_to_response(
        graduate,
        graduate.calisma_durumu,
        graduate.tezler,
        graduate.yayinlar,
    )


@router.post("")
def create_graduate(
    body: GraduateCreate,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    if body.ogrenciNo:
        existing = db.execute(select(Graduate).where(Graduate.ogrenci_no == body.ogrenciNo))
        if existing.scalar_one_or_none():
            raise HTTPException(status_code=400, detail="Bu öğrenci numarası zaten kayıtlı")
    graduate = Graduate(
        ad=body.ad,
        soyad=body.soyad,
        ogrenci_no=body.ogrenciNo,
        tckn=body.tckn,
        cinsiyet=body.cinsiyet,
        uyruk=body.uyruk,
        dogum_tarihi=body.dogumTarihi,
        telefon=body.telefon,
        email=body.email,
        linkedin_adresi=body.linkedinAdresi,
        orcid=body.orcid,
        adres=body.adres,
        foto=body.foto,
        program_bilgileri=body.programBilgileri,
    )
    db.add(graduate)
    db.commit()
    db.refresh(graduate)
    return graduate_to_response(graduate, [], [], [])


@router.put("/{graduate_id}")
def update_graduate(
    graduate_id: int,
    body: GraduateUpdate,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(Graduate).where(Graduate.id == graduate_id))
    graduate = result.scalar_one_or_none()
    if not graduate:
        raise HTTPException(status_code=404, detail="Mezun bulunamadı")
    if body.ogrenciNo is not None:
        graduate.ogrenci_no = body.ogrenciNo
    if body.tckn is not None:
        graduate.tckn = body.tckn
    if body.ad is not None:
        graduate.ad = body.ad
    if body.soyad is not None:
        graduate.soyad = body.soyad
    if body.cinsiyet is not None:
        graduate.cinsiyet = body.cinsiyet
    if body.uyruk is not None:
        graduate.uyruk = body.uyruk
    if body.dogumTarihi is not None:
        graduate.dogum_tarihi = body.dogumTarihi
    if body.telefon is not None:
        graduate.telefon = body.telefon
    if body.email is not None:
        graduate.email = body.email
    if body.linkedinAdresi is not None:
        graduate.linkedin_adresi = body.linkedinAdresi
    if body.orcid is not None:
        graduate.orcid = body.orcid
    if body.adres is not None:
        graduate.adres = body.adres
    if body.foto is not None:
        graduate.foto = body.foto
    if body.programBilgileri is not None:
        graduate.program_bilgileri = body.programBilgileri
    db.commit()
    db.refresh(graduate)
    result2 = db.execute(
        select(Graduate)
        .where(Graduate.id == graduate_id)
        .options(
            selectinload(Graduate.calisma_durumu),
            selectinload(Graduate.tezler),
            selectinload(Graduate.yayinlar),
        )
    )
    graduate = result2.scalar_one()
    return graduate_to_response(
        graduate,
        graduate.calisma_durumu,
        graduate.tezler,
        graduate.yayinlar,
    )


@router.delete("/{graduate_id}")
def delete_graduate(
    graduate_id: int,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(Graduate).where(Graduate.id == graduate_id))
    graduate = result.scalar_one_or_none()
    if not graduate:
        raise HTTPException(status_code=404, detail="Mezun bulunamadı")
    db.delete(graduate)
    db.commit()
    return {"message": "Silindi"}
