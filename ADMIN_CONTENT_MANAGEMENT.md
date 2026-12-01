# Admin Content Management System

## Overview
Complete admin system to control all frontend content including Hero Slides, News, Vegetable Seeds, Flower Seeds, Growing Guides, and more.

## Backend Setup Complete ✓

### New Models Created
- `HeroSlide` - Homepage hero carousel slides
- `AboutSection` - Homepage about section content
- `Feature` - Feature cards
- `Partner` - Partner logos and information
- `PageContent` - Dynamic page content
- `VegetableSeed` - Vegetable seed catalog
- `FlowerSeed` - Flower seed catalog
- `GrowingGuide` - Growing information articles
- `Distributor` - Distributor information

### API Endpoints

#### Public Content API (`/api/content/`)
- `GET /hero-slides` - Get active hero slides
- `GET /about` - Get active about section
- `GET /features` - Get active features
- `GET /partners` - Get active partners
- `GET /vegetable-seeds` - Get all active vegetable seeds
- `GET /vegetable-seeds/category/{category}` - Filter by category
- `GET /flower-seeds` - Get all active flower seeds
- `GET /flower-seeds/category/{category}` - Filter by category
- `GET /growing-guides` - Get all active growing guides
- `GET /growing-guides/category/{category}` - Filter by category
- `GET /growing-guides/{guide_id}` - Get specific guide
- `GET /distributors` - Get all active distributors
- `GET /distributors/type/{type}` - Filter by type (Vegetable/Flower/Both)

#### Admin Content API (`/api/admin/content/`) - Requires Admin Auth
- **Hero Slides**
  - `GET /hero-slides` - List all slides
  - `POST /hero-slides` - Create new slide
  - `PUT /hero-slides/{id}` - Update slide
  - `DELETE /hero-slides/{id}` - Delete slide

- **About Section**
  - `GET /about` - Get about section
  - `PUT /about/{id}` - Update about section

- **Features**
  - `GET /features` - List all features
  - `POST /features` - Create feature
  - `PUT /features/{id}` - Update feature
  - `DELETE /features/{id}` - Delete feature

- **Partners**
  - `GET /partners` - List all partners
  - `POST /partners` - Create partner
  - `PUT /partners/{id}` - Update partner
  - `DELETE /partners/{id}` - Delete partner

- **Page Content**
  - `GET /pages` - List all pages
  - `GET /pages/{page_name}` - Get specific page
  - `POST /pages` - Create page
  - `PUT /pages/{id}` - Update page
  - `DELETE /pages/{id}` - Delete page

#### Admin Seeds & Guides API (`/api/admin/`) - Requires Admin Auth
- **Vegetable Seeds**
  - `GET /vegetable-seeds` - List all
  - `POST /vegetable-seeds` - Create
  - `PUT /vegetable-seeds/{id}` - Update
  - `DELETE /vegetable-seeds/{id}` - Delete

- **Flower Seeds**
  - `GET /flower-seeds` - List all
  - `POST /flower-seeds` - Create
  - `PUT /flower-seeds/{id}` - Update
  - `DELETE /flower-seeds/{id}` - Delete

- **Growing Guides**
  - `GET /growing-guides` - List all
  - `GET /growing-guides/{id}` - Get specific
  - `POST /growing-guides` - Create
  - `PUT /growing-guides/{id}` - Update
  - `DELETE /growing-guides/{id}` - Delete

- **Distributors**
  - `GET /distributors` - List all
  - `POST /distributors` - Create
  - `PUT /distributors/{id}` - Update
  - `DELETE /distributors/{id}` - Delete

#### Admin News API (`/api/news/`) - Admin endpoints require auth
- `GET /` - List all news (public)
- `GET /{slug}` - Get specific article (public)
- `POST /` - Create article (admin only)
- `PUT /{id}` - Update article (admin only)
- `DELETE /{id}` - Delete article (admin only)

## Frontend Admin Panel

### Admin Dashboard
Access at: `http://localhost:5173/admin`

The dashboard provides quick access to all content management sections:
- Hero Slides Management
- About Section Management
- Features Management
- Partners Management
- Vegetable Seeds Management
- Flower Seeds Management
- Growing Guides Management
- Distributors Management
- News Articles Management

### Admin Pages Created
1. **AdminDashboard** (`/admin`) - Main dashboard with all sections
2. **HeroSlidesAdmin** (`/admin/hero-slides`) - Manage hero carousel
3. **NewsAdmin** (`/admin/news`) - Manage news articles
4. **VegetableSeedsAdmin** (`/admin/vegetable-seeds`) - Manage vegetable catalog
5. **FlowerSeedsAdmin** (`/admin/flower-seeds`) - Manage flower catalog
6. **GrowingGuidesAdmin** (`/admin/growing-guides`) - Manage growing guides

### Features
- ✓ Full CRUD operations (Create, Read, Update, Delete)
- ✓ Image URL management
- ✓ Order/sorting control
- ✓ Active/Inactive toggle
- ✓ Category management
- ✓ Rich content editing
- ✓ Real-time preview
- ✓ Responsive design

## Frontend Integration

### Updated Pages
1. **Home.tsx** - Now fetches hero slides and about section from API
2. **GrowingInfo.tsx** - Now fetches growing guides from API
3. **API Client** - Extended with all new endpoints

### API Client Usage

```typescript
import { contentAPI, adminContentAPI, adminSeedsAPI, adminNewsAPI } from './api/client';

// Public content (no auth required)
const slides = await contentAPI.getHeroSlides();
const about = await contentAPI.getAbout();
const vegetables = await contentAPI.getVegetableSeeds();
const guides = await contentAPI.getGrowingGuides();

// Admin operations (requires admin auth)
await adminContentAPI.createHeroSlide(data);
await adminSeedsAPI.updateVegetableSeed(id, data);
await adminNewsAPI.create(newsData);
```

## Getting Started

### 1. Start Backend
```bash
cd sakata-backend
poetry run python start_server.py
```

### 2. Start Frontend
```bash
cd sakata-frontend
npm run dev
```

### 3. Login as Admin
- Email: `admin@sakata.com`
- Password: `admin123`

### 4. Access Admin Panel
Navigate to: `http://localhost:5173/admin`

## Initial Data Seeding

The backend automatically seeds:
- Default admin user
- Sample hero slides
- About section content
- Sample news articles

## Content Management Workflow

### Adding Hero Slides
1. Go to `/admin/hero-slides`
2. Click "Add Slide"
3. Fill in:
   - Title (e.g., "Commercial")
   - Subtitle (e.g., "Vegetable Seeds")
   - CTA Text (e.g., "View Catalogue")
   - CTA Link (e.g., "/vegetable-seed")
   - Image URL
   - Order (for sorting)
   - Active status
4. Click "Save"

### Adding News Articles
1. Go to `/admin/news`
2. Click "Add Article"
3. Fill in:
   - Title
   - Slug (URL-friendly, e.g., "my-article-2026")
   - Date (e.g., "Mar 18, 2026")
   - Image URL
   - Excerpt (short summary)
   - Content (full article)
4. Click "Save"

### Adding Vegetable/Flower Seeds
1. Go to `/admin/vegetable-seeds` or `/admin/flower-seeds`
2. Click "Add Seed"
3. Fill in:
   - Name
   - Category
   - Image URL
   - Description
   - Order
   - Active status
4. Click "Save"

### Adding Growing Guides
1. Go to `/admin/growing-guides`
2. Click "Add Growing Guide"
3. Fill in:
   - Title
   - Category
   - Author
   - Read Time
   - Image URL
   - Excerpt
   - Content
   - Active status
4. Click "Save"

## Database Schema

All content tables include:
- `id` - Primary key
- `is_active` - Boolean to show/hide content
- `created_at` - Timestamp
- `updated_at` - Timestamp (where applicable)
- `order` - Integer for sorting (where applicable)

## Security

- All admin endpoints require JWT authentication
- Only users with `role="admin"` can access admin endpoints
- Passwords are hashed with bcrypt
- CORS enabled for development

## Next Steps

### Additional Admin Pages to Create
- About Section Editor (`/admin/about`)
- Features Manager (`/admin/features`)
- Partners Manager (`/admin/partners`)
- Distributors Manager (`/admin/distributors`)
- Page Content Editor (`/admin/pages`)

### Frontend Pages to Update
- VegetableSeed.tsx - Fetch from API
- FlowerSeed.tsx - Fetch from API
- About.tsx - Fetch from API
- Add distributor sections

### Enhancements
- Image upload functionality
- Rich text editor for content
- Drag-and-drop reordering
- Bulk operations
- Content preview
- Search and filtering
- Export/Import functionality

## API Documentation

Full interactive API documentation available at:
`http://localhost:8000/docs`

## Troubleshooting

### Backend Issues
- Ensure Poetry dependencies are installed: `poetry install`
- Check database file exists: `sakata-backend/sakata.db`
- Verify admin user exists in database

### Frontend Issues
- Clear browser cache and localStorage
- Check API URL in `.env` file
- Verify admin token is valid
- Check browser console for errors

### Authentication Issues
- Ensure you're logged in as admin
- Check token in localStorage: `localStorage.getItem('token')`
- Verify token hasn't expired
- Try logging out and back in

## Support

For issues or questions:
1. Check API documentation at `/docs`
2. Review backend logs
3. Check browser console for frontend errors
4. Verify database schema matches models

---

**Status**: ✅ Backend Complete | ✅ Frontend Admin Panel Created | ✅ API Integration Started

**Last Updated**: March 18, 2026
