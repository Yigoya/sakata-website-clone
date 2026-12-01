from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.news import NewsArticle
from app.schemas.news import NewsResponse, NewsCreate, NewsUpdate
from app.auth import get_current_admin

router = APIRouter(prefix="/api/news", tags=["News"])


# Public endpoints
@router.get("/", response_model=List[NewsResponse])
async def get_news(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(NewsArticle).order_by(NewsArticle.id.desc()))
    articles = result.scalars().all()
    return [NewsResponse.model_validate(a) for a in articles]


@router.get("/{slug}", response_model=NewsResponse)
async def get_news_article(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(NewsArticle).where(NewsArticle.slug == slug))
    article = result.scalar_one_or_none()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    return NewsResponse.model_validate(article)


# Admin endpoints
@router.post("/", response_model=NewsResponse)
async def create_news_article(
    data: NewsCreate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    # Check if slug already exists
    result = await db.execute(select(NewsArticle).where(NewsArticle.slug == data.slug))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Article with this slug already exists")
    
    article = NewsArticle(**data.model_dump())
    db.add(article)
    await db.commit()
    await db.refresh(article)
    return NewsResponse.model_validate(article)


@router.put("/{article_id}", response_model=NewsResponse)
async def update_news_article(
    article_id: int,
    data: NewsUpdate,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(NewsArticle).where(NewsArticle.id == article_id))
    article = result.scalar_one_or_none()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    
    # Check slug uniqueness if being updated
    if data.slug and data.slug != article.slug:
        slug_check = await db.execute(select(NewsArticle).where(NewsArticle.slug == data.slug))
        if slug_check.scalar_one_or_none():
            raise HTTPException(status_code=400, detail="Article with this slug already exists")
    
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(article, key, value)
    
    await db.commit()
    await db.refresh(article)
    return NewsResponse.model_validate(article)


@router.delete("/{article_id}")
async def delete_news_article(
    article_id: int,
    db: AsyncSession = Depends(get_db),
    admin = Depends(get_current_admin)
):
    result = await db.execute(select(NewsArticle).where(NewsArticle.id == article_id))
    article = result.scalar_one_or_none()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    
    await db.delete(article)
    await db.commit()
    return {"message": "Article deleted successfully"}
