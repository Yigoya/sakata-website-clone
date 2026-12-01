# Admin Quick Reference Card

## 🚀 Quick Access

### Login
```
URL: http://localhost:5173/login
Email: admin@sakata.com
Password: admin123
```

### Admin Dashboard
```
URL: http://localhost:5173/admin
```

## 📋 Admin Sections

| Section | URL | What You Can Manage |
|---------|-----|---------------------|
| **Hero Slides** | `/admin/hero-slides` | Homepage carousel slides |
| **News** | `/admin/news` | News articles |
| **Vegetable Seeds** | `/admin/vegetable-seeds` | Vegetable catalog |
| **Flower Seeds** | `/admin/flower-seeds` | Flower catalog |
| **Growing Guides** | `/admin/growing-guides` | Growing information |

## 🎯 Common Tasks

### Add Hero Slide
1. Go to `/admin/hero-slides`
2. Click "Add Slide"
3. Fill: Title, Subtitle, CTA Text, CTA Link, Image URL, Order
4. Toggle "Active" checkbox
5. Click "Save"

### Add News Article
1. Go to `/admin/news`
2. Click "Add Article"
3. Fill: Title, Slug, Date, Image URL, Excerpt, Content
4. Click "Save"

### Add Vegetable/Flower Seed
1. Go to `/admin/vegetable-seeds` or `/admin/flower-seeds`
2. Click "Add Seed"
3. Fill: Name, Category, Image URL, Description, Order
4. Toggle "Active" checkbox
5. Click "Save"

### Add Growing Guide
1. Go to `/admin/growing-guides`
2. Click "Add Growing Guide"
3. Fill: Title, Category, Author, Read Time, Image URL, Excerpt, Content
4. Toggle "Active" checkbox
5. Click "Save"

## 🔧 API Endpoints

### Public (No Auth)
```bash
# Get hero slides
GET http://localhost:8000/api/content/hero-slides

# Get about section
GET http://localhost:8000/api/content/about

# Get vegetable seeds
GET http://localhost:8000/api/content/vegetable-seeds

# Get flower seeds
GET http://localhost:8000/api/content/flower-seeds

# Get growing guides
GET http://localhost:8000/api/content/growing-guides

# Get news
GET http://localhost:8000/api/news/
```

### Admin (Auth Required)
```bash
# Login first
POST http://localhost:8000/api/auth/login
Body: {"email":"admin@sakata.com","password":"admin123"}

# Then use token in header
Authorization: Bearer YOUR_TOKEN_HERE

# Create vegetable seed
POST http://localhost:8000/api/admin/vegetable-seeds

# Update vegetable seed
PUT http://localhost:8000/api/admin/vegetable-seeds/{id}

# Delete vegetable seed
DELETE http://localhost:8000/api/admin/vegetable-seeds/{id}
```

## 📊 Content Fields

### Hero Slide
- **Title**: Short text (e.g., "Commercial")
- **Subtitle**: Main heading (e.g., "Vegetable Seeds")
- **CTA Text**: Button text (e.g., "View Catalogue")
- **CTA Link**: URL path (e.g., "/vegetable-seed")
- **Image URL**: Full image URL
- **Order**: Number for sorting (1, 2, 3...)
- **Active**: Show/hide toggle

### News Article
- **Title**: Article headline
- **Slug**: URL-friendly name (e.g., "my-article-2026")
- **Date**: Display date (e.g., "Mar 18, 2026")
- **Image URL**: Article image
- **Excerpt**: Short summary
- **Content**: Full article text

### Vegetable/Flower Seed
- **Name**: Variety name
- **Category**: Type/category
- **Image URL**: Product image
- **Description**: Product details
- **Order**: Display order
- **Active**: Show/hide toggle

### Growing Guide
- **Title**: Guide title
- **Category**: Topic category
- **Author**: Writer name
- **Read Time**: Estimated time (e.g., "5 min read")
- **Image URL**: Guide image
- **Excerpt**: Short summary
- **Content**: Full guide text
- **Active**: Show/hide toggle

## 🎨 Image URLs

Use Unsplash for free images:
```
https://images.unsplash.com/photo-PHOTO_ID?w=800

Examples:
- Vegetables: photo-1566385101042-1a0aa4c1c900
- Flowers: photo-1490750967868-88aa4f44baee
- Tomatoes: photo-1592921870789-04563d55041c
- Seeds: photo-1574943320219-553eb213f72d
```

## 🔍 Tips

### Slugs
- Use lowercase
- Replace spaces with hyphens
- No special characters
- Example: "My Article Title" → "my-article-title"

### Order
- Lower numbers appear first
- Use increments of 10 (10, 20, 30) for easy reordering
- Can use decimals (15.5) to insert between items

### Active Toggle
- Checked = Visible on website
- Unchecked = Hidden (but not deleted)
- Use to temporarily hide content

### Categories
- Be consistent with naming
- Use title case (e.g., "Tomatoes", "Pest Management")
- Create logical groupings

## 🐛 Troubleshooting

### Can't login?
- Check credentials are correct
- Clear browser cache
- Try incognito/private window

### Changes not showing?
- Refresh the page (Ctrl+R or Cmd+R)
- Check "Active" is toggled on
- Clear browser cache

### Image not loading?
- Verify URL is correct
- Check image URL is publicly accessible
- Try opening URL in new tab

### API errors?
- Check backend is running (port 8000)
- Verify you're logged in
- Check browser console (F12) for errors

## 📚 Documentation

- **Full Guide**: ADMIN_CONTENT_MANAGEMENT.md
- **Quick Start**: QUICK_START_ADMIN.md
- **Summary**: IMPLEMENTATION_SUMMARY.md
- **API Docs**: http://localhost:8000/docs

## 🆘 Support

1. Check API documentation: http://localhost:8000/docs
2. Review browser console (F12)
3. Check backend terminal for errors
4. Verify database file exists: `sakata-backend/sakata.db`

---

**Quick Tip**: Bookmark the admin dashboard for easy access!
