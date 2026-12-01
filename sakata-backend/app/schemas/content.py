from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime


# Hero Slides
class HeroSlideBase(BaseModel):
    title: str
    subtitle: str
    cta_text: str
    cta_link: str
    image_url: str
    order: int = 0
    is_active: bool = True


class HeroSlideCreate(HeroSlideBase):
    pass


class HeroSlideUpdate(BaseModel):
    title: Optional[str] = None
    subtitle: Optional[str] = None
    cta_text: Optional[str] = None
    cta_link: Optional[str] = None
    image_url: Optional[str] = None
    order: Optional[int] = None
    is_active: Optional[bool] = None


class HeroSlideResponse(HeroSlideBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


# About Section
class AboutSectionBase(BaseModel):
    heading: str
    subheading: str
    description: str
    cta_text: str
    cta_link: str
    is_active: bool = True


class AboutSectionUpdate(BaseModel):
    heading: Optional[str] = None
    subheading: Optional[str] = None
    description: Optional[str] = None
    cta_text: Optional[str] = None
    cta_link: Optional[str] = None
    is_active: Optional[bool] = None


class AboutSectionResponse(AboutSectionBase):
    id: int
    updated_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


# Features
class FeatureBase(BaseModel):
    title: str
    description: str
    icon: str
    order: int = 0
    is_active: bool = True


class FeatureCreate(FeatureBase):
    pass


class FeatureUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    icon: Optional[str] = None
    order: Optional[int] = None
    is_active: Optional[bool] = None


class FeatureResponse(FeatureBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


# Partners
class PartnerBase(BaseModel):
    name: str
    logo_url: str
    website: Optional[str] = None
    order: int = 0
    is_active: bool = True


class PartnerCreate(PartnerBase):
    pass


class PartnerUpdate(BaseModel):
    name: Optional[str] = None
    logo_url: Optional[str] = None
    website: Optional[str] = None
    order: Optional[int] = None
    is_active: Optional[bool] = None


class PartnerResponse(PartnerBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


# Page Content
class PageContentBase(BaseModel):
    page_name: str
    title: Optional[str] = None
    subtitle: Optional[str] = None
    hero_image: Optional[str] = None
    content: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    is_active: bool = True


class PageContentCreate(PageContentBase):
    pass


class PageContentUpdate(BaseModel):
    title: Optional[str] = None
    subtitle: Optional[str] = None
    hero_image: Optional[str] = None
    content: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    is_active: Optional[bool] = None


class PageContentResponse(PageContentBase):
    id: int
    updated_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


# Vegetable Seeds
class VegetableSeedBase(BaseModel):
    name: str
    category: str
    image_url: str
    description: Optional[str] = None
    order: int = 0
    is_active: bool = True


class VegetableSeedCreate(VegetableSeedBase):
    pass


class VegetableSeedUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    description: Optional[str] = None
    order: Optional[int] = None
    is_active: Optional[bool] = None


class VegetableSeedResponse(VegetableSeedBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


# Flower Seeds
class FlowerSeedBase(BaseModel):
    name: str
    category: str
    image_url: str
    description: Optional[str] = None
    order: int = 0
    is_active: bool = True


class FlowerSeedCreate(FlowerSeedBase):
    pass


class FlowerSeedUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    description: Optional[str] = None
    order: Optional[int] = None
    is_active: Optional[bool] = None


class FlowerSeedResponse(FlowerSeedBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


# Growing Guides
class GrowingGuideBase(BaseModel):
    title: str
    category: str
    image_url: str
    excerpt: Optional[str] = None
    content: str
    author: Optional[str] = None
    read_time: Optional[str] = None
    is_active: bool = True


class GrowingGuideCreate(GrowingGuideBase):
    pass


class GrowingGuideUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    author: Optional[str] = None
    read_time: Optional[str] = None
    is_active: Optional[bool] = None


class GrowingGuideResponse(GrowingGuideBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


# Distributors
class DistributorBase(BaseModel):
    name: str
    region: str
    type: str
    contact_person: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    is_active: bool = True


class DistributorCreate(DistributorBase):
    pass


class DistributorUpdate(BaseModel):
    name: Optional[str] = None
    region: Optional[str] = None
    type: Optional[str] = None
    contact_person: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    is_active: Optional[bool] = None


class DistributorResponse(DistributorBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)
