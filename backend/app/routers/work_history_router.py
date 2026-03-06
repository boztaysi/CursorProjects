from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database import get_db
from app.models import CalismaDurumu, User

router = APIRouter()


def work_to_response(c: CalismaDurumu) -> dict:
    return {
        "id": c.id,
        "graduate_id": c.graduate_id,
        "pozisyon": c.pozisyon,
        "kurum": c.kurum,
        "calismaTipi": c.calisma_tipi,
        "baslangic": c.baslangic,
        "bitis": c.bitis,
        "sektor": c.sektor,
        "sehir": c.sehir,
        "ulke": c.ulke,
        "aciklama": c.aciklama,
    }


@router.get("")
def get_work_history_by_graduate(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
    graduate_id: int = Query(..., alias="graduate_id"),
):
    result = db.execute(select(CalismaDurumu).where(CalismaDurumu.graduate_id == graduate_id))
    items = result.scalars().all()
    return [work_to_response(c) for c in items]


@router.post("")
def create_work_history(
    body: dict,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    graduate_id = body.get("graduate_id") or body.get("graduateId")
    if not graduate_id:
        raise HTTPException(status_code=400, detail="graduate_id gerekli")
    c = CalismaDurumu(
        graduate_id=int(graduate_id),
        pozisyon=body.get("pozisyon"),
        kurum=body.get("kurum"),
        calisma_tipi=body.get("calismaTipi"),
        baslangic=body.get("baslangic") or body.get("baslangicTarihi"),
        bitis=body.get("bitis") or body.get("bitisTarihi"),
        sektor=body.get("sektor"),
        sehir=body.get("sehir"),
        ulke=body.get("ulke"),
        aciklama=body.get("aciklama"),
    )
    db.add(c)
    db.commit()
    db.refresh(c)
    return work_to_response(c)


@router.put("/{work_id}")
def update_work_history(
    work_id: int,
    body: dict,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(CalismaDurumu).where(CalismaDurumu.id == work_id))
    c = result.scalar_one_or_none()
    if not c:
        raise HTTPException(status_code=404, detail="İş geçmişi bulunamadı")
    if "pozisyon" in body:
        c.pozisyon = body["pozisyon"]
    if "kurum" in body:
        c.kurum = body["kurum"]
    if "calismaTipi" in body:
        c.calisma_tipi = body["calismaTipi"]
    if "baslangic" in body or "baslangicTarihi" in body:
        c.baslangic = body.get("baslangic") or body.get("baslangicTarihi")
    if "bitis" in body or "bitisTarihi" in body:
        c.bitis = body.get("bitis") or body.get("bitisTarihi")
    if "sektor" in body:
        c.sektor = body["sektor"]
    if "sehir" in body:
        c.sehir = body["sehir"]
    if "ulke" in body:
        c.ulke = body["ulke"]
    if "aciklama" in body:
        c.aciklama = body["aciklama"]
    db.commit()
    db.refresh(c)
    return work_to_response(c)


@router.delete("/{work_id}")
def delete_work_history(
    work_id: int,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(CalismaDurumu).where(CalismaDurumu.id == work_id))
    c = result.scalar_one_or_none()
    if not c:
        raise HTTPException(status_code=404, detail="İş geçmişi bulunamadı")
    db.delete(c)
    db.commit()
    return {"message": "Silindi"}
