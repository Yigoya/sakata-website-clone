# Update Remaining Admin Pages

## Status

### ✅ Completed
- Backend: Image upload endpoint
- Frontend: ImageUpload component
- AdminDashboard: Modern UI with back navigation
- HeroSlidesAdmin: Image upload + back button
- NewsAdmin: Image upload + back button
- VegetableSeed page: Connected to backend API
- FlowerSeed page: Connected to backend API
- GrowingInfo page: Already connected to backend API

### 🔄 Remaining
- VegetableSeedsAdmin: Add image upload + back button
- FlowerSeedsAdmin: Add image upload + back button
- GrowingGuidesAdmin: Add image upload + back button

## Pattern to Follow

All three remaining admin pages need:

1. Import ImageUpload and ArrowLeft
2. Add back button in header
3. Replace image URL input with ImageUpload component
4. Add validation for image_url
5. Improve UI with gradients
6. Update styling to match other admin pages

## Implementation

Each page should:
- Use `ImageUpload` component instead of text input
- Validate image exists before save
- Keep existing image if not changed during edit
- Have back button to `/admin`
- Use gradient backgrounds
- Have modern card styling

## Testing

After updates, test:
1. Create new item with image upload
2. Edit existing item keeping image
3. Edit existing item changing image
4. Delete item
5. Back button navigation
6. Responsive design
7. Loading states
8. Error handling

## Files to Update

1. `sakata-frontend/src/pages/admin/VegetableSeedsAdmin.tsx`
2. `sakata-frontend/src/pages/admin/FlowerSeedsAdmin.tsx`
3. `sakata-frontend/src/pages/admin/GrowingGuidesAdmin.tsx`

All three files need the same updates as HeroSlidesAdmin and NewsAdmin.
