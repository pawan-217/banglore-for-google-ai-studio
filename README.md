# Event Decoration Template

## A. Project Overview
This is a professional, reusable, and responsive HTML/CSS/JavaScript template designed specifically for Event Decoration and Balloon Decoration businesses. It includes a modern design, dynamic service pages, an automated gallery, and technical SEO improvements.

The template is entirely **config-driven**. Normal client customization does not require manually editing HTML or JavaScript logic.

## B. Folder Structure
- `index.html` - The main homepage
- `gallery.html` - The full gallery page
- `service.html` - The dynamic service details page
- `assets/` - Contains all images (hero, logo, gallery, services)
- `css/` - Contains styles (`style.css`, `responsive.css`, `animations.css`, `gallery.css`)
- `js/` - Contains scripts (`config.js`, `main.js`, `gallery.js`, `service.js`)
- `favicon.ico` - Website favicon
- `robots.txt` & `sitemap.xml` - SEO configuration files

## C. How to Customize the Template
All configuration is centralized in **`js/config.js`** as the client-data control panel. 
Open `js/config.js` in any text editor. You will find variables for your business configuration, contact configuration, location configuration, hours, branding, images, social links, theme, gallery, SEO, navigation, content, FAQ, and services. Update these values, and they will automatically reflect across all pages.

## D. Where to Replace Images
To change the website's images, replace the files in the `assets/` folder with your own `.webp` images, keeping the exact filenames.
- **Hero Image:** Replace `assets/hero/hero.webp`
- **Logo:** Replace `assets/logo/logo.webp`
- **Service Images:** See Section E.
- **Main Gallery Images:** Add images in `assets/gallery/` following the `001.webp`, `002.webp`, etc., naming format.

## E. Services & Service Images Structure
The template uses a specific folder structure for services:
`assets/services/{service-folder}/`
    `cover.webp`
    `01.webp`
    `02.webp`
    `03.webp`
    ...

- `cover.webp` = service card/page hero image
- `01.webp`, `02.webp`, `03.webp`... = service gallery images

## F. Gallery Features
- **Auto-Detection:** The gallery automatically detects numbered images without you needing to list them in code.
- **Ordering:** You can control the gallery image order by changing `config.gallery.order` in `js/config.js` with:
  - `"newest-first"` (highest numbers first)
  - `"oldest-first"` (lowest numbers first)

## G. How to Add a New Service
Adding a new service normally requires:
1. Add service object to `config.services` in `js/config.js`
2. Create matching service asset folder in `assets/services/`
3. Add `cover.webp` to the folder
4. Add numbered gallery images (`01.webp`, `02.webp`, etc.) to the folder
No HTML or JavaScript modification should normally be required.

## H. How to Deploy the Website
1. Update `js/config.js` with your business details and content.
2. Replace the assets with your own `.webp` images.
3. **CRITICAL SEO STEP:** Open `sitemap.xml` and `robots.txt` and replace `https://YOUR_DOMAIN.com` with your actual live website URL.
4. Upload the entire project folder to your web hosting provider (e.g., Vercel, Netlify, GitHub Pages, or any static hosting).
5. No build steps or server configurations are required. It is pure static HTML/CSS/JS!
