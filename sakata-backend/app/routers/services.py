from fastapi import APIRouter
from typing import List
from pydantic import BaseModel

router = APIRouter(prefix="/api/services", tags=["Services"])


class VegetableCategory(BaseModel):
    id: int
    name: str
    slug: str
    image: str
    description: str


class FlowerCategory(BaseModel):
    id: int
    name: str
    slug: str
    image: str
    description: str


class GrowingArticle(BaseModel):
    id: int
    title: str
    slug: str
    excerpt: str
    content: str
    image: str
    category: str


VEGETABLE_CATEGORIES = [
    VegetableCategory(id=1, name="Beans", slug="beans", image="/images/vegetables/beans.jpg", description="High-quality bean varieties for commercial growing."),
    VegetableCategory(id=2, name="Beetroot", slug="beetroot", image="/images/vegetables/beetroot.jpg", description="Premium beetroot seeds for consistent yields."),
    VegetableCategory(id=3, name="Broccoli", slug="broccoli", image="/images/vegetables/broccoli.jpg", description="Disease-resistant broccoli varieties."),
    VegetableCategory(id=4, name="Cabbage", slug="cabbage", image="/images/vegetables/cabbage.jpg", description="Cabbage varieties including Powerslam for commercial production."),
    VegetableCategory(id=5, name="Carrot", slug="carrot", image="/images/vegetables/carrot.jpg", description="Carrot seeds bred for South African conditions."),
    VegetableCategory(id=6, name="Cauliflower", slug="cauliflower", image="/images/vegetables/cauliflower.jpg", description="High-quality cauliflower for diverse markets."),
    VegetableCategory(id=7, name="Chinese Cabbage", slug="chinese-cabbage", image="/images/vegetables/chinese-cabbage.jpg", description="Chinese cabbage varieties for Asian vegetable markets."),
    VegetableCategory(id=8, name="Cucumber", slug="cucumber", image="/images/vegetables/cucumber.jpg", description="Cucumber varieties including Colossos for high yields."),
    VegetableCategory(id=9, name="Eggplant", slug="eggplant", image="/images/vegetables/eggplant.jpg", description="Premium eggplant varieties for commercial growers."),
    VegetableCategory(id=10, name="Hot Pepper", slug="hot-pepper", image="/images/vegetables/hot-pepper.jpg", description="Hot pepper varieties including Chaak for commercial production."),
    VegetableCategory(id=11, name="Lettuce", slug="lettuce", image="/images/vegetables/lettuce.jpg", description="Sakata's exciting lettuce range for every producer."),
    VegetableCategory(id=12, name="Okra", slug="okra", image="/images/vegetables/okra.jpg", description="Musanda F1 Hybrid Okra and more varieties."),
    VegetableCategory(id=13, name="Onion", slug="onion", image="/images/vegetables/onion.jpg", description="Onion seeds for South African growing conditions."),
    VegetableCategory(id=14, name="Pak Choi", slug="pak-choi", image="/images/vegetables/pak-choi.jpg", description="Pak Choi varieties for commercial growers."),
    VegetableCategory(id=15, name="Pumpkin", slug="pumpkin", image="/images/vegetables/pumpkin.jpg", description="Pumpkin seed varieties for various markets."),
    VegetableCategory(id=16, name="Radish", slug="radish", image="/images/vegetables/radish.jpg", description="Quick-growing radish varieties."),
    VegetableCategory(id=17, name="Spinach", slug="spinach", image="/images/vegetables/spinach.jpg", description="Spinach varieties for year-round production."),
    VegetableCategory(id=18, name="Squash Butternut", slug="squash-butternut", image="/images/vegetables/squash-butternut.jpg", description="Including Mieluna and Quantum F1 butternut varieties."),
    VegetableCategory(id=19, name="Squash Other", slug="squash-other", image="/images/vegetables/squash-other.jpg", description="Crown and Crest squash varieties."),
    VegetableCategory(id=20, name="Sweetcorn", slug="sweetcorn", image="/images/vegetables/sweetcorn.jpg", description="Sweet corn varieties for fresh market."),
    VegetableCategory(id=21, name="Sweet Melon", slug="sweet-melon", image="/images/vegetables/sweet-melon.jpg", description="Sweet melon varieties for commercial production."),
    VegetableCategory(id=22, name="Sweet Pepper", slug="sweet-pepper", image="/images/vegetables/sweet-pepper.jpg", description="Sweet pepper varieties for diverse markets."),
    VegetableCategory(id=23, name="Swiss Chard", slug="swiss-chard", image="/images/vegetables/swiss-chard.jpg", description="Swiss chard for commercial and retail markets."),
    VegetableCategory(id=24, name="Rootstock", slug="rootstock", image="/images/vegetables/rootstock.jpg", description="Custos and other rootstock varieties."),
    VegetableCategory(id=25, name="Tomato", slug="tomato", image="/images/vegetables/tomato.jpg", description="Emma, Chane and more tomato varieties bred at Lanseria."),
    VegetableCategory(id=26, name="Turnip", slug="turnip", image="/images/vegetables/turnip.jpg", description="Turnip varieties for South African conditions."),
    VegetableCategory(id=27, name="Watermelon", slug="watermelon", image="/images/vegetables/watermelon.jpg", description="Including Sierra Nevada F1 Hybrid watermelon."),
]

FLOWER_CATEGORIES = [
    FlowerCategory(id=1, name="Cut Flowers", slug="cut-flowers", image="/images/flowers/cut-flowers.jpg", description="Professional cut flower seed varieties for commercial growers."),
    FlowerCategory(id=2, name="Pot Plants", slug="pot-plants", image="/images/flowers/pot-plants.jpg", description="Pot plant varieties for nurseries and garden centres."),
    FlowerCategory(id=3, name="Bedding Plants", slug="bedding-plants", image="/images/flowers/bedding-plants.jpg", description="Bedding plant varieties for landscaping and retail."),
    FlowerCategory(id=4, name="Cuttings", slug="cuttings", image="/images/flowers/cuttings.jpg", description="Vegetative cuttings for professional propagation."),
]

GROWING_ARTICLES = [
    GrowingArticle(
        id=1,
        title="Getting Started with Vegetable Seeds",
        slug="getting-started-vegetable-seeds",
        excerpt="Learn the basics of starting your vegetable garden with Sakata seeds.",
        content="Starting a successful vegetable garden begins with choosing the right seeds for your climate and soil conditions. Sakata offers varieties specifically bred for Southern African conditions, ensuring optimal germination and yield. Key factors to consider include planting season, soil preparation, irrigation requirements, and disease management.",
        image="/images/growing/getting-started.jpg",
        category="Beginner",
    ),
    GrowingArticle(
        id=2,
        title="Tomato Growing Guide",
        slug="tomato-growing-guide",
        excerpt="Expert tips for growing tomatoes in South African conditions.",
        content="Tomatoes are one of the most popular crops in South Africa. Sakata's tomato varieties, bred at our Lanseria station, are specifically developed for local conditions. This guide covers seedling establishment, trellising, pruning, fertigation, and pest management for optimal tomato production.",
        image="/images/growing/tomato-guide.jpg",
        category="Vegetables",
    ),
    GrowingArticle(
        id=3,
        title="Butternut Squash Best Practices",
        slug="butternut-squash-best-practices",
        excerpt="Maximize your butternut squash yields with these proven techniques.",
        content="Butternut squash is a staple crop in Southern Africa. Sakata's Quantum F1 and Mieluna varieties deliver consistent yields and excellent shelf life. Learn about optimal planting density, irrigation scheduling, disease prevention, and harvest timing for maximum returns.",
        image="/images/growing/butternut-guide.jpg",
        category="Vegetables",
    ),
    GrowingArticle(
        id=4,
        title="Flower Seed Production Tips",
        slug="flower-seed-production-tips",
        excerpt="Professional advice for commercial flower seed production.",
        content="South Africa's diverse climatic zones offer excellent opportunities for commercial flower production. This guide covers site selection, greenhouse management, pollination techniques, and post-harvest handling for professional flower growers.",
        image="/images/growing/flower-tips.jpg",
        category="Flowers",
    ),
    GrowingArticle(
        id=5,
        title="Pest and Disease Management",
        slug="pest-disease-management",
        excerpt="Integrated pest management strategies for vegetable crops.",
        content="Effective pest and disease management is critical for successful crop production. This article covers identification of common pests and diseases in Southern African vegetable crops, integrated pest management (IPM) strategies, biological control options, and recommended practices for sustainable agriculture.",
        image="/images/growing/pest-management.jpg",
        category="Advanced",
    ),
    GrowingArticle(
        id=6,
        title="Irrigation and Water Management",
        slug="irrigation-water-management",
        excerpt="Efficient water use strategies for commercial vegetable production.",
        content="Water is a precious resource in Southern Africa. Learn about drip irrigation, scheduling, soil moisture monitoring, and water-efficient growing practices that maximize yield while conserving water resources.",
        image="/images/growing/irrigation.jpg",
        category="Advanced",
    ),
]


@router.get("/vegetables", response_model=List[VegetableCategory])
async def get_vegetables():
    return VEGETABLE_CATEGORIES


@router.get("/vegetables/{slug}", response_model=VegetableCategory)
async def get_vegetable(slug: str):
    for v in VEGETABLE_CATEGORIES:
        if v.slug == slug:
            return v
    return {"error": "Not found"}


@router.get("/flowers", response_model=List[FlowerCategory])
async def get_flowers():
    return FLOWER_CATEGORIES


@router.get("/flowers/{slug}", response_model=FlowerCategory)
async def get_flower(slug: str):
    for f in FLOWER_CATEGORIES:
        if f.slug == slug:
            return f
    return {"error": "Not found"}


@router.get("/growing-info", response_model=List[GrowingArticle])
async def get_growing_info():
    return GROWING_ARTICLES


@router.get("/growing-info/{slug}", response_model=GrowingArticle)
async def get_growing_article(slug: str):
    for a in GROWING_ARTICLES:
        if a.slug == slug:
            return a
    return {"error": "Not found"}
