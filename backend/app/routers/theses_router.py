from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database import get_db
from app.models import Thesis, User

router = APIRouter()


def thesis_to_response(t: Thesis) -> dict:
    return {
        "id": t.id,
        "graduate_id": t.graduate_id,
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
        "ozet": t.ozet,
        "anahtar_kelimeler": t.anahtar_kelimeler,
    }


@router.get("")
def get_theses_by_graduate(
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
    graduate_id: int = Query(..., alias="graduate_id"),
):
    result = db.execute(select(Thesis).where(Thesis.graduate_id == graduate_id))
    theses = result.scalars().all()
    return [thesis_to_response(t) for t in theses]


@router.post("")
def create_thesis(
    body: dict,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    graduate_id = body.get("graduate_id") or body.get("graduateId")
    if not graduate_id:
        raise HTTPException(status_code=400, detail="graduate_id gerekli")
    danisman = body.get("danisman") or (f"{body.get('danismanUnvan', '')} {body.get('danismanAdi', '')}".strip())
    thesis = Thesis(
        graduate_id=int(graduate_id),
        universite=body.get("universite"),
        enstitu=body.get("enstitu") or body.get("enstitü"),
        anabilim_dali=body.get("anabilimDali"),
        program=body.get("program"),
        tez_no=body.get("tezNo"),
        yazar=body.get("yazar"),
        yil=body.get("yil") or body.get("tezYili"),
        tez_turkce_adi=body.get("tezTurkceAdi") or body.get("turkceTezAdi"),
        tez_ingilizce_adi=body.get("tezIngilizceAdi") or body.get("ingilizceTezAdi"),
        dili=body.get("dili") or body.get("tezDili"),
        tez_turu=body.get("tezTuru"),
        danisman=danisman,
        es_danisman=body.get("esDanisman"),
        ozet=body.get("ozet"),
        anahtar_kelimeler=body.get("anahtar_kelimeler"),
    )
    db.add(thesis)
    db.commit()
    db.refresh(thesis)
    return thesis_to_response(thesis)


@router.put("/{thesis_id}")
def update_thesis(
    thesis_id: int,
    body: dict,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(Thesis).where(Thesis.id == thesis_id))
    thesis = result.scalar_one_or_none()
    if not thesis:
        raise HTTPException(status_code=404, detail="Tez bulunamadı")
    for key, db_attr in [
        ("universite", "universite"),
        ("enstitu", "enstitu"),
        ("anabilimDali", "anabilim_dali"),
        ("program", "program"),
        ("tezNo", "tez_no"),
        ("yazar", "yazar"),
        ("yil", "yil"),
        ("tezTurkceAdi", "tez_turkce_adi"),
        ("turkceTezAdi", "tez_turkce_adi"),
        ("tezIngilizceAdi", "tez_ingilizce_adi"),
        ("ingilizceTezAdi", "tez_ingilizce_adi"),
        ("dili", "dili"),
        ("tezDili", "dili"),
        ("tezTuru", "tez_turu"),
        ("danisman", "danisman"),
        ("esDanisman", "es_danisman"),
        ("ozet", "ozet"),
        ("anahtar_kelimeler", "anahtar_kelimeler"),
    ]:
        if key in body and body[key] is not None:
            setattr(thesis, db_attr, body[key])
    db.commit()
    db.refresh(thesis)
    return thesis_to_response(thesis)


@router.delete("/{thesis_id}")
def delete_thesis(
    thesis_id: int,
    db: Annotated[Session, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = db.execute(select(Thesis).where(Thesis.id == thesis_id))
    thesis = result.scalar_one_or_none()
    if not thesis:
        raise HTTPException(status_code=404, detail="Tez bulunamadı")
    db.delete(thesis)
    db.commit()
    return {"message": "Silindi"}
