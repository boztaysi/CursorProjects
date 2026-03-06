from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.security import authenticate_user, create_access_token, get_current_user
from app.database import get_db
from app.models import User
from app.schemas.auth import LoginRequest, TokenResponse

router = APIRouter()


@router.post("/login", response_model=TokenResponse)
def login(
    body: LoginRequest,
    db: Annotated[Session, Depends(get_db)],
):
    user = authenticate_user(db, body.username, body.password)
    if not user:
        raise HTTPException(status_code=401, detail="Yanlış kullanıcı adı veya şifre")
    token = create_access_token(data={"sub": user.username})
    return TokenResponse(
        token=token,
        user={"id": user.id, "username": user.username},
    )


@router.post("/logout")
def logout():
    return {"message": "Çıkış yapıldı"}


@router.get("/me")
def get_me(current_user: Annotated[User, Depends(get_current_user)]):
    return {"id": current_user.id, "username": current_user.username}
