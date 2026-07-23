# Website Structure

Your website is now a multi-page portfolio with a home page and individual section pages!

## Pages

### Home Page (index.html)
- Welcome message with ocean animation
- 5 clickable cards that link to each section
- Each card has hover effects and animations

### Individual Section Pages
1. **gwc.html** - Girls Who Code page
2. **swimming.html** - Swimming page
3. **art.html** - Art page
4. **caltech.html** - Caltech STEM page
5. **coop.html** - Co-op page

Each individual page has:
- Back button to return home
- Image gallery (3 photo placeholders)
- Detailed information cards
- All the same ocean animations and effects

## Navigation Flow

```
index.html (Home)
    ↓
[Click any card]
    ↓
Individual page (gwc.html, swimming.html, etc.)
    ↓
[Click "Back to Home" button]
    ↓
Back to index.html
```

## How to Customize

### Add Your Photos
Follow the instructions in `HOW_TO_ADD_IMAGES.md`

### Edit Content
- Open any `.html` file
- Find the section you want to edit
- Change the text inside `<p>` tags or `<h3>` tags
- Save and refresh your browser

### Add More Photos
You can add more than 3 photos per page by copying the gallery-item div:

```html
<div class="gallery-item" data-category="gwc">
    <img src="images/gwc/photo4.jpg" alt="Description">
</div>
```

## Files Overview

- **index.html** - Home page with navigation cards
- **gwc.html, swimming.html, art.html, caltech.html, coop.html** - Individual section pages
- **styles.css** - All styling and animations
- **script.js** - Interactive effects and animations
- **all-sections.html** - Backup of original single-page design
- **images/** - Folder for your photos
