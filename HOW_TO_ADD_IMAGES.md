# How to Add Your Own Images

## Step 1: Prepare Your Images

1. Gather your photos for each section:
   - Girls Who Code photos
   - Swimming photos
   - Art portfolio images
   - Caltech STEM photos
   - Co-op experience photos

2. Resize them (recommended: 800x600px or similar)
3. Save them as `.jpg`, `.png`, or `.webp` files

## Step 2: Place Images in Folders

Copy your images into the appropriate folders:

```
images/
├── gwc/           <- Put Girls Who Code photos here
├── swimming/      <- Put swimming photos here
├── art/           <- Put art photos here
├── caltech/       <- Put Caltech photos here
└── coop/          <- Put co-op photos here
```

## Step 3: Update the HTML

Open `index.html` and find the placeholders. Here's an example:

### BEFORE (with emoji placeholder):
```html
<div class="gallery-item" data-category="gwc">
    <div class="gallery-placeholder">💻</div>
</div>
```

### AFTER (with your image):
```html
<div class="gallery-item" data-category="gwc">
    <img src="images/gwc/workshop-2024.jpg" alt="Girls Who Code Workshop 2024">
</div>
```

## Complete Example for Girls Who Code Section

Find this section in `index.html`:

```html
<div class="image-gallery">
    <div class="gallery-item" data-category="gwc">
        <div class="gallery-placeholder">💻</div>
    </div>
    <div class="gallery-item" data-category="gwc">
        <div class="gallery-placeholder">👩‍💻</div>
    </div>
    <div class="gallery-item" data-category="gwc">
        <div class="gallery-placeholder">🚀</div>
    </div>
</div>
```

Replace it with:

```html
<div class="image-gallery">
    <div class="gallery-item" data-category="gwc">
        <img src="images/gwc/photo1.jpg" alt="Description of photo 1">
    </div>
    <div class="gallery-item" data-category="gwc">
        <img src="images/gwc/photo2.jpg" alt="Description of photo 2">
    </div>
    <div class="gallery-item" data-category="gwc">
        <img src="images/gwc/photo3.jpg" alt="Description of photo 3">
    </div>
</div>
```

## Do This for Each Section

Repeat the same process for:
- **Swimming** - Replace 🏊‍♀️, 🏆, 🌊 placeholders
- **Art** - Replace 🎨, ✨, 🖌️ placeholders
- **Caltech STEM** - Replace 🔬, 🧪, ⚛️ placeholders
- **Co-op** - Replace 💼, 🤝, 📊 placeholders

## Tips

- Make sure your image filenames don't have spaces (use dashes or underscores)
- Always include descriptive alt text for accessibility
- Test by opening `index.html` in your browser after adding images
- If an image doesn't show, check that the file path is correct

## Example File Names

Good:
- `gwc-workshop-2024.jpg`
- `swimming_competition.png`
- `digital-art-project.jpg`

Bad:
- `My Photo 2024.jpg` (has spaces)
- `IMG_1234.jpg` (not descriptive)
