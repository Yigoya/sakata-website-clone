from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.content import VegetableSeed, FlowerSeed, GrowingGuide, Distributor
from app.schemas.content import (
    VegetableSeedCreate, VegetableSeedUpdate, VegetableSeedResponse,
    FlowerSeedCreate, FlowerSeedUpdate, FlowerSeedResponse,
    GrowingGuideCreate, GrowingGuideUpdate, GrowingGuideResponse,
    DistributorCreate, DistributorUpdate, DistributorResponse
)
from app.auth import get_current_admin

router = APIRouter(prefix="/api/admin", tags=["Admin Seeds & Guides"])


# ==================== VEGETABLE SEEDS ====================
@router.get("/vegetable-seeds", response_model=List[VegetableSeedResponse])
async def get_vegetable_seeds(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(VegetableSeed).order_by(VegetableSeed.order))
    return result.scalars().all()


@router.post("/vegetable-seeds", response_model=VegetableSeedResponse)
async def create_vegetable_seed(
    data: VegetableSeedCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    seed = VegetableSeed(**data.model_dump())
    db.add(seed)
    await db.commit()
    await db.refresh(seed)
    return seed


@router.put("/vegetable-seeds/{seed_id}", response_model=VegetableSeedResponse)
async def update_vegetable_seed(
    seed_id: int,
    data: VegetableSeedUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(VegetableSeed).where(VegetableSeed.id == seed_id))
    seed = result.scalar_one_or_none()
    if not seed:
        raise HTTPException(status_code=404, detail="Vegetable seed not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(seed, key, value)
    
    await db.commit()
    await db.refresh(seed)
    return seed


@router.delete("/vegetable-seeds/{seed_id}")
async def delete_vegetable_seed(
    seed_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(VegetableSeed).where(VegetableSeed.id == seed_id))
    seed = result.scalar_one_or_none()
    if not seed:
        raise HTTPException(status_code=404, detail="Vegetable seed not found")
    
    await db.delete(seed)
    await db.commit()
    return {"message": "Vegetable seed deleted successfully"}


# ==================== FLOWER SEEDS ====================
@router.get("/flower-seeds", response_model=List[FlowerSeedResponse])
async def get_flower_seeds(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(FlowerSeed).order_by(FlowerSeed.order))
    return result.scalars().all()


@router.post("/flower-seeds", response_model=FlowerSeedResponse)
async def create_flower_seed(
    data: FlowerSeedCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    seed = FlowerSeed(**data.model_dump())
    db.add(seed)
    await db.commit()
    await db.refresh(seed)
    return seed


@router.put("/flower-seeds/{seed_id}", response_model=FlowerSeedResponse)
async def update_flower_seed(
    seed_id: int,
    data: FlowerSeedUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(FlowerSeed).where(FlowerSeed.id == seed_id))
    seed = result.scalar_one_or_none()
    if not seed:
        raise HTTPException(status_code=404, detail="Flower seed not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(seed, key, value)
    
    await db.commit()
    await db.refresh(seed)
    return seed


@router.delete("/flower-seeds/{seed_id}")
async def delete_flower_seed(
    seed_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(FlowerSeed).where(FlowerSeed.id == seed_id))
    seed = result.scalar_one_or_none()
    if not seed:
        raise HTTPException(status_code=404, detail="Flower seed not found")
    
    await db.delete(seed)
    await db.commit()
    return {"message": "Flower seed deleted successfully"}


# ==================== GROWING GUIDES ====================
@router.get("/growing-guides", response_model=List[GrowingGuideResponse])
async def get_growing_guides(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(GrowingGuide).order_by(GrowingGuide.created_at.desc()))
    return result.scalars().all()


@router.get("/growing-guides/{guide_id}", response_model=GrowingGuideResponse)
async def get_growing_guide(guide_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(GrowingGuide).where(GrowingGuide.id == guide_id))
    guide = result.scalar_one_or_none()
    if not guide:
        raise HTTPException(status_code=404, detail="Growing guide not found")
    return guide


@router.post("/growing-guides", response_model=GrowingGuideResponse)
async def create_growing_guide(
    data: GrowingGuideCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    guide = GrowingGuide(**data.model_dump())
    db.add(guide)
    await db.commit()
    await db.refresh(guide)
    return guide


@router.put("/growing-guides/{guide_id}", response_model=GrowingGuideResponse)
async def update_growing_guide(
    guide_id: int,
    data: GrowingGuideUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(GrowingGuide).where(GrowingGuide.id == guide_id))
    guide = result.scalar_one_or_none()
    if not guide:
        raise HTTPException(status_code=404, detail="Growing guide not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(guide, key, value)
    
    await db.commit()
    await db.refresh(guide)
    return guide


@router.delete("/growing-guides/{guide_id}")
async def delete_growing_guide(
    guide_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(GrowingGuide).where(GrowingGuide.id == guide_id))
    guide = result.scalar_one_or_none()
    if not guide:
        raise HTTPException(status_code=404, detail="Growing guide not found")
    
    await db.delete(guide)
    await db.commit()
    return {"message": "Growing guide deleted successfully"}


# ==================== DISTRIBUTORS ====================
@router.get("/distributors", response_model=List[DistributorResponse])
async def get_distributors(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Distributor))
    return result.scalars().all()


@router.post("/distributors", response_model=DistributorResponse)
async def create_distributor(
    data: DistributorCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    distributor = Distributor(**data.model_dump())
    db.add(distributor)
    await db.commit()
    await db.refresh(distributor)
    return distributor


@router.put("/distributors/{distributor_id}", response_model=DistributorResponse)
async def update_distributor(
    distributor_id: int,
    data: DistributorUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(Distributor).where(Distributor.id == distributor_id))
    distributor = result.scalar_one_or_none()
    if not distributor:
        raise HTTPException(status_code=404, detail="Distributor not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(distributor, key, value)
    
    await db.commit()
    await db.refresh(distributor)
    return distributor


@router.delete("/distributors/{distributor_id}")
async def delete_distributor(
    distributor_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(Distributor).where(Distributor.id == distributor_id))
    distributor = result.scalar_one_or_none()
    if not distributor:
        raise HTTPException(status_code=404, detail="Distributor not found")
    
    await db.delete(distributor)
    await db.commit()
    return {"message": "Distributor deleted successfully"}
