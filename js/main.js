
// ==========================================
// IMAGE FALLBACK SYSTEM
// ==========================================
const SUPPORTED_FORMATS = ['.webp', '.png', '.jpg', '.jpeg'];
const FALLBACK_PLACEHOLDER = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" style="background:%231e1e1e"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="16" fill="%236b7280">Image Not Found</text></svg>';

window.addEventListener('error', function(e) {
    if (e.target && e.target.tagName && e.target.tagName.toLowerCase() === 'img') {
        const img = e.target;
        if (!img.isConnected || img.src === FALLBACK_PLACEHOLDER) return;
        
        let tried = parseInt(img.dataset.triedFormats || "0");
        if (tried === 0 && !img.dataset.originalSrc) {
            img.dataset.originalSrc = img.src;
        }
        
        let urlObj;
        try { 
            urlObj = new URL(img.dataset.originalSrc, window.location.href); 
        } catch(err) { return; }
        
        let basePath = urlObj.pathname;
        const lastDot = basePath.lastIndexOf('.');
        if (lastDot > basePath.lastIndexOf('/')) {
            basePath = basePath.substring(0, lastDot);
        }
        
        while(tried < SUPPORTED_FORMATS.length) {
            let nextFormat = SUPPORTED_FORMATS[tried];
            img.dataset.triedFormats = (tried + 1).toString();
            tried++;
            
            if (basePath + nextFormat !== urlObj.pathname) {
                img.src = basePath + nextFormat;
                return;
            }
        }
        img.src = FALLBACK_PLACEHOLDER;
    }
}, true);


// ==========================================
// SHARED GALLERY IMAGE LOADER
// ==========================================
window.getGalleryImages = function(callback) {
    if (window.cachedGalleryImages) {
        callback(window.cachedGalleryImages);
        return;
    }
    
    let loadedImages = [];
    let pendingRequests = 0;
    
    const galleryConfig = (typeof config !== 'undefined' && config.gallery) ? config.gallery : {};
    const maxImages = galleryConfig.maxImages || 100;
    let folder = galleryConfig.folder || 'assets/gallery/';
    if (!folder.endsWith('/')) folder += '/';
    
    for (let i = 1; i <= maxImages; i++) {
        pendingRequests++;
        const imgNum = i.toString().padStart(3, '0');
        
        let formatIdx = 0;
        const checkFormat = () => {
            if (formatIdx >= SUPPORTED_FORMATS.length) {
                checkDone();
                return;
            }
            const imgSrc = `${folder}${imgNum}${SUPPORTED_FORMATS[formatIdx]}`;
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
            const order = (typeof config !== 'undefined' && config.gallery && config.gallery.order) ? config.gallery.order : 'newest-first';
            if (order === 'oldest-first') {
                loadedImages.sort((a, b) => a.index - b.index);
            } else {
                loadedImages.sort((a, b) => b.index - a.index);
            }
            window.cachedGalleryImages = loadedImages;
            callback(loadedImages);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Populate config data
    populateConfigData();
    
    // Initialize services
    initServices();
    
    // Initialize Mobile Menu
    initMobileMenu();
    initScrollAnimations();
    initImageLoading();
    initPageTransitions();
    initSmartNavbar();
    
    // Initialize Preview Gallery
    initPreviewGallery();

    // Initialize FAQ Accordion
    initFAQ();
    
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                }
            });
        });
    }
}

function populateConfigData() {
    if (typeof config === 'undefined') return;
    
    // Process Branding Config
    const branding = config.branding || {};
    
    // Backward compatibility for old images.logo
    if (!branding.mode && config.images && config.images.logo) {
        branding.mode = 'logo';
        branding.logo = config.images.logo;
        branding.logoShape = 'circle';
        branding.logoFit = 'cover';
    }

    if (branding.mode) {
        const mode = branding.mode.toLowerCase();
        const logoSrc = branding.logo ? `assets/logo/${branding.logo}` : '';
        const logoAlt = (config.images && config.images.logoAlt) ? config.images.logoAlt : `${config.businessName} Logo`;
        const fallbackScript = `this.onerror=null; const area = this.closest('.logo-area'); if(area){ area.innerHTML='<span class=\\'b-name brand-text\\'>${config.businessName.replace(/'/g, "&#39;").replace(/"/g, "&quot;")}</span>'; area.className='logo-area brand-mode-text'; }`;
        const logoHtml = logoSrc ? `<div class="brand-logo-wrapper shape-${branding.logoShape || 'circle'} fit-${branding.logoFit || 'cover'}"><img src="${logoSrc}" alt="${logoAlt}" class="brand-logo-img" onerror="${fallbackScript}"></div>` : '';
        const textHtml = `<span class="b-name brand-text">${config.businessName}</span>`;

        let brandHtml = '';
        if (mode === 'text' || (mode !== 'text' && !logoSrc)) {
            brandHtml = textHtml;
        } else if (mode === 'logo') {
            brandHtml = logoHtml;
        } else if (mode === 'hybrid') {
            brandHtml = `${logoHtml}${textHtml}`;
        }

        document.querySelectorAll('.logo-area').forEach(el => {
            el.innerHTML = brandHtml;
            el.classList.add(`brand-mode-${mode}`);
        });
    }
    
    // Process Images Config
    if (config.images) {
        if (config.images.hero && config.images.hero.trim() !== '') {
            const heroAlt = config.images.heroAlt || "Hero Background";
            document.querySelectorAll('.hero-bg img').forEach(el => {
                el.src = `assets/hero/${config.images.hero}`;
                el.alt = heroAlt;
            });
        }
    }
    
    // Process Favicon
    if (branding.favicon) {
        let linkIco = document.querySelector("link[rel='icon'][sizes='any']") || document.querySelector("link[rel~='icon']");
        if (linkIco) linkIco.href = branding.favicon;
    }
    if (branding.faviconPng) {
        let linkPng = document.querySelector("link[rel='icon'][type='image/png']");
        if (linkPng) linkPng.href = branding.faviconPng;
    }
    if (branding.appleTouchIcon) {
        let linkApple = document.querySelector("link[rel='apple-touch-icon']");
        if (linkApple) linkApple.href = branding.appleTouchIcon;
    }
    
    // Update other elements (skip .b-name inside logo-area if it was replaced)
    document.querySelectorAll('.b-name').forEach(el => {
        // If it's part of the logo area and we just set its text, that's fine, 
        // but if we are in logo mode, there is no b-name in logo-area anymore.
        // The textContent assignment works correctly in either case.
        el.textContent = config.businessName;
    });
    document.querySelectorAll('.b-tagline').forEach(el => el.textContent = config.tagline);
    document.querySelectorAll('.b-hours').forEach(el => el.textContent = config.businessHours);
    
    document.querySelectorAll('.b-phone').forEach(el => {
        el.textContent = config.phone;
        if (el.tagName !== 'A') {
            const a = document.createElement('a');
            a.href = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;
            a.className = el.className;
            a.textContent = el.textContent;
            el.parentNode.replaceChild(a, el);
        } else {
            el.href = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;
        }
    });
    
    document.querySelectorAll('.b-phone-href').forEach(el => {
        if (el.tagName === 'A') el.href = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;
    });
    
    document.querySelectorAll('.b-whatsapp').forEach(el => {
        el.textContent = config.whatsapp;
        if (el.tagName !== 'A') {
            const a = document.createElement('a');
            a.href = `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`;
            a.className = el.className;
            a.textContent = el.textContent;
            el.parentNode.replaceChild(a, el);
        } else {
            el.href = `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`;
        }
    });
    
    document.querySelectorAll('.b-whatsapp-href').forEach(el => {
        if (el.tagName === 'A') el.href = `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`;
    });
    
    document.querySelectorAll('.b-email').forEach(el => {
        el.textContent = config.email;
        if (el.tagName !== 'A') {
            const a = document.createElement('a');
            a.href = `mailto:${config.email}`;
            a.className = el.className;
            a.textContent = el.textContent;
            el.parentNode.replaceChild(a, el);
        } else {
            el.href = `mailto:${config.email}`;
        }
    });
    
    document.querySelectorAll('.b-address').forEach(el => {
        el.textContent = config.address;
        const mapsUrl = config.googleMapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.address)}`;
        if (el.tagName !== 'A') {
            const a = document.createElement('a');
            a.href = mapsUrl;
            a.target = "_blank";
            a.className = el.className;
            a.textContent = el.textContent;
            el.parentNode.replaceChild(a, el);
        } else {
            el.href = mapsUrl;
            el.target = "_blank";
        }
    });
    
    document.querySelectorAll('.b-copyright').forEach(el => el.textContent = config.copyright);
    
    // Dynamic Social Links
    const socialPlatforms = [
        { id: 'whatsapp', iconName: 'message-circle', label: 'Chat with us on WhatsApp' },
        { id: 'instagram', iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>', label: 'Visit our Instagram' },
        { id: 'facebook', iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>', label: 'Visit our Facebook page' },
        { id: 'youtube', iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>', label: 'Watch our videos on YouTube' },
        { id: 'twitter', iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>', label: 'Follow us on X' },
        { id: 'linkedin', iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>', label: 'Connect with us on LinkedIn' },
        { id: 'telegram', iconName: 'send', label: 'Join us on Telegram' },
        { id: 'pinterest', iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z"/></svg>', label: 'Follow us on Pinterest' },
        { id: 'website', iconName: 'globe', label: 'Visit our Website' }
    ];

    document.querySelectorAll('.social-links').forEach(container => {
        let html = '';
        socialPlatforms.forEach(platform => {
            let linkUrl = config.socialLinks && config.socialLinks[platform.id] ? config.socialLinks[platform.id] : null;
            
            // Special handling for WhatsApp fallback
            if (platform.id === 'whatsapp' && (!linkUrl || linkUrl === '#')) {
                if (config.whatsapp) {
                    linkUrl = `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`;
                } else {
                    linkUrl = null;
                }
            } else if (linkUrl === '#' || linkUrl === '') {
                linkUrl = null;
            }
            
            if (linkUrl) {
                const iconHtml = platform.iconSvg ? platform.iconSvg : `<i data-lucide="${platform.iconName}" width="18" height="18"></i>`;
                html += `<a href="${linkUrl}" class="social-${platform.id}" aria-label="${platform.label}" target="_blank" rel="noopener noreferrer">${iconHtml}</a>`;
            }
        });
        container.innerHTML = html;
    });

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
    
    populateNavigationAndContent();
    updateSEO();
    
}

function updateSEO() {
    if (typeof config === 'undefined') return;

    // Use new structured config values with fallbacks to legacy ones for safety
    const seo = config.seo || {};
    const business = config.business || { name: config.businessName, description: config.tagline };
    const location = config.location || { address: {}, displayAddress: config.address, serviceAreas: [config.serviceArea] };
    const contact = config.contact || { phone: config.phone, email: config.email };
    const social = config.socialLinks || {};
    const schemaConfig = config.schema || {};
    
    // Determine page type
    const path = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);
    const serviceId = urlParams.get('id');
    
    let pageType = 'home';
    if (path.includes('gallery.html')) pageType = 'gallery';
    if (path.includes('service.html')) pageType = 'service';
    
    let title = seo.defaultTitle || business.name;
    let description = seo.defaultDescription || business.description;
    let canonicalUrl = (business.url || config.websiteUrl || window.location.origin).replace(/\/$/, '');
    
    if (pageType === 'home') {
        title = seo.pages?.home?.title || title;
        description = seo.pages?.home?.description || description;
        canonicalUrl += '/';
    } else if (pageType === 'gallery') {
        title = seo.pages?.gallery?.title || title;
        description = seo.pages?.gallery?.description || description;
        canonicalUrl += '/gallery.html';
    } else if (pageType === 'service') {
        const services = config.services || [];
        const data = services.find(s => s.id === serviceId) || services[0];
        if (data) {
            const templateTitle = seo.pages?.service?.titleTemplate || '{serviceTitle} | {businessName}';
            const templateDesc = seo.pages?.service?.descriptionTemplate || '{serviceDescription}';
            
            const serviceTitle = `${data.title} ${data.highlight || ''}`.trim();
            title = data.seo?.title || templateTitle.replace('{serviceTitle}', serviceTitle).replace('{businessName}', business.name);
            description = data.seo?.description || templateDesc.replace('{serviceTitle}', serviceTitle).replace('{businessName}', business.name).replace('{serviceDescription}', data.description || '');
            
            canonicalUrl += `/service.html?id=${data.id}`;
        } else {
            canonicalUrl += '/service.html';
        }
    }
    
    // Update Document Title
    document.title = title;
    
    // Helper to update or create meta tags
    const setMeta = (nameAttr, nameValue, content) => {
        if (!content) return;
        let meta = document.querySelector(`meta[${nameAttr}="${nameValue}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute(nameAttr, nameValue);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    };
    
    // Update Meta Description and Robots
    setMeta('name', 'description', description);
    setMeta('name', 'robots', seo.robots || 'index, follow');
    
    // Update Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    
    // Update Open Graph
    let ogImage = '';
    if (config.images?.ogImage) {
        ogImage = config.images.ogImage.includes('/') ? config.images.ogImage : `assets/hero/${config.images.ogImage}`;
    } else if (config.images?.hero) {
        ogImage = `assets/hero/${config.images.hero}`;
    }
    const fullOgImage = ogImage.startsWith('http') ? ogImage : `${(business.url || config.websiteUrl || window.location.origin).replace(/\/$/, '')}/${ogImage}`;
    
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', fullOgImage);
    
    // Update Twitter
    setMeta('property', 'twitter:card', seo.twitterCard || 'summary_large_image');
    setMeta('property', 'twitter:url', canonicalUrl);
    setMeta('property', 'twitter:title', title);
    setMeta('property', 'twitter:description', description);
    setMeta('property', 'twitter:image', fullOgImage);
    
    // Update JSON-LD Schema
    const schemaObj = {
        "@context": "https://schema.org",
        "@type": schemaConfig.type || "LocalBusiness",
        "name": business.name,
        "description": description,
        "image": fullOgImage,
        "url": canonicalUrl,
        "telephone": contact.phone,
        "email": contact.email,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": location.address?.street || location.displayAddress,
            "addressLocality": location.address?.locality || location.address?.city || "",
            "addressRegion": location.address?.region || "",
            "postalCode": location.address?.postalCode || "",
            "addressCountry": location.address?.country || "IN"
        },
        "areaServed": location.serviceAreas || [config.serviceArea]
    };
    
    if (config.hours && config.hours.weekly) {
        // Build opening hours specification
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const spec = [];
        days.forEach(day => {
            if (config.hours.weekly[day]) {
                const times = config.hours.weekly[day].split('-');
                if (times.length === 2) {
                    const formatTime = (t) => {
                        t = t.trim().toUpperCase();
                        let [time, modifier] = t.split(' ');
                        if(!modifier && (t.includes('AM') || t.includes('PM'))) {
                           modifier = t.includes('PM') ? 'PM' : 'AM';
                           time = t.replace(modifier, '').trim();
                        }
                        if (!time) return "00:00";
                        let [hours, minutes] = time.split(':');
                        if (hours === '12') hours = '00';
                        if (modifier === 'PM') hours = parseInt(hours, 10) + 12;
                        return `${hours.toString().padStart(2, '0')}:${minutes || '00'}`;
                    };
                    spec.push({
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": day.charAt(0).toUpperCase() + day.slice(1),
                        "opens": formatTime(times[0]),
                        "closes": formatTime(times[1])
                    });
                }
            }
        });
        if (spec.length > 0) schemaObj.openingHoursSpecification = spec;
    }
    
    const sameAs = [];
    if (social.facebook && social.facebook !== '#') sameAs.push(social.facebook);
    if (social.instagram && social.instagram !== '#') sameAs.push(social.instagram);
    if (social.twitter && social.twitter !== '#') sameAs.push(social.twitter);
    if (social.youtube && social.youtube !== '#') sameAs.push(social.youtube);
    if (social.linkedin && social.linkedin !== '#') sameAs.push(social.linkedin);
    if (sameAs.length > 0) schemaObj.sameAs = sameAs;

    // Replace all existing LD+JSON scripts with the generated one
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => script.remove());
    
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify(schemaObj, null, 2);
    document.head.appendChild(schemaScript);
}

function initFloatingContact() {
    // Check if floating buttons already exist
    if (document.querySelector('.floating-contact-wrapper')) return;
    
    const wrapper = document.createElement('div');
    wrapper.className = 'floating-contact-wrapper';
    
    const phoneNum = config.phone.replace(/[^0-9+]/g, '');
    const waNum = config.whatsapp.replace(/[^0-9]/g, '');
    
    wrapper.innerHTML = `
        <a href="tel:${phoneNum}" class="floating-btn floating-call" aria-label="Call Us">
            <i data-lucide="phone"></i>
        </a>
        <a href="https://wa.me/${waNum}" class="floating-btn floating-wa" aria-label="WhatsApp Us" target="_blank">
            <i data-lucide="message-circle"></i>
        </a>
    `;
    
    document.body.appendChild(wrapper);
    if (window.lucide) {
        lucide.createIcons();
    }
}


function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all others
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });
            
            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}


window.initSharedLightbox = function(images, containerSelector, itemSelector) {
    const galleryContainer = document.querySelector(containerSelector);
    if (!galleryContainer) return;
    
    let lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <div class="lightbox-counter"></div>
            <button class="lightbox-prev"><i data-lucide="chevron-left"></i></button>
            <img class="lightbox-content" id="lightbox-img" loading="lazy">
            <button class="lightbox-next"><i data-lucide="chevron-right"></i></button>
            <div class="lightbox-actions">
                <a href="#" class="btn lightbox-btn-wa" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> WhatsApp</a>
                <a href="#" class="btn lightbox-btn-book" target="_blank"><i data-lucide="calendar"></i> Book Now</a>
            </div>
        `;
        document.body.appendChild(lightbox);
        if (window.lucide) lucide.createIcons();
    }
    
    // Replace lightbox with a clone to remove old event listeners if any
    const newLightbox = lightbox.cloneNode(true);
    lightbox.parentNode.replaceChild(newLightbox, lightbox);
    lightbox = newLightbox;
    
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.querySelector('.lightbox-counter');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    
    // Open Lightbox
    // Remove old listeners on container by replacing it? No, just add the listener.
    // Since we only call this once per container, it's fine.
    galleryContainer.addEventListener('click', (e) => {
        const item = e.target.closest(itemSelector);
        if (!item) return;
        
        currentIndex = parseInt(item.getAttribute('data-index'));
        if (isNaN(currentIndex)) return;
        
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
    
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Navigation
    const updateLightboxImage = () => {
        if (!lightboxImg || images.length === 0) return;
        
        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
        }
        
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            const businessName = (typeof config !== 'undefined' && config.businessName) ? config.businessName : 'Gallery Event';
            lightboxImg.src = images[currentIndex];
            lightboxImg.alt = `${businessName} Decoration ${currentIndex + 1}`;
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
            
            // Update WhatsApp Buttons Context
            if (typeof config !== 'undefined' && config.contact && config.contact.whatsapp) {
                const waNumber = config.contact.whatsapp.replace(/\D/g, '');
                let waBtn = lightbox.querySelector('.lightbox-btn-wa');
                let bookBtn = lightbox.querySelector('.lightbox-btn-book');
                
                // Determine Service Context
                const imgUrl = images[currentIndex];
                let srvObj = null;
                if (window.location.pathname.includes('service.html')) {
                    const urlParams = new URLSearchParams(window.location.search);
                    const serviceId = urlParams.get('id');
                    if (serviceId && config.services) {
                        srvObj = config.services.find(s => s.id === serviceId);
                    } else if (config.services && imgUrl.includes('assets/services/')) {
                        // Fallback if no ID but we are on service page (unlikely)
                        const folder = imgUrl.split('assets/services/')[1].split('/')[0];
                        srvObj = config.services.find(s => s.folder === folder);
                    }
                }
                
                let currentCityId = localStorage.getItem('nri_selected_city') || (config.cities ? config.cities.default : '');
                let cityObj = (config.cities && config.cities.locations) ? config.cities.locations.find(c => c.id === currentCityId) : null;
                let cityName = cityObj ? cityObj.name : '';
                
                let baseWaMsg = '';
                let baseBookMsg = '';
                
                if (srvObj) {
                    // Service context
                    if (srvObj.whatsappMessage) {
                        baseWaMsg = srvObj.whatsappMessage.replace(/\{city\}/g, cityName ? ` in ${cityName}` : '');
                    } else {
                        baseWaMsg = `Hi, I'm interested in your ${srvObj.title} Decoration setups`;
                        if (cityName) baseWaMsg += ` in ${cityName}`;
                        baseWaMsg += `. I would like to know more about the available setups and pricing.`;
                    }
                    
                    if (srvObj.bookNowMessage) {
                        baseBookMsg = srvObj.bookNowMessage.replace(/\{city\}/g, cityName ? ` in ${cityName}` : '');
                    } else {
                        baseBookMsg = `Hi, I would like to book a ${srvObj.title} Decoration setup`;
                        if (cityName) baseBookMsg += ` in ${cityName}`;
                        baseBookMsg += `. Please share the availability and details.`;
                    }
                } else {
                    // Gallery context
                    baseWaMsg = `Hi, I'm interested in your event decoration collection`;
                    if (cityName) baseWaMsg += ` in ${cityName}`;
                    baseWaMsg += `. I'd like to know more about the available setups and pricing.`;
                    
                    baseBookMsg = `Hi, I would like to book an event decoration setup from your collection`;
                    if (cityName) baseBookMsg += ` in ${cityName}`;
                    baseBookMsg += `. Please share the available options and details.`;
                }
                
                if (waBtn) {
                    waBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(baseWaMsg)}`;
                    waBtn.onclick = null;
                }
                if (bookBtn) {
                    bookBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(baseBookMsg)}`;
                    bookBtn.onclick = null;
                }
            }
        }, 50);
    };
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (images.length === 0) return;
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1;
            updateLightboxImage();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (images.length === 0) return;
            currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0;
            updateLightboxImage();
        });
    }
    
    // Keyboard navigation (needs to handle global document, but avoid multiple listeners)
    // To avoid multiple listeners, we bind to lightbox directly with tabindex?
    // Better: use a named function and add/remove from document, or just check if lightbox is active
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
        if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });
    
    // Mobile Swipe Gestures
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            if (nextBtn) nextBtn.click();
        }
        if (touchEndX > touchStartX + 50) {
            if (prevBtn) prevBtn.click();
        }
    }
};

function initPreviewGallery() {
    const grid = document.querySelector('.gallery-grid');
    if (!grid) return;
    
    // Check if we are on the homepage
    if (!document.querySelector('.hero-title')) return; // A basic check, or just rely on the grid
    
    // Actually we can just override the hardcoded grid with dynamic loading
    window.getGalleryImages(function(loadedImages) {
        if (loadedImages.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary); background: var(--bg-card); border-radius: 12px;">More decorations coming soon!</div>`;
            return;
        }
        
        let previewCount = (typeof config !== 'undefined' && config.gallery && config.gallery.homepagePreviewCount) ? config.gallery.homepagePreviewCount : 10;
        let previewImages = loadedImages.slice(0, previewCount);
        
        let html = '';
        const businessName = (typeof config !== 'undefined' && config.businessName) ? config.businessName : 'Gallery';
        previewImages.forEach((item, idx) => {
            html += `
                <div class="gallery-item fade-on-scroll" data-index="${idx}" style="cursor: pointer;">
                    <img src="${item.src}" alt="${businessName} Decoration ${item.index}" loading="lazy">
                </div>
            `;
        });
        
        grid.innerHTML = html;
        if (typeof initImageLoading === "function") initImageLoading();
        
        // Observe newly added elements
        if (window.scrollObserver) {
            grid.querySelectorAll('.fade-on-scroll').forEach(el => {
                window.scrollObserver.observe(el);
            });
        }
        
        // Initialize the shared lightbox for the homepage gallery
        if (typeof window.initSharedLightbox === 'function') {
            window.initSharedLightbox(loadedImages.map(img => img.src), '.gallery-grid', '.gallery-item');
        }

    });
}


function initScrollAnimations() {
    // Add fade-on-scroll class to sections and grid items
    const elementsToAnimate = document.querySelectorAll('section:not(.hero), .service-card, .feature-item, .gallery-item');
    elementsToAnimate.forEach(el => {
        if (!el.classList.contains('fade-on-scroll')) {
            el.classList.add('fade-on-scroll');
        }
    });

    window.scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.fade-on-scroll').forEach(el => {
        window.scrollObserver.observe(el);
        
        // Ensure immediate visibility check for elements already in viewport
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('is-visible');
        }
    });
}

function initImageLoading() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('is-loaded');
            if (img.parentElement && img.parentElement.classList.contains('skeleton-card')) {
                setTimeout(() => {
                    if (img.parentElement) img.parentElement.classList.remove('skeleton-card');
                }, 600);
            }
        } else {
            img.addEventListener('load', () => {
                img.classList.add('is-loaded');
                if (img.parentElement && img.parentElement.classList.contains('skeleton-card')) {
                    setTimeout(() => {
                        if (img.parentElement) img.parentElement.classList.remove('skeleton-card');
                    }, 600);
                }
            });
        }

        img.addEventListener('error', function() {
            if (this.parentElement && this.parentElement.classList.contains('skeleton-card')) {
                this.parentElement.classList.remove('skeleton-card');
            }
            
            // Replace with a clean placeholder
            const placeholder = document.createElement('div');
            placeholder.className = 'img-placeholder';
            placeholder.innerHTML = '<span>Image Unavailable</span>';
            
            // Maintain dimensions/classes if possible
            if(this.parentElement && !this.parentElement.classList.contains('img-placeholder')) {
                this.replaceWith(placeholder);
            }
        });
    });
}

function initServices() {
    if (typeof config === 'undefined' || !config.services) return;

    // 1. Populate Home Page Services Grid
    const servicesGrid = document.getElementById('services-grid-container');
    if (servicesGrid) {
        let gridHtml = '';
        
        // Set dynamic mobile columns based on config
        let mobileCols = 2; // Default
        if (config.serviceCards && config.serviceCards.mobileColumns !== undefined) {
            const configuredCols = parseInt(config.serviceCards.mobileColumns, 10);
            if (configuredCols === 1 || configuredCols === 2) {
                mobileCols = configuredCols;
            }
        }
        servicesGrid.style.setProperty('--mobile-cols', mobileCols);

        config.services.forEach(service => {
            const altText = service.imageAlt || service.title;
            
            let descHtml = '';
            if (config.serviceCards && config.serviceCards.showDescription && service.description) {
                descHtml = `<p class="service-card-desc">${service.description}</p>`;
            }

            gridHtml += `
                <a href="service.html?id=${service.id}" class="service-card">
                    <div class="service-img-wrapper">
                        <img src="assets/services/${service.folder}/cover.webp" alt="${altText}" class="service-img" loading="lazy">
                    </div>
                    <div class="service-content">
                        <h3 class="service-title">${service.title}</h3>
                        ${descHtml}
                        <div class="service-action">View Service &rarr;</div>
                    </div>
                </a>
            `;
        });
        servicesGrid.innerHTML = gridHtml;
    }

    // 2. Populate Footer Services Links
    const footerServicesList = document.getElementById('footer-services-list');
    if (footerServicesList) {
        let footerHtml = '';
        config.services.forEach(service => {
            footerHtml += `<li><a href="service.html?id=${service.id}">${service.title} ${service.highlight || ''}</a></li>`;
        });
        footerHtml += `<li><a href="index.html#services">& More</a></li>`;
        footerServicesList.innerHTML = footerHtml;
    }
}

function initPageTransitions() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Trigger in-animation on load
    document.body.classList.add('page-transitioning-in');
    setTimeout(() => {
        document.body.classList.remove('page-transitioning-in');
    }, 250);

    // Handle link clicks
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;
        
        const href = link.getAttribute('href');
        if (!href) return;
        
        // Ignore external links, mailto, tel, new tabs
        if (link.target === '_blank') return;
        if (href.startsWith('http') && !link.href.includes(window.location.host)) return;
        if (href.startsWith('mailto:') || href.startsWith('tel:')) return;
        
        // Ignore lightbox or other special links
        if (link.classList.contains('lightbox-close') || link.classList.contains('b-whatsapp-href') || link.classList.contains('b-phone-href')) return;
        
        if (href === '#') {
            return; // Let other handlers deal with it
        }
        
        const currentUrl = new URL(window.location.href);
        const targetUrl = new URL(link.href, window.location.href);
        
        // If it's a hash link on the exact same page
        if (currentUrl.pathname === targetUrl.pathname && currentUrl.search === targetUrl.search) {
            if (targetUrl.hash) return; // Allow smooth scroll
        }
        
        // Different page or query params - trigger transition
        e.preventDefault();
        
        document.body.classList.add('page-transitioning-out');
        
        setTimeout(() => {
            window.location.href = link.href;
        }, 200);
    });

    // Handle back/forward navigation (bfcache)
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) {
            document.body.classList.remove('page-transitioning-out');
            document.body.classList.add('page-transitioning-in');
            setTimeout(() => {
                document.body.classList.remove('page-transitioning-in');
            }, 250);
        }
    });
}

function initSmartNavbar() {
    const header = document.querySelector('.header');
    if (!header) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lastScrollY = window.scrollY;
    let isHidden = false;
    // The point at which the navbar should start hiding (e.g., 80px)
    const threshold = 80;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Ignore rubber-band scrolling (iOS)
        if (currentScrollY < 0) return;
        
        // Calculate scroll difference
        const diff = currentScrollY - lastScrollY;
        
        // Return to top -> permanently visible
        if (currentScrollY <= threshold) {
            if (isHidden) {
                header.classList.remove('header--hidden');
                isHidden = false;
            }
        } else {
            // Downward scroll
            if (diff > 15 && !isHidden) { // Threshold for diff to avoid tiny movements
                header.classList.add('header--hidden');
                isHidden = true;
            }
            // Upward scroll
            else if (diff < -15 && isHidden) {
                header.classList.remove('header--hidden');
                isHidden = false;
            }
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });
}

function populateNavigationAndContent() {
    if (typeof config === 'undefined') return;

    // Process Navigation Config
    if (config.navigation && config.navigation.links) {
        let navHtml = '';
        let quickLinksHtml = '';
        
        const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
        
        config.navigation.links.forEach(link => {
            let href = link.href;
            if (isHomePage && href.startsWith('index.html#')) {
                href = href.substring(10);
            }
            
            let isActive = '';
            if (isHomePage && link.href === 'index.html') {
                isActive = 'class="active"';
            } else if (!isHomePage && window.location.pathname.endsWith(link.href)) {
                isActive = 'class="active"';
            }
            
            navHtml += `<a href="${href}" ${isActive}>${link.label}</a>`;
            quickLinksHtml += `<li><a href="${href}">${link.label}</a></li>`;
        });
        
        document.querySelectorAll('.nav-links').forEach(el => {
            el.innerHTML = navHtml;
        });
        
        const quickLinksList = document.getElementById('footer-quick-links');
        if (quickLinksList) {
            let showQuickLinks = true; // safe fallback
            if (typeof config !== 'undefined' && config.footer && config.footer.showQuickLinks !== undefined) {
                showQuickLinks = config.footer.showQuickLinks;
            }

            if (!showQuickLinks) {
                const parentCol = quickLinksList.closest('.footer-links-col');
                if (parentCol) {
                    parentCol.style.display = 'none';
                }
            } else {
                quickLinksList.innerHTML = quickLinksHtml;
            }
        }
    }


    // Process Homepage Section Descriptions
    if (config.sections) {
        // Services
        if (config.sections.services) {
            const srvSection = document.getElementById('services');
            if (srvSection) {
                const tit = srvSection.querySelector('.section-title');
                if (tit) {
                    let desc = srvSection.querySelector('.section-desc');
                    if (config.sections.services.showDescription && config.sections.services.description) {
                        if (!desc) {
                            desc = document.createElement('p');
                            desc.className = 'section-desc';
                            tit.insertAdjacentElement('afterend', desc);
                        }
                        desc.innerHTML = config.sections.services.description;
                        desc.style.display = 'block';
                        tit.classList.add('has-desc');
                    } else {
                        if (desc) desc.style.display = 'none';
                        tit.classList.remove('has-desc');
                    }
                }
            }
        }
        
        // Gallery
        if (config.sections.gallery) {
            const galSection = document.getElementById('gallery');
            if (galSection) {
                const tit = galSection.querySelector('.section-title');
                if (tit) {
                    let desc = galSection.querySelector('.section-desc');
                    if (config.sections.gallery.showDescription && config.sections.gallery.description) {
                        if (!desc) {
                            desc = document.createElement('p');
                            desc.className = 'section-desc';
                            tit.insertAdjacentElement('afterend', desc);
                        }
                        desc.innerHTML = config.sections.gallery.description;
                        desc.style.display = 'block';
                        tit.classList.add('has-desc');
                    } else {
                        if (desc) desc.style.display = 'none';
                        tit.classList.remove('has-desc');
                    }
                }
            }
        }
    }
    // Process Homepage Content
    if (config.content) {
        // Hero Section (Restrict to homepage hero only)
        if (config.content.hero) {
            const heroSection = document.querySelector('section.hero:not(.page-hero)');
            if (heroSection) {
                const heroTitle = heroSection.querySelector('.hero-title');
                const heroSubtitle = heroSection.querySelector('.hero-subtitle');
                const heroDesc = heroSection.querySelector('.hero-desc');
                const heroPrimaryBtn = heroSection.querySelector('.hero-actions .btn-primary');
                const heroSecondaryBtn = heroSection.querySelector('.hero-actions .btn-outline');
                
                if (heroTitle && config.content.hero.title) heroTitle.innerHTML = config.content.hero.title;
                if (heroSubtitle && config.content.hero.subtitle) heroSubtitle.innerHTML = config.content.hero.subtitle;
                if (heroDesc && config.content.hero.description) heroDesc.innerHTML = config.content.hero.description;
                if (heroPrimaryBtn && config.content.hero.primaryCta) heroPrimaryBtn.textContent = config.content.hero.primaryCta;
                if (heroSecondaryBtn && config.content.hero.secondaryCta) {
                    const iconHtml = heroSecondaryBtn.innerHTML.match(/<span class="play-icon">.*<\/span>/);
                    heroSecondaryBtn.innerHTML = config.content.hero.secondaryCta + (iconHtml ? ' ' + iconHtml[0] : '');
                }
            }
        }
        
        // Services Section
        if (config.content.services) {
            const srvSection = document.getElementById('services');
            if (srvSection) {
                const sub = srvSection.querySelector('.section-subtitle');
                const tit = srvSection.querySelector('.section-title');
                if (sub && config.content.services.subtitle) sub.innerHTML = config.content.services.subtitle;
                if (tit && config.content.services.title) tit.innerHTML = config.content.services.title;
            }
        }
        
        // Gallery Section
        if (config.content.gallery) {
            const galSection = document.getElementById('gallery');
            if (galSection) {
                const sub = galSection.querySelector('.section-subtitle');
                const tit = galSection.querySelector('.section-title');
                if (sub && config.content.gallery.subtitle) sub.innerHTML = config.content.gallery.subtitle;
                if (tit && config.content.gallery.title) tit.innerHTML = config.content.gallery.title;
            }
        }

        // Why Choose Us Section
        if (config.content.whyChooseUs) {
            const wcuSection = document.getElementById('why-choose-us');
            if (wcuSection) {
                const sub = wcuSection.querySelector('.section-subtitle');
                const tit = wcuSection.querySelector('.section-title');
                if (sub && config.content.whyChooseUs.subtitle) sub.innerHTML = config.content.whyChooseUs.subtitle;
                if (tit && config.content.whyChooseUs.title) tit.innerHTML = config.content.whyChooseUs.title;
                
                if (config.content.whyChooseUs.features) {
                    const featuresGrid = wcuSection.querySelector('.features-grid');
                    if (featuresGrid) {
                        let fHtml = '';
                        config.content.whyChooseUs.features.forEach(f => {
                            fHtml += `
                                <div class="feature-item fade-on-scroll">
                                    <div class="feature-icon"><i data-lucide="${f.icon}" width="24" height="24"></i></div>
                                    <h3>${f.title}</h3>
                                    <p>${f.description}</p>
                                </div>
                            `;
                        });
                        featuresGrid.innerHTML = fHtml;
                    }
                }
            }
        }

        // FAQ Section
        if (config.content.faq) {
            const faqSection = document.getElementById('faq');
            if (faqSection) {
                const sub = faqSection.querySelector('.section-subtitle');
                const tit = faqSection.querySelector('.section-title');
                if (sub && config.content.faq.subtitle) sub.innerHTML = config.content.faq.subtitle;
                if (tit && config.content.faq.title) tit.innerHTML = config.content.faq.title;
                
                if (config.content.faq.items) {
                    const faqGrid = faqSection.querySelector('.faq-grid');
                    if (faqGrid) {
                        let faqHtml = '';
                        config.content.faq.items.forEach(item => {
                            faqHtml += `
                                <div class="faq-item">
                                    <div class="faq-question">${item.question} <i data-lucide="chevron-down"></i></div>
                                    <div class="faq-answer">
                                        <p>${item.answer}</p>
                                    </div>
                                </div>
                            `;
                        
    // --- City Selector ---
    function initCitySelector() {
        if (typeof config === 'undefined' || !config.cities) return;
        
        const selectors = document.querySelectorAll('#city-selector');
        if (selectors.length === 0) return;
        
        let currentCityId = localStorage.getItem('nri_selected_city') || config.cities.default;
        
        selectors.forEach(selector => {
            selector.innerHTML = '';
            config.cities.locations.forEach(city => {
                const option = document.createElement('option');
                option.value = city.id;
                option.textContent = city.name;
                if (city.id === currentCityId) option.selected = true;
                selector.appendChild(option);
            });
            
            selector.addEventListener('change', (e) => {
                localStorage.setItem('nri_selected_city', e.target.value);
                window.location.reload();
            });
        });
        
        // Update Hero based on city
        const cityObj = config.cities.locations.find(c => c.id === currentCityId);
        if (cityObj) {
            const cityDisplayName = cityObj.displayName || cityObj.name;
            
            // Update hero subtitle with exact display name
            document.querySelectorAll('.hero-subtitle').forEach(el => {
                // If it matches the default subtitle from HTML or config, update it
                if (el.textContent.toUpperCase().includes('MAKE EVERY MOMENT SPECIAL') || el.textContent.includes('NRI Events')) {
                    el.textContent = cityDisplayName;
                }
            });
        }
    }
    initCitySelector();

    // --- Mobile Action Bar ---
    function initMobileActionBar() {
        if (typeof config === 'undefined' || !config.contact) return;
        
        // Handle Action Bar Background
        const mobileActionBars = document.querySelectorAll('.mobile-action-bar');
        let bgStyle = 'golden'; // default
        if (config.mobileActionBar && config.mobileActionBar.background) {
            bgStyle = config.mobileActionBar.background;
        }
        
        mobileActionBars.forEach(bar => {
            // Remove any existing bg- classes safely
            const classesToRemove = Array.from(bar.classList).filter(c => c.startsWith('bg-'));
            classesToRemove.forEach(c => bar.classList.remove(c));
            
            bar.classList.add('bg-' + bgStyle);
        });
        
        const callBtns = document.querySelectorAll('.call-action');
        callBtns.forEach(btn => {
            btn.href = `tel:${config.contact.phone.replace(/\D/g, '')}`;
        });
        
        const waNumber = config.contact.whatsapp.replace(/\D/g, '');
        const waBtns = document.querySelectorAll('.whatsapp-action, .book-action');
        waBtns.forEach(btn => {
            let msg = 'Hi, I would like to inquire about your decoration services.';
            if (config.whatsappTemplates && config.whatsappTemplates.generalInquiryMessage) {
                msg = config.whatsappTemplates.generalInquiryMessage;
            }
            // For book action, use booking template
            if (btn.classList.contains('book-action') && config.whatsappTemplates && config.whatsappTemplates.generalBookingMessage) {
                msg = config.whatsappTemplates.generalBookingMessage;
            }
            
            // Clean up template variables for general site actions
            msg = msg.replace(/\n\nImage Link: {{imageRef}}/g, '');
            msg = msg.replace(/{{imageRef}}/g, '');
            
            btn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg.trim())}`;
        });
    }
    initMobileActionBar();
});
                        faqGrid.innerHTML = faqHtml;
                    }
                }
            }
        }
        
        // Contact Section
        if (config.content.contact) {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const sub = contactSection.querySelector('.section-subtitle');
                const tit = contactSection.querySelector('h2');
                const p = contactSection.querySelector('p');
                if (sub && config.content.contact.subtitle) sub.innerHTML = config.content.contact.subtitle;
                if (tit && config.content.contact.title) tit.innerHTML = config.content.contact.title;
                if (p && config.content.contact.description) p.innerHTML = config.content.contact.description;
            }
        }
    }
}
