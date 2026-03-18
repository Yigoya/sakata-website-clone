from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.database import init_db, async_session
from app.models import User, ContactMessage, NewsArticle
from app.routers import auth, contact, news, chatbot, services


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    await seed_news()
    yield


app = FastAPI(title="Sakata Seed Southern Africa API", lifespan=lifespan)

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

app.include_router(auth.router)
app.include_router(contact.router)
app.include_router(news.router)
app.include_router(chatbot.router)
app.include_router(services.router)


@app.get("/healthz")
async def healthz():
    return {"status": "ok"}


async def seed_news():
    from sqlalchemy import select
    async with async_session() as db:
        result = await db.execute(select(NewsArticle).limit(1))
        if result.scalar_one_or_none():
            return

        articles = [
            NewsArticle(
                title="Sakata Farmers' Days 2026",
                slug="sakata-farmers-days-2026",
                excerpt="Sakata Seed Southern Africa's Farmers' Days returned in a big way this year, welcoming over 900 visitors from across South Africa, the SADC region and East Africa.",
                content="Sakata Seed Southern Africa's Farmers' Days returned in a big way this year, welcoming over 900 visitors from across South Africa, the SADC region and East Africa. Over four impactful days, growers, distributors, seedling nurseries, retailers, processors, and industry professionals gathered to experience Sakata's latest innovations.",
                image_url="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800",
                date="Mar 10, 2026",
            ),
            NewsArticle(
                title="Zinnia Profusion Double White Improved Wins Fleuroselect Gold Medal for 2027",
                slug="zinnia-profusion-gold-medal-2027",
                excerpt="Sakata is proud to announce that Zinnia Profusion Double White Improved has been awarded the Fleuroselect Gold Medal for 2027.",
                content="Sakata is proud to announce that Zinnia Profusion Double White Improved has been awarded the Fleuroselect Gold Medal for 2027, following its earlier All-America Selections (AAS) Gold Medal win in the United States. This double recognition reinforces its status as one of the most outstanding flower introductions.",
                image_url="https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=800",
                date="Jan 26, 2026",
            ),
            NewsArticle(
                title="Sakata Joins Tomato Grafting & Rootstock Day at Pleroma Boerdery",
                slug="sakata-tomato-grafting-rootstock-day",
                excerpt="On 3 December 2025, Sakata participated in a Tomato Grafting & Rootstock Day hosted at Pleroma Boerdery in Brits.",
                content="On 3 December 2025, Sakata participated in a Tomato Grafting & Rootstock Day hosted at Pleroma Boerdery in Brits, North West, South Africa. The event brought together leading seed suppliers, technical specialists and growers for collaborative knowledge-sharing.",
                image_url="https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800",
                date="Dec 4, 2025",
            ),
            NewsArticle(
                title="Komatipoort Farmers' Days 3 & 4 September 2025",
                slug="komatipoort-farmers-days-2025",
                excerpt="Sakata Seed Southern Africa hosted a successful Farmers Days at JF Steyn Boerdery in Komatipoort.",
                content="Sakata Seed Southern Africa hosted a successful Farmers Days at JF Steyn Boerdery in Komatipoort, Mpumalanga, from 3-4 September 2025, bringing together growers from across the region to experience our wide range of varieties and newest developments.",
                image_url="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800",
                date="Sep 10, 2025",
            ),
            NewsArticle(
                title="Sakata Celebrates Mandela Day 2025 with the Ga-Rankuwa Community",
                slug="sakata-mandela-day-2025",
                excerpt="Every year, Sakata Seed Southern Africa proudly partners with Universal Paper & Plastics to honour Nelson Mandela Day.",
                content="Every year, Sakata Seed Southern Africa proudly partners with Universal Paper & Plastics (UPP) to honour Nelson Mandela Day by supporting meaningful community initiatives.",
                image_url="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800",
                date="Jul 19, 2025",
            ),
            NewsArticle(
                title="Sakata Featured on Citizen TV Kenya's SMART FARM Segment",
                slug="sakata-citizen-tv-kenya-smart-farm",
                excerpt="In a recent SMART FARM feature on Citizen TV Kenya, Sakata Seed was highlighted for its role in addressing Kenya's tomato production challenges.",
                content="In a recent SMART FARM feature on Citizen TV Kenya, Sakata Seed was highlighted for its vital role in addressing Kenya's tomato production challenges through innovative breeding programs.",
                image_url="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=800",
                date="May 6, 2025",
            ),
        ]
        for article in articles:
            db.add(article)
        await db.commit()
