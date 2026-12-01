from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
from pathlib import Path
from app.database import init_db, async_session
from app.models import User, ContactMessage, NewsArticle, HeroSlide, AboutSection
from app.routers import auth, contact, news, chatbot, services, admin_content, admin_seeds, public_content, upload


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    await seed_admin()
    await seed_news()
    await seed_content()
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
app.include_router(admin_content.router)
app.include_router(admin_seeds.router)
app.include_router(public_content.router)
app.include_router(upload.router)

# Mount uploads directory for serving static files
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


@app.get("/healthz")
async def healthz():
    return {"status": "ok"}


async def seed_admin():
    from sqlalchemy import select
    from app.auth import hash_password
    async with async_session() as db:
        result = await db.execute(select(User).where(User.role == "admin").limit(1))
        if result.scalar_one_or_none():
            return
        
        admin = User(
            first_name="Admin",
            last_name="User",
            email="admin@sakata.com",
            hashed_password=hash_password("admin123"),
            role="admin",
            is_active=True,
            company="Sakata Seed"
        )
        db.add(admin)
        await db.commit()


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


async def seed_content():
    """Seed initial content for the website"""
    from sqlalchemy import select
    from app.models.content import VegetableSeed, FlowerSeed, GrowingGuide
    
    async with async_session() as db:
        # Check if content already exists
        result = await db.execute(select(HeroSlide).limit(1))
        if result.scalar_one_or_none():
            return
        
        # Seed Hero Slides
        hero_slides = [
            HeroSlide(
                title="Commercial",
                subtitle="Vegetable Seeds",
                cta_text="View Catalogue",
                cta_link="/vegetable-seed",
                image_url="https://images.unsplash.com/photo-1566385101042-1a0aa4c1c900?w=800&q=80",
                order=1,
                is_active=True
            ),
            HeroSlide(
                title="Professional",
                subtitle="Flower Seeds",
                cta_text="View Catalogue",
                cta_link="/flower-seed",
                image_url="https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=800&q=80",
                order=2,
                is_active=True
            ),
            HeroSlide(
                title="Latest",
                subtitle="News & Events",
                cta_text="Read our news",
                cta_link="/news",
                image_url="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
                order=3,
                is_active=True
            ),
            HeroSlide(
                title="Expert",
                subtitle="Growing Information",
                cta_text="View articles & guides",
                cta_link="/growing-info",
                image_url="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
                order=4,
                is_active=True
            ),
        ]
        for slide in hero_slides:
            db.add(slide)
        
        # Seed About Section
        about = AboutSection(
            heading="We are proud to be a global leader",
            subheading="in producing top-quality seed.",
            description="By constantly improving our seed scientifically and supplying excellent expert support to farmers, we want to ensure that we continuously provide the best product quality, consistency, diversity and nutritional value.",
            cta_text="About Us",
            cta_link="/about",
            is_active=True
        )
        db.add(about)
        
        # Seed Vegetable Seeds
        vegetables = [
            VegetableSeed(name="Tomato - Moneymaker", category="Tomatoes", image_url="https://images.unsplash.com/photo-1592921870789-04563d55041c?w=400", description="Classic variety with excellent flavor", order=1, is_active=True),
            VegetableSeed(name="Tomato - Cherry", category="Tomatoes", image_url="https://images.unsplash.com/photo-1561136594-7f68413baa99?w=400", description="Sweet cherry tomatoes", order=2, is_active=True),
            VegetableSeed(name="Carrot - Nantes", category="Carrots", image_url="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400", description="Sweet and crunchy", order=3, is_active=True),
            VegetableSeed(name="Lettuce - Butterhead", category="Lettuce", image_url="https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400", description="Tender leaves", order=4, is_active=True),
            VegetableSeed(name="Cucumber - Marketmore", category="Cucumbers", image_url="https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400", description="High yielding variety", order=5, is_active=True),
            VegetableSeed(name="Pepper - Bell", category="Peppers", image_url="https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400", description="Sweet bell peppers", order=6, is_active=True),
            VegetableSeed(name="Broccoli - Calabrese", category="Broccoli", image_url="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400", description="Large heads", order=7, is_active=True),
            VegetableSeed(name="Cabbage - Golden Acre", category="Cabbage", image_url="https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400", description="Compact heads", order=8, is_active=True),
            VegetableSeed(name="Spinach - Bloomsdale", category="Spinach", image_url="https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400", description="Dark green leaves", order=9, is_active=True),
            VegetableSeed(name="Onion - Red Baron", category="Onions", image_url="https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400", description="Red onions", order=10, is_active=True),
            VegetableSeed(name="Beans - Green", category="Beans", image_url="https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400", description="Tender green beans", order=11, is_active=True),
            VegetableSeed(name="Pumpkin - Atlantic Giant", category="Pumpkins", image_url="https://images.unsplash.com/photo-1509622905150-fa66d3906e09?w=400", description="Large pumpkins", order=12, is_active=True),
            VegetableSeed(name="Beetroot - Detroit", category="Beetroot", image_url="https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=400", description="Sweet beetroot", order=13, is_active=True),
            VegetableSeed(name="Cauliflower - Snowball", category="Cauliflower", image_url="https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400", description="White heads", order=14, is_active=True),
            VegetableSeed(name="Eggplant - Black Beauty", category="Eggplant", image_url="https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400", description="Dark purple", order=15, is_active=True),
        ]
        for veg in vegetables:
            db.add(veg)
        
        # Seed Flower Seeds
        flowers = [
            FlowerSeed(name="Sunflower - Giant", category="Cut Flowers", image_url="https://images.unsplash.com/photo-1597848212624-e530bb5d9f3e?w=400", description="Tall sunflowers", order=1, is_active=True),
            FlowerSeed(name="Rose - Hybrid Tea", category="Cut Flowers", image_url="https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=400", description="Classic roses", order=2, is_active=True),
            FlowerSeed(name="Zinnia - Mixed", category="Bedding Plants", image_url="https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=400", description="Colorful zinnias", order=3, is_active=True),
            FlowerSeed(name="Marigold - French", category="Bedding Plants", image_url="https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=400", description="Bright marigolds", order=4, is_active=True),
            FlowerSeed(name="Petunia - Wave", category="Bedding Plants", image_url="https://images.unsplash.com/photo-1594735492045-99c9239e8e88?w=400", description="Spreading petunias", order=5, is_active=True),
            FlowerSeed(name="Geranium - Zonal", category="Pot Plants", image_url="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400", description="Classic geraniums", order=6, is_active=True),
            FlowerSeed(name="Begonia - Semperflorens", category="Pot Plants", image_url="https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=400", description="Wax begonias", order=7, is_active=True),
            FlowerSeed(name="Impatiens - Walleriana", category="Bedding Plants", image_url="https://images.unsplash.com/photo-1594735492045-99c9239e8e88?w=400", description="Shade lovers", order=8, is_active=True),
        ]
        for flower in flowers:
            db.add(flower)
        
        # Seed Growing Guides
        guides = [
            GrowingGuide(
                title="Getting Started with Vegetable Seeds",
                category="Vegetables",
                image_url="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600",
                excerpt="Learn the basics of starting your vegetable garden from seed",
                content="Starting a vegetable garden from seed is rewarding and cost-effective. Begin by selecting quality seeds suited to your climate. Prepare soil with compost, ensure proper drainage, and follow spacing guidelines. Water consistently and provide adequate sunlight. Most vegetables need 6-8 hours of direct sun daily.",
                author="Sakata Experts",
                read_time="5 min read",
                is_active=True
            ),
            GrowingGuide(
                title="Tomato Growing Guide",
                category="Vegetables",
                image_url="https://images.unsplash.com/photo-1592921870789-04563d55041c?w=600",
                excerpt="Complete guide to growing perfect tomatoes",
                content="Tomatoes thrive in warm conditions with full sun. Start seeds indoors 6-8 weeks before last frost. Transplant when soil warms to 60°F. Stake or cage plants for support. Water deeply but infrequently. Feed with balanced fertilizer every 2 weeks. Watch for common pests like hornworms and diseases like blight.",
                author="Sakata Experts",
                read_time="8 min read",
                is_active=True
            ),
            GrowingGuide(
                title="Flower Seed Production Tips",
                category="Flowers",
                image_url="https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600",
                excerpt="Professional tips for growing flowers from seed",
                content="Successful flower production starts with quality seeds and proper timing. Most flowers prefer well-drained soil and full sun. Start seeds indoors for early blooms or direct sow after frost. Deadhead regularly to encourage more blooms. Provide support for tall varieties. Water at soil level to prevent disease.",
                author="Sakata Experts",
                read_time="6 min read",
                is_active=True
            ),
            GrowingGuide(
                title="Pest and Disease Management",
                category="Pest Management",
                image_url="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600",
                excerpt="Organic and integrated pest management strategies",
                content="Prevent pest problems through good cultural practices. Rotate crops annually, maintain soil health, and encourage beneficial insects. Monitor regularly for early detection. Use physical barriers like row covers. Apply organic pesticides only when necessary. Practice integrated pest management for sustainable results.",
                author="Sakata Experts",
                read_time="7 min read",
                is_active=True
            ),
            GrowingGuide(
                title="Irrigation and Water Management",
                category="Irrigation",
                image_url="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=600",
                excerpt="Efficient watering techniques for better yields",
                content="Proper irrigation is crucial for healthy plants. Water deeply but less frequently to encourage deep roots. Morning watering reduces disease risk. Use drip irrigation or soaker hoses for efficiency. Mulch to retain moisture. Monitor soil moisture regularly. Adjust watering based on weather and plant needs.",
                author="Sakata Experts",
                read_time="6 min read",
                is_active=True
            ),
        ]
        for guide in guides:
            db.add(guide)
        
        await db.commit()
