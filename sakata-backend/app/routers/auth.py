from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserLogin, UserResponse, Token, UserUpdate, AdminCreateUser
from app.auth import hash_password, verify_password, create_access_token, get_current_user, get_current_admin
from typing import List

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/login", response_model=Token)
async def login(credentials: UserLogin, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == credentials.email))
    user = result.scalar_one_or_none()
    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access only")
    
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account is inactive")

    token = create_access_token({"sub": str(user.id)})
    return Token(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_admin)):
    return UserResponse.model_validate(current_user)


# Admin Management Endpoints
@router.get("/admins", response_model=List[UserResponse])
async def list_admins(
    current_user: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).where(User.role == "admin"))
    admins = result.scalars().all()
    return [UserResponse.model_validate(admin) for admin in admins]


@router.post("/admins", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_admin(
    admin_data: AdminCreateUser,
    current_user: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).where(User.email == admin_data.email))
    existing = result.scalar_one_or_none()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    admin = User(
        first_name=admin_data.first_name,
        last_name=admin_data.last_name,
        email=admin_data.email,
        hashed_password=hash_password(admin_data.password),
        company=admin_data.company,
        phone=admin_data.phone,
        role="admin",
        is_active=True
    )
    db.add(admin)
    await db.commit()
    await db.refresh(admin)
    return UserResponse.model_validate(admin)


@router.get("/admins/{admin_id}", response_model=UserResponse)
async def get_admin(
    admin_id: int,
    current_user: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).where(User.id == admin_id, User.role == "admin"))
    admin = result.scalar_one_or_none()
    if not admin:
        raise HTTPException(status_code=404, detail="Admin not found")
    return UserResponse.model_validate(admin)


@router.put("/admins/{admin_id}", response_model=UserResponse)
async def update_admin(
    admin_id: int,
    updates: UserUpdate,
    current_user: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).where(User.id == admin_id, User.role == "admin"))
    admin = result.scalar_one_or_none()
    if not admin:
        raise HTTPException(status_code=404, detail="Admin not found")
    
    if updates.first_name is not None:
        admin.first_name = updates.first_name
    if updates.last_name is not None:
        admin.last_name = updates.last_name
    if updates.email is not None:
        existing = await db.execute(select(User).where(User.email == updates.email, User.id != admin_id))
        if existing.scalar_one_or_none():
            raise HTTPException(status_code=400, detail="Email already in use")
        admin.email = updates.email
    if updates.company is not None:
        admin.company = updates.company
    if updates.phone is not None:
        admin.phone = updates.phone
    if updates.password is not None:
        admin.hashed_password = hash_password(updates.password)
    if updates.is_active is not None:
        if admin.id == current_user.id and not updates.is_active:
            raise HTTPException(status_code=400, detail="Cannot deactivate your own account")
        admin.is_active = updates.is_active
    
    await db.commit()
    await db.refresh(admin)
    return UserResponse.model_validate(admin)


@router.delete("/admins/{admin_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_admin(
    admin_id: int,
    current_user: User = Depends(get_current_admin),
    db: AsyncSession = Depends(get_db)
):
    if admin_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot delete your own account")
    
    result = await db.execute(select(User).where(User.id == admin_id, User.role == "admin"))
    admin = result.scalar_one_or_none()
    if not admin:
        raise HTTPException(status_code=404, detail="Admin not found")
    
    await db.delete(admin)
    await db.commit()
    return None
