# Panda Welding and Cutting Solution

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full professional business website for Panda Welding and Cutting Solution
- Admin dashboard to edit all content (text, images, contact info, map embed, WhatsApp number)
- Home/Hero section with large banner image and editable tagline
- About Us section with editable text
- Services section: Arc Welding, MIG, TIG, Steel Fabrication, Gate & Grill Welding, Cutting Services
- Gallery section with placeholder images and ability to add more
- Contact section with address, phones, email, GSTIN, PAN, Udyam number
- WhatsApp floating button with editable phone number
- Google Map embed section with editable embed URL
- Footer with all business details
- Authorization for admin login/logout

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- `SiteContent` stable storage: store all editable text fields as key-value pairs (hero title, hero tagline, about text, service descriptions, contact info, WhatsApp number, map embed URL, footer text)
- `GalleryImage` records: id, url (blob URL or external), caption, order
- `ServiceItem` records: id, title, description, icon name
- CRUD APIs:
  - `getContent(key)` / `setContent(key, value)` -- admin only for set
  - `getGalleryImages()` / `addGalleryImage(...)` / `deleteGalleryImage(id)` / `updateGalleryImage(...)` -- admin only for mutating
  - `getServices()` / `updateService(id, ...)` -- admin only for update
- Authorization: admin role check on all mutating calls
- Blob storage for gallery image uploads

### Frontend
- Public website pages: Home, About, Services, Gallery, Contact, Footer
- Admin dashboard (accessible after login): edit all text fields, manage gallery images, manage services, update WhatsApp number, update map embed
- Black and yellow industrial theme throughout
- Floating WhatsApp button on all pages
- Fully mobile responsive layout
- Admin edit controls inline or via dashboard panel
