// ==========================================
// HOW TO ADD OR REMOVE GALLERY IMAGES
// ==========================================
// The gallery automatically detects images in the "assets/gallery/" folder.
//
// 1. Name your images numerically: "001", "002", "003" etc.
// 2. Put them in the "assets/gallery/" folder.
// 3. The script below will automatically find them and add them to the grid.
// 4. To remove an image, simply delete it from the "assets/gallery/" folder.
//
// Note: Supported max images is 100. If you need more, increase MAX_IMAGES below.
// Supported formats: .webp, .png, .jpg, .jpeg

document.addEventListener('DOMContentLoaded', () => {
    const galleryContainer = document.getElementById('full-gallery');
    
    // Check if gallery exists on this page
    if (!galleryContainer) return;

    window.getGalleryImages((loadedImages) => {
        if (loadedImages.length === 0) {
            galleryContainer.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 60px; color: var(--text-secondary); background: var(--bg-card); border-radius: 12px; font-size: 18px;">No gallery images available yet. We are updating our portfolio!</div>`;
            return;
        }
        
        let images = loadedImages.map(item => item.src);
        
        let galleryHTML = '';
        const businessName = (typeof config !== 'undefined' && config.businessName) ? config.businessName : 'Gallery Event';
        images.forEach((src, idx) => {
            galleryHTML += `
                <div class="gallery-card skeleton-card" data-index="${idx}">
                    <img src="${src}" loading="lazy" alt="${businessName} Event Decoration ${idx + 1}">
                    <div class="overlay">
                        <i data-lucide="zoom-in"></i>
                    </div>
                </div>
            `;
        });
        
        
        galleryContainer.innerHTML = galleryHTML;
        
        if (typeof initImageLoading === "function") initImageLoading(); else {
            const imgs = document.querySelectorAll("img");
            imgs.forEach(i => {
                if (i.complete) i.classList.add("is-loaded");
                else i.addEventListener("load", () => i.classList.add("is-loaded"));
            });
        }
        
        if (window.scrollObserver) {
            galleryContainer.querySelectorAll('.fade-on-scroll, .gallery-card').forEach(el => {
                window.scrollObserver.observe(el);
                
                // Force initial check
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    el.classList.add('is-visible');
                }
            });
        }

        
        if (window.lucide) {
            lucide.createIcons();
        }
        
        if (typeof window.initSharedLightbox === 'function') {
            window.initSharedLightbox(images, '#full-gallery', '.gallery-card');
        }
    });
});
