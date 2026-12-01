from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.content import (
    HeroSlide, AboutSection, Feature, Partner, PageContent,
    VegetableSeed, FlowerSeed, GrowingGuide, Distributor
)
from app.schemas.content import (
    HeroSlideResponse, AboutSectionResponse, FeatureResponse, PartnerResponse,
    PageContentResponse, VegetableSeedResponse, FlowerSeedResponse,
    GrowingGuideResponse, DistributorResponse
)

router = APIRouter(prefix="/api/content", tags=["Public Content"])


# ==================== HERO SLIDES ====================
@router.get("/hero-slides", response_model=List[HeroSlideResponse])
async def get_active_hero_slides(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(HeroSlide)
        .where(HeroSlide.is_active == True)
        .order_by(HeroSlide.order)
    )
    return result.scalars().all()


# ==================== ABOUT SECTION ====================
@router.get("/about", response_model=AboutSectionResponse)
async def get_active_about_section(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(AboutSection)
        .where(AboutSection.is_active == True)
        .limit(1)
    )
    about = result.scalar_one_or_none()
    if not about:
        raise HTTPException(status_code=404, detail="About section not found")
    return about


# ==================== FEATURES ====================
@router.get("/features", response_model=List[FeatureResponse])
async def get_active_features(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Feature)
        .where(Feature.is_active == True)
        .order_by(Feature.order)
    )
    return result.scalars().all()


# ==================== PARTNERS ====================
@router.get("/partners", response_model=List[PartnerResponse])
async def get_active_partners(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Partner)
        .where(Partner.is_active == True)
        .order_by(Partner.order)
    )
    return result.scalars().all()


# ==================== PAGE CONTENT ====================
@router.get("/pages/{page_name}", response_model=PageContentResponse)
async def get_page_by_name(page_name: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(PageContent)
        .where(PageContent.page_name == page_name)
        .where(PageContent.is_active == True)
    )
    page = result.scalar_one_or_none()
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    return page


# ==================== VEGETABLE SEEDS ====================
@router.get("/vegetable-seeds", response_model=List[VegetableSeedResponse])
async def get_active_vegetable_seeds(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(VegetableSeed)
        .where(VegetableSeed.is_active == True)
        .order_by(VegetableSeed.order)
    )
    return result.scalars().all()


@router.get("/vegetable-seeds/category/{category}", response_model=List[VegetableSeedResponse])
async def get_vegetable_seeds_by_category(category: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(VegetableSeed)
        .where(VegetableSeed.category == category)
        .where(VegetableSeed.is_active == True)
        .order_by(VegetableSeed.order)
    )
    return result.scalars().all()


# ==================== FLOWER SEEDS ====================
@router.get("/flower-seeds", response_model=List[FlowerSeedResponse])
async def get_active_flower_seeds(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(FlowerSeed)
        .where(FlowerSeed.is_active == True)
        .order_by(FlowerSeed.order)
    )
    return result.scalars().all()


@router.get("/flower-seeds/category/{category}", response_model=List[FlowerSeedResponse])
async def get_flower_seeds_by_category(category: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(FlowerSeed)
        .where(FlowerSeed.category == category)
        .where(FlowerSeed.is_active == True)
        .order_by(FlowerSeed.order)
    )
    return result.scalars().all()


# ==================== GROWING GUIDES ====================
@router.get("/growing-guides", response_model=List[GrowingGuideResponse])
async def get_active_growing_guides(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(GrowingGuide)
        .where(GrowingGuide.is_active == True)
        .order_by(GrowingGuide.created_at.desc())
    )
    return result.scalars().all()


@router.get("/growing-guides/category/{category}", response_model=List[GrowingGuideResponse])
async def get_growing_guides_by_category(category: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(GrowingGuide)
        .where(GrowingGuide.category == category)
        .where(GrowingGuide.is_active == True)
        .order_by(GrowingGuide.created_at.desc())
    )
    return result.scalars().all()


@router.get("/growing-guides/{guide_id}", response_model=GrowingGuideResponse)
async def get_growing_guide_by_id(guide_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(GrowingGuide)
        .where(GrowingGuide.id == guide_id)
        .where(GrowingGuide.is_active == True)
    )
    guide = result.scalar_one_or_none()
    if not guide:
        raise HTTPException(status_code=404, detail="Growing guide not found")
    return guide


# ==================== DISTRIBUTORS ====================
@router.get("/distributors", response_model=List[DistributorResponse])
async def get_active_distributors(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Distributor)
        .where(Distributor.is_active == True)
    )
    return result.scalars().all()


@router.get("/distributors/type/{dist_type}", response_model=List[DistributorResponse])
async def get_distributors_by_type(dist_type: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Distributor)
        .where(Distributor.type.in_([dist_type, "Both"]))
        .where(Distributor.is_active == True)
    )
    return result.scalars().all()
