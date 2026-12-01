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
    HeroSlideCreate, HeroSlideUpdate, HeroSlideResponse,
    AboutSectionUpdate, AboutSectionResponse,
    FeatureCreate, FeatureUpdate, FeatureResponse,
    PartnerCreate, PartnerUpdate, PartnerResponse,
    PageContentCreate, PageContentUpdate, PageContentResponse,
    VegetableSeedCreate, VegetableSeedUpdate, VegetableSeedResponse,
    FlowerSeedCreate, FlowerSeedUpdate, FlowerSeedResponse,
    GrowingGuideCreate, GrowingGuideUpdate, GrowingGuideResponse,
    DistributorCreate, DistributorUpdate, DistributorResponse
)
from app.auth import get_current_admin

router = APIRouter(prefix="/api/admin/content", tags=["Admin Content"])


# ==================== HERO SLIDES ====================
@router.get("/hero-slides", response_model=List[HeroSlideResponse])
async def get_hero_slides(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(HeroSlide).order_by(HeroSlide.order))
    return result.scalars().all()


@router.post("/hero-slides", response_model=HeroSlideResponse)
async def create_hero_slide(
    data: HeroSlideCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    slide = HeroSlide(**data.model_dump())
    db.add(slide)
    await db.commit()
    await db.refresh(slide)
    return slide


@router.put("/hero-slides/{slide_id}", response_model=HeroSlideResponse)
async def update_hero_slide(
    slide_id: int,
    data: HeroSlideUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(HeroSlide).where(HeroSlide.id == slide_id))
    slide = result.scalar_one_or_none()
    if not slide:
        raise HTTPException(status_code=404, detail="Hero slide not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(slide, key, value)
    
    await db.commit()
    await db.refresh(slide)
    return slide


@router.delete("/hero-slides/{slide_id}")
async def delete_hero_slide(
    slide_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(HeroSlide).where(HeroSlide.id == slide_id))
    slide = result.scalar_one_or_none()
    if not slide:
        raise HTTPException(status_code=404, detail="Hero slide not found")
    
    await db.delete(slide)
    await db.commit()
    return {"message": "Hero slide deleted successfully"}


# ==================== ABOUT SECTION ====================
@router.get("/about", response_model=AboutSectionResponse)
async def get_about_section(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(AboutSection).where(AboutSection.is_active == True).limit(1))
    about = result.scalar_one_or_none()
    if not about:
        raise HTTPException(status_code=404, detail="About section not found")
    return about


@router.put("/about/{about_id}", response_model=AboutSectionResponse)
async def update_about_section(
    about_id: int,
    data: AboutSectionUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(AboutSection).where(AboutSection.id == about_id))
    about = result.scalar_one_or_none()
    if not about:
        raise HTTPException(status_code=404, detail="About section not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(about, key, value)
    
    await db.commit()
    await db.refresh(about)
    return about


# ==================== FEATURES ====================
@router.get("/features", response_model=List[FeatureResponse])
async def get_features(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Feature).order_by(Feature.order))
    return result.scalars().all()


@router.post("/features", response_model=FeatureResponse)
async def create_feature(
    data: FeatureCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    feature = Feature(**data.model_dump())
    db.add(feature)
    await db.commit()
    await db.refresh(feature)
    return feature


@router.put("/features/{feature_id}", response_model=FeatureResponse)
async def update_feature(
    feature_id: int,
    data: FeatureUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(Feature).where(Feature.id == feature_id))
    feature = result.scalar_one_or_none()
    if not feature:
        raise HTTPException(status_code=404, detail="Feature not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(feature, key, value)
    
    await db.commit()
    await db.refresh(feature)
    return feature


@router.delete("/features/{feature_id}")
async def delete_feature(
    feature_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(Feature).where(Feature.id == feature_id))
    feature = result.scalar_one_or_none()
    if not feature:
        raise HTTPException(status_code=404, detail="Feature not found")
    
    await db.delete(feature)
    await db.commit()
    return {"message": "Feature deleted successfully"}


# ==================== PARTNERS ====================
@router.get("/partners", response_model=List[PartnerResponse])
async def get_partners(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Partner).order_by(Partner.order))
    return result.scalars().all()


@router.post("/partners", response_model=PartnerResponse)
async def create_partner(
    data: PartnerCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    partner = Partner(**data.model_dump())
    db.add(partner)
    await db.commit()
    await db.refresh(partner)
    return partner


@router.put("/partners/{partner_id}", response_model=PartnerResponse)
async def update_partner(
    partner_id: int,
    data: PartnerUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(Partner).where(Partner.id == partner_id))
    partner = result.scalar_one_or_none()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(partner, key, value)
    
    await db.commit()
    await db.refresh(partner)
    return partner


@router.delete("/partners/{partner_id}")
async def delete_partner(
    partner_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(Partner).where(Partner.id == partner_id))
    partner = result.scalar_one_or_none()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    await db.delete(partner)
    await db.commit()
    return {"message": "Partner deleted successfully"}


# ==================== PAGE CONTENT ====================
@router.get("/pages", response_model=List[PageContentResponse])
async def get_all_pages(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(PageContent))
    return result.scalars().all()


@router.get("/pages/{page_name}", response_model=PageContentResponse)
async def get_page_content(page_name: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(PageContent).where(PageContent.page_name == page_name))
    page = result.scalar_one_or_none()
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    return page


@router.post("/pages", response_model=PageContentResponse)
async def create_page_content(
    data: PageContentCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    # Check if page already exists
    result = await db.execute(select(PageContent).where(PageContent.page_name == data.page_name))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Page already exists")
    
    page = PageContent(**data.model_dump())
    db.add(page)
    await db.commit()
    await db.refresh(page)
    return page


@router.put("/pages/{page_id}", response_model=PageContentResponse)
async def update_page_content(
    page_id: int,
    data: PageContentUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(PageContent).where(PageContent.id == page_id))
    page = result.scalar_one_or_none()
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(page, key, value)
    
    await db.commit()
    await db.refresh(page)
    return page


@router.delete("/pages/{page_id}")
async def delete_page_content(
    page_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(PageContent).where(PageContent.id == page_id))
    page = result.scalar_one_or_none()
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    
    await db.delete(page)
    await db.commit()
    return {"message": "Page deleted successfully"}
