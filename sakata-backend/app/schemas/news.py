from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class NewsResponse(BaseModel):
    id: int
    title: str
    slug: str
    excerpt: Optional[str] = None
    content: str
    image_url: Optional[str] = None
    date: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
