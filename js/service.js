// Service page logic powered by config.js

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const serviceId = urlParams.get('id') || 'birthday'; // default to birthday
    
    // Find service in config.js
    let data = null;
    if (typeof config !== 'undefined' && config.services) {
        data = config.services.find(s => s.id === serviceId);
    }
    
    // If not found, use a fallback
    if (!data && typeof config !== 'undefined' && config.services && config.services.length > 0) {
        data = config.services[0];
    }
    
    if (data) {
        const fullTitle = `${data.title} ${data.highlight || ''}`.trim();
        // document.title is now managed centrally by updateSEO() in main.js
        
        const titleEl = document.getElementById('service-title');
        if (titleEl) {
            titleEl.innerHTML = `${data.title} ${data.highlight ? `<span>${data.highlight}</span>` : ''}`;
        }
        
        const descEl = document.getElementById('service-desc');
        if (descEl) descEl.textContent = data.description;
        
        const heroImgEl = document.getElementById('service-hero-img');
        if (heroImgEl) {
            heroImgEl.src = `assets/services/${data.folder}/cover.webp`;
            heroImgEl.alt = data.imageAlt || fullTitle;
        }
        
        const galleryEl = document.getElementById('service-gallery');
        if (galleryEl) {
            let loadedImages = [];
            let pendingRequests = 0;
            
            const SUPPORTED_FORMATS = ['.webp', '.png', '.jpg', '.jpeg'];
            const MAX_SERVICE_IMAGES = 100;

            for (let i = 1; i <= MAX_SERVICE_IMAGES; i++) {
                pendingRequests++;
                const imgNum = i.toString().padStart(2, '0');
                
                let formatIdx = 0;
                const checkFormat = () => {
                    if (formatIdx >= SUPPORTED_FORMATS.length) {
                        checkDone();
                        return;
                    }
                    const imgSrc = `assets/services/${data.folder}/${imgNum}${SUPPORTED_FORMATS[formatIdx]}`;
                    const img = new Image();
                    img.onload = () => {
                        loadedImages.push({ index: i, src: imgSrc });
                        checkDone();
                    };
                    img.onerror = () => {
                        formatIdx++;
                        checkFormat();
                    };
                    img.src = imgSrc;
                };
                checkFormat();
            }
            
            function checkDone() {
                pendingRequests--;
                if (pendingRequests === 0) {
                    renderGallery();
                }
            }
            
            function renderGallery() {
                if (loadedImages.length === 0) {
                    galleryEl.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary); background: var(--bg-card); border-radius: 12px;">Images for this service are coming soon!</div>`;
                    removeLoadingState();
                    return;
                }
                
                let order = 'oldest-first';
                if (typeof config !== 'undefined' && config.gallery && config.gallery.order) {
                    order = config.gallery.order;
                }
                
                if (order === 'newest-first') {
                    loadedImages.sort((a, b) => b.index - a.index);
                } else {
                    loadedImages.sort((a, b) => a.index - b.index);
                }
                
                let galleryHTML = '';
                loadedImages.forEach((item, idx) => {
                    const altText = data.imageAlt || data.seo?.title || `${data.title} decoration`;
                    galleryHTML += `
                        <div class="service-gallery-item fade-on-scroll" style="animation-delay: ${idx * 0.1}s; cursor: pointer;" data-index="${idx}">
                            <img src="${item.src}" alt="${altText} ${item.index}" loading="lazy" class="is-loaded">
                        </div>
                    `;
                });
                
                galleryEl.innerHTML = galleryHTML;
                
                if (typeof initImageLoading === "function") initImageLoading();
                
                if (window.scrollObserver) {
                    // Small delay to ensure layout is calculated before checking visibility
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            galleryEl.querySelectorAll('.fade-on-scroll').forEach(el => {
                                window.scrollObserver.observe(el);
                                // Force initial check
                                const rect = el.getBoundingClientRect();
                                if (rect.top < window.innerHeight && rect.bottom > 0) {
                                    el.classList.add('is-visible');
                                }
                            });
                        });
                    });
                }
                
                removeLoadingState();
                if (typeof window.initSharedLightbox === 'function') {
                    window.initSharedLightbox(loadedImages.map(item => item.src), '#service-gallery', '.service-gallery-item');
                }
            }
        } else {
            removeLoadingState();
        }
    } else {
        removeLoadingState();
    }
    
    function removeLoadingState() {
        setTimeout(() => {
            document.body.classList.remove('is-loading');
            document.body.classList.add('is-loaded');
            setTimeout(() => {
                document.body.classList.remove('service-loading-skeleton', 'is-loaded');
            }, 600);
        }, 50);
    }
});
