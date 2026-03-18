from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.database import get_db
from app.models.news import NewsArticle
from app.schemas.news import NewsResponse

router = APIRouter(prefix="/api/news", tags=["News"])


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
