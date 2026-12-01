# System Architecture - Admin Content Management

## Complete System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React + TypeScript)                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌────────────────────────┐        ┌────────────────────────────┐  │
│  │    PUBLIC PAGES        │        │     ADMIN PANEL            │  │
│  ├────────────────────────┤        ├────────────────────────────┤  │
│  │ • Home                 │        │ • Dashboard                │  │
│  │   - Hero Carousel      │        │ • Hero Slides Manager      │  │
│  │   - About Section      │        │ • News Manager             │  │
│  │   - Latest News        │        │ • Vegetable Seeds Manager  │  │
│  │                        │        │ • Flower Seeds Manager     │  │
│  │ • News                 │        │ • Growing Guides Manager   │  │
│  │   - Article List       │        │                            │  │
│  │   - Article Detail     │        │ Features:                  │  │
│  │                        │        │ • Create/Edit/Delete       │  │
│  │ • Vegetable Seeds      │        │ • Image Management         │  │
│  │   - Catalog Grid       │        │ • Order Control            │  │
│  │   - Categories         │        │ • Active/Inactive Toggle   │  │
│  │                        │        │ • Real-time Updates        │  │
│  │ • Flower Seeds         │        │                            │  │
│  │   - Catalog Grid       │        │ Auth Required:             │  │
│  │   - Categories         │        │ • JWT Token                │  │
│  │                        │        │ • Admin Role               │  │
│  │ • Growing Info         │        │                            │  │
│  │   - Guide List         │        └────────────────────────────┘  │
│  │   - Category Filter    │                                         │
│  │   - Article Modal      │                                         │
│  │                        │                                         │
│  │ • About / Contact      │                                         │
│  │ • Careers / CSR        │                                         │
│  └────────────────────────┘                                         │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    API CLIENT (axios)                         │  │
│  ├──────────────────────────────────────────────────────────────┤  │
│  │ • contentAPI - Public content endpoints                       │  │
│  │ • adminContentAPI - Admin content management                  │  │
│  │ • adminSeedsAPI - Admin seeds & guides management             │  │
│  │ • adminNewsAPI - Admin news management                        │  │
│  │ • authAPI - Authentication                                    │  │
│  │                                                                │  │
│  │ Features:                                                      │  │
│  │ • Automatic token injection                                   │  │
│  │ • Type-safe requests                                          │  │
│  │ • Error handling                                              │  │
│  └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTP/REST API
                                    │ JSON Payloads
                                    │
┌─────────────────────────────────────────────────────────────────────┐
│                      BACKEND (FastAPI + SQLAlchemy)                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌────────────────────────┐        ┌────────────────────────────┐  │
│  │   PUBLIC ROUTERS       │        │     ADMIN ROUTERS          │  │
│  ├────────────────────────┤        ├────────────────────────────┤  │
│  │ /api/content/          │        │ /api/admin/content/        │  │
│  │ • hero-slides          │        │ • hero-slides (CRUD)       │  │
│  │ • about                │        │ • about (Update)           │  │
│  │ • features             │        │ • features (CRUD)          │  │
│  │ • partners             │        │ • partners (CRUD)          │  │
│  │ • vegetable-seeds      │        │ • pages (CRUD)             │  │
│  │ • flower-seeds         │        │                            │  │
│  │ • growing-guides       │        │ /api/admin/                │  │
│  │ • distributors         │        │ • vegetable-seeds (CRUD)   │  │
│  │ • pages/{name}         │        │ • flower-seeds (CRUD)      │  │
│  │                        │        │ • growing-guides (CRUD)    │  │
│  │ /api/news/             │        │ • distributors (CRUD)      │  │
│  │ • GET / (list)         │        │                            │  │
│  │ • GET /{slug}          │        │ /api/news/                 │  │
│  │                        │        │ • POST / (create)          │  │
│  │ No Auth Required       │        │ • PUT /{id} (update)       │  │
│  │                        │        │ • DELETE /{id}             │  │
│  └────────────────────────┘        │                            │  │
│                                     │ Auth Required:             │  │
│  ┌────────────────────────┐        │ • JWT Token Validation     │  │
│  │   AUTH ROUTER          │        │ • Admin Role Check         │  │
│  ├────────────────────────┤        │                            │  │
│  │ /api/auth/             │        └────────────────────────────┘  │
│  │ • login                │                                         │
│  │ • me                   │                                         │
│  │ • admins (CRUD)        │                                         │
│  │                        │                                         │
│  │ Security:              │                                         │
│  │ • JWT Tokens           │                                         │
│  │ • Bcrypt Hashing       │                                         │
│  │ • Role-based Access    │                                         │
│  └────────────────────────┘                                         │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    BUSINESS LOGIC LAYER                       │  │
│  ├──────────────────────────────────────────────────────────────┤  │
│  │                                                                │  │
│  │  ┌─────────────────┐         ┌─────────────────┐             │  │
│  │  │   MODELS        │         │    SCHEMAS      │             │  │
│  │  ├─────────────────┤         ├─────────────────┤             │  │
│  │  │ SQLAlchemy ORM  │         │ Pydantic Models │             │  │
│  │  │                 │         │                 │             │  │
│  │  │ • User          │         │ • Request       │             │  │
│  │  │ • HeroSlide     │         │ • Response      │             │  │
│  │  │ • AboutSection  │         │ • Create        │             │  │
│  │  │ • Feature       │         │ • Update        │             │  │
│  │  │ • Partner       │         │                 │             │  │
│  │  │ • PageContent   │         │ Validation:     │             │  │
│  │  │ • VegetableSeed │         │ • Type checking │             │  │
│  │  │ • FlowerSeed    │         │ • Required      │             │  │
│  │  │ • GrowingGuide  │         │ • Constraints   │             │  │
│  │  │ • Distributor   │         │                 │             │  │
│  │  │ • NewsArticle   │         └─────────────────┘             │  │
│  │  │ • ContactMsg    │                                          │  │
│  │  │                 │                                          │  │
│  │  │ Features:       │                                          │  │
│  │  │ • Relationships │                                          │  │
│  │  │ • Timestamps    │                                          │  │
│  │  │ • Indexes       │                                          │  │
│  │  └─────────────────┘                                          │  │
│  │                                                                │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    DATABASE LAYER                             │  │
│  ├──────────────────────────────────────────────────────────────┤  │
│  │                                                                │  │
│  │  ┌────────────────────────────────────────────────────────┐  │  │
│  │  │                    SQLite Database                      │  │  │
│  │  │                  (sakata.db)                            │  │  │
│  │  ├────────────────────────────────────────────────────────┤  │  │
│  │  │                                                          │  │  │
│  │  │  Tables:                                                 │  │  │
│  │  │  ┌──────────────────┐  ┌──────────────────┐            │  │  │
│  │  │  │ users            │  │ hero_slides      │            │  │  │
│  │  │  │ contact_messages │  │ about_section    │            │  │  │
│  │  │  │ news_articles    │  │ features         │            │  │  │
│  │  │  │ vegetable_seeds  │  │ partners         │            │  │  │
│  │  │  │ flower_seeds     │  │ page_content     │            │  │  │
│  │  │  │ growing_guides   │  │ distributors     │            │  │  │
│  │  │  └──────────────────┘  └──────────────────┘            │  │  │
│  │  │                                                          │  │  │
│  │  │  Features:                                               │  │  │
│  │  │  • ACID compliance                                       │  │  │
│  │  │  • Foreign keys                                          │  │  │
│  │  │  • Indexes for performance                               │  │  │
│  │  │  • Automatic timestamps                                  │  │  │
│  │  │                                                          │  │  │
│  │  └────────────────────────────────────────────────────────┘  │  │
│  │                                                                │  │
│  └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Public Content Request
```
User Browser
    │
    ├─→ GET /api/content/hero-slides
    │
    ├─→ FastAPI Router (public_content.py)
    │
    ├─→ SQLAlchemy Query (SELECT * FROM hero_slides WHERE is_active=true)
    │
    ├─→ Database (sakata.db)
    │
    ├─→ Pydantic Serialization (HeroSlideResponse)
    │
    └─→ JSON Response → React Component → User sees content
```

### Admin Content Update
```
Admin Browser
    │
    ├─→ PUT /api/admin/content/hero-slides/1
    │   Headers: Authorization: Bearer <JWT_TOKEN>
    │   Body: {"title": "New Title", ...}
    │
    ├─→ FastAPI Router (admin_content.py)
    │
    ├─→ JWT Validation (get_current_admin)
    │   ├─→ Decode token
    │   ├─→ Verify signature
    │   ├─→ Check expiration
    │   └─→ Verify admin role
    │
    ├─→ Pydantic Validation (HeroSlideUpdate)
    │
    ├─→ SQLAlchemy Update (UPDATE hero_slides SET ...)
    │
    ├─→ Database (sakata.db)
    │
    ├─→ Commit Transaction
    │
    ├─→ Refresh Object
    │
    ├─→ Pydantic Serialization (HeroSlideResponse)
    │
    └─→ JSON Response → React updates UI → Admin sees changes
```

## Security Flow

```
┌─────────────────────────────────────────────────────────┐
│                    AUTHENTICATION                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  1. Admin Login                                          │
│     POST /api/auth/login                                 │
│     Body: {email, password}                              │
│          │                                                │
│          ├─→ Verify email exists                         │
│          ├─→ Check bcrypt hash                           │
│          ├─→ Verify role = "admin"                       │
│          ├─→ Generate JWT token                          │
│          └─→ Return {access_token, user}                 │
│                                                           │
│  2. Store Token                                          │
│     localStorage.setItem('token', access_token)          │
│                                                           │
│  3. Authenticated Requests                               │
│     Headers: Authorization: Bearer <token>               │
│          │                                                │
│          ├─→ Extract token from header                   │
│          ├─→ Decode JWT                                  │
│          ├─→ Verify signature (SECRET_KEY)               │
│          ├─→ Check expiration                            │
│          ├─→ Load user from database                     │
│          ├─→ Verify role = "admin"                       │
│          └─→ Allow request or 401/403                    │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite

### Backend
- **Framework**: FastAPI
- **ORM**: SQLAlchemy (async)
- **Database**: SQLite
- **Validation**: Pydantic v2
- **Auth**: JWT (python-jose)
- **Password**: Bcrypt
- **Server**: Uvicorn

### Development
- **Backend Package Manager**: Poetry
- **Frontend Package Manager**: npm
- **API Documentation**: OpenAPI/Swagger (auto-generated)
- **CORS**: Enabled for development

## Deployment Considerations

### Production Checklist
- [ ] Change SECRET_KEY in backend
- [ ] Update CORS origins to production domain
- [ ] Use PostgreSQL instead of SQLite
- [ ] Enable HTTPS
- [ ] Set up proper logging
- [ ] Configure environment variables
- [ ] Set up database backups
- [ ] Implement rate limiting
- [ ] Add monitoring/alerting
- [ ] Optimize images (CDN)
- [ ] Enable caching
- [ ] Set up CI/CD pipeline

### Environment Variables
```bash
# Backend (.env)
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:pass@host/db
CORS_ORIGINS=https://yourdomain.com

# Frontend (.env)
VITE_API_URL=https://api.yourdomain.com
```

## Performance Optimization

### Database
- Indexes on frequently queried fields
- Eager loading for relationships
- Connection pooling
- Query optimization

### API
- Response caching
- Pagination for large lists
- Compression (gzip)
- Rate limiting

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Bundle size optimization
- Service worker/PWA

---

**Architecture Version**: 1.0
**Last Updated**: March 18, 2026
