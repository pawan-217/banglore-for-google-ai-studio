// ==========================================
// NRI EVENTS — WEBSITE CONFIGURATION
// ==========================================
// Single source of truth for reusable website data.
// Keep the structure of this file intact.
// Change values here to customize the website.
// ==========================================

const config = {

    // ------------------------------------------
    // 1. CORE BUSINESS INFORMATION
    // ------------------------------------------
     
business: {
    name: "Magic Balloon Decoration",

    tagline:
        "We create beautiful memories with stunning balloon decorations in Bangalore.",

    description:
        "Balloon and event decoration services in Bangalore for birthdays, baby showers, anniversaries, weddings, engagements, corporate events and special occasions.",

    category: "Event Decoration",

    // Add the Cloudflare Pages URL after deployment.
    // Add the custom domain later.
     url: "https://magicballoondecoration.com"
},



    // ------------------------------------------
    // 2. CONTACT INFORMATION
    // ------------------------------------------
     
contact: {
    phone: "+91 70908 03685",

    whatsapp: "+91 70908 03685",

    email: "magicballoondecoration07@gmail.com"
},



    // ------------------------------------------
    // 2.1 WHATSAPP MESSAGE CONFIGURATION
    // ------------------------------------------
    // Direct WhatsApp click-to-chat.
    // No image attachment.
    // No Web Share API.
    // ------------------------------------------
    whatsappTemplates: {

        inquiryMessage:
            "Hi, I am interested in this {{service}} setup. Please share more details.",

        generalInquiryMessage:
            "Hi, I am interested in this decoration setup. Please share more details.",

        bookingMessage:
            "Hi, I would like to book this {{service}} setup. Please share availability and details.",

        generalBookingMessage:
            "Hi, I would like to book this decoration setup. Please share availability and details."
    },


    // ------------------------------------------
    // 2.5 MOBILE ACTION BAR
    // ------------------------------------------
    mobileActionBar: {
        background: "black"
    },


    // ------------------------------------------
    // 3. SERVICE CARD PRESENTATION
    // ------------------------------------------
    serviceCards: {

        showDescription: true,

        mobileColumns: 2
    },


    // ------------------------------------------
    // 3.5 FOOTER
    // ------------------------------------------
    footer: {

        showQuickLinks: false
    },


    // ------------------------------------------
    // HOMEPAGE SECTION DESCRIPTIONS
    // ------------------------------------------
    sections: {

        services: {

            showDescription: true,

            description:
                "Explore our range of creative balloon and event decoration services, designed for birthdays, celebrations, ceremonies, parties and special occasions."
        },

        gallery: {

            showDescription: true,

            description:
                "Browse through our recent decoration setups and discover ideas for your next celebration."
        }
    },


    // ------------------------------------------
    // CITY CONFIGURATION
    // ------------------------------------------
    // Default city: Jaipur
    // Ahmedabad is a service area, NOT a physical
    // business address.
    // ------------------------------------------
    
cities: {
    default: "bengaluru",

    locations: [
        {
            id: "bengaluru",
            name: "Bengaluru",
            displayName: "Magic Balloon Decoration Bengaluru"
        }
    ]
},



    // ------------------------------------------
    // 4. LOCATION INFORMATION
    // ------------------------------------------
     
location: {
    address: {
        street: "",
        locality: "",
        city: "Bengaluru",
        region: "Karnataka",
        postalCode: "",
        country: "IN"
    },

    displayAddress: "",

    googleMapsLink: "",

    serviceAreas: [
        "Bengaluru"
    ]
},



    // ------------------------------------------
    // 5. BUSINESS HOURS
    // ------------------------------------------
    hours: {

        type: "same-every-day",

        display: "Open 24/7",

        weekly: {

            monday: "Open 24 hours",
            tuesday: "Open 24 hours",
            wednesday: "Open 24 hours",
            thursday: "Open 24 hours",
            friday: "Open 24 hours",
            saturday: "Open 24 hours",
            sunday: "Open 24 hours"
        }
    },


    // ------------------------------------------
    // 6. BRANDING CONFIGURATION
    // ------------------------------------------
    branding: {

        mode: "hybrid",

        logo: "logo.webp",

        logoShape: "circle",

        logoFit: "cover",

        favicon: "favicon.ico",

        faviconPng: "favicon.png",

        appleTouchIcon: "apple-touch-icon.png"
    },


    // ------------------------------------------
    // 7. IMAGES CONFIGURATION
    // ------------------------------------------
    images: {

        hero: "hero.webp",

         
heroAlt:
    "Balloon and event decoration by Magic Balloon Decoration in Bengaluru",

 


        logo: "logo.webp",

         logoAlt:
    "Magic Balloon Decoration logo",

        ogImage: ""
    },


    // ------------------------------------------
    // 8. SOCIAL MEDIA LINKS
    // ------------------------------------------
    socialLinks: {

        facebook: "",

        instagram:
            "",

         whatsapp: "https://wa.me/917090803685",

        youtube: "",

        twitter: "",

        linkedin: "",

        telegram: "",

        pinterest: ""
    },


    // ------------------------------------------
    // 9. THEME CONFIGURATION
    // ------------------------------------------
    theme: {

        name: "dark"
    },


    // ------------------------------------------
    // 10. GALLERY CONFIGURATION
    // ------------------------------------------
    gallery: {

        folder: "assets/gallery/",

        maxImages: 100,

        order: "newest-first",

        homepagePreviewCount: 10
    },


    // ------------------------------------------
    // 11. SEO CONFIGURATION
    // ------------------------------------------
    seo: {

         
siteTitle:
    "Magic Balloon Decoration | Balloon Decorators in Bangalore",

siteDescription:
    "Magic Balloon Decoration offers balloon decoration in Bangalore for birthdays, anniversaries, baby showers, weddings, engagements, room surprises and corporate events.",

defaultTitle:
    "Magic Balloon Decoration | Balloon Decorators in Bangalore",

defaultDescription:
    "Book balloon and event decoration in Bangalore for birthdays, anniversaries, baby showers and special occasions with Magic Balloon Decoration.",


         
keywords: [
    "balloon decoration Bangalore",
    "balloon decoration Bengaluru",
    "balloon decorators in Bangalore",
    "birthday decoration Bangalore",
    "birthday balloon decoration Bangalore",
    "anniversary decoration Bangalore",
    "baby shower decoration Bangalore",
    "room decoration Bangalore",
    "surprise decoration Bangalore",
    "engagement decoration Bangalore",
    "wedding decoration Bangalore",
    "corporate event decoration Bangalore",
    "balloon arches Bangalore",
    "balloon backdrop decoration Bangalore",
    "event decoration Bengaluru"
],


        
author: "Magic Balloon Decoration",


        robots: "index, follow",

        ogImage: "",

        pages: {

            home: {

title:
    "Magic Balloon Decoration | Balloon Decoration in Bangalore",

description:
    "Discover balloon decoration in Bangalore for birthdays, anniversaries, baby showers, weddings, corporate events and special occasions with Magic Balloon Decoration."


                 
            },

            gallery: {

title:
    "Balloon Decoration Gallery | Magic Balloon Decoration",

description:
    "Explore balloon arches, birthday decorations, anniversary setups and event decoration ideas from Magic Balloon Decoration."


                 
            },

            service: {

titleTemplate:
    "{service} | Magic Balloon Decoration Bangalore",

descriptionTemplate:
    "{service} decoration services in Bangalore by Magic Balloon Decoration. Explore decoration ideas and contact us for availability, options and booking."


                 
            }
        }
    },


    // ------------------------------------------
    // 12. SCHEMA CONFIGURATION
    // ------------------------------------------
    schema: {

        type: "LocalBusiness",

        priceRange: "$$",

        serviceType: "Event Decoration",

        additionalTypes: []
    },


    // ------------------------------------------
    // 13. NAVIGATION CONFIGURATION
    // ------------------------------------------
    navigation: {

        links: [

            {
                label: "Home",
                href: "index.html"
            },

            {
                label: "Services",
                href: "index.html#services"
            },

            {
                label: "Gallery",
                href: "gallery.html"
            },

            {
                label: "Why Choose Us",
                href: "index.html#why-choose-us"
            },

            {
                label: "FAQ",
                href: "index.html#faq"
            },

            {
                label: "Contact",
                href: "index.html#contact"
            }
        ]
    },


    // ------------------------------------------
    // 14. CONTENT CONFIGURATION
    // ------------------------------------------
    content: {

        hero: {

            title:
                "We Decorate Your <br><span>Happiness</span>",

            subtitle:
                "Make Every Moment Special",

            description:
                "Premium balloon and event decoration for every occasion you celebrate.",

            primaryCta:
                "Book Now",

            secondaryCta:
                "View Gallery"
        },


        services: {

            title:
                "Our <span>Services</span>",

            subtitle:
                "What We Offer",

            description:
                "Creative balloon and event decoration services for every special occasion."
        },


        gallery: {

            title:
                "Our <span>Work</span>",

            subtitle:
                "Event Gallery",

            description:
                "Take a look at some of our recent balloon and event decoration projects."
        },


        whyChooseUs: {

            title:
                "Why Choose <span>Us</span>",

            subtitle:
                "Our Excellence",

            features: [

                {
                    icon: "star",
                    title: "Premium Quality",
                    description:
                        "We focus on quality materials and carefully planned decoration setups."
                },

                {
                    icon: "clock",
                    title: "Punctual Service",
                    description:
                        "We respect your event schedule and work to complete the setup on time."
                },

                {
                    icon: "palette",
                    title: "Creative Designs",
                    description:
                        "Choose from creative designs or discuss a customized decoration idea for your occasion."
                },

                {
                    icon: "heart-handshake",
                    title: "Professional Service",
                    description:
                        "From planning to setup, we aim to make your decoration experience simple and convenient."
                }
            ]
        },


        faq: {

            title:
                "Frequently Asked <span>Questions</span>",

            subtitle:
                "Got Questions?",

            items: [

                {
                    question:
                        "How far in advance should I book?",

                    answer:
                        "We recommend booking in advance, especially for weekends and popular dates. Last-minute bookings may also be possible depending on availability."
                },

                {
                    question:
                        "Do you provide outdoor decorations?",

                    answer:
                        "Yes. Outdoor decoration requirements can be discussed according to the venue, setup area and event requirements."
                },

                {
                    question:
                        "Can I customize the colors and theme?",

                    answer:
                        "Yes. Decoration colors, themes and design elements can be discussed according to your occasion and preferences."
                },

                {
                    question:
                        "Which cities do you provide services in?",

                     
answer:
    "Magic Balloon Decoration provides balloon and event decoration services across Bengaluru (Bangalore). Contact us to confirm availability for your event location."

                }
            ]
        },


        contact: {

            title:
                "Get In <span>Touch</span>",

            subtitle:
                "Contact Us",

             
description:
    "Ready to make your event special? Contact Magic Balloon Decoration to discuss your decoration requirements, availability and booking in Bangalore."

        }
    },


     // ==========================================
// 14. SERVICES CONFIGURATION
// ==========================================
// Service order is controlled ONLY from here.
// Change the order of these objects to change
// the order of service cards on the website.
// ==========================================

services: [

    // --------------------------------------
    // 1. BIRTHDAY — PRIORITY 1
    // --------------------------------------
    {
        id: "birthday",
        folder: "birthday",
        title: "Birthday",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Birthday Decoration setups in {city}. I would like to know more about the available themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Birthday Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "gift",

        description:
            "Creative balloon decorations for birthdays, with stylish themes and setups for memorable celebrations."
    },


    // --------------------------------------
    // 2. ANNIVERSARY — PRIORITY 2
    // --------------------------------------
    {
        id: "anniversary",
        folder: "anniversary",
        title: "Anniversary",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Anniversary Decoration setups in {city}. I would like to know more about the romantic themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book an Anniversary Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "heart",

        description:
            "Romantic and elegant decorations for anniversaries, special surprises and memorable celebrations."
    },


    // --------------------------------------
    // 3. BABY CELEBRATIONS — PRIORITY 3
    // --------------------------------------
    {
        id: "baby-celebration",
        folder: "baby-celebration",
        title: "Baby Celebrations",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Baby Celebration setups in {city}. I would like to know more about the available themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Baby Celebration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "baby",

        description:
            "Beautiful decorations for baby showers, welcome baby celebrations and other special moments celebrating your little one."
    },


    // --------------------------------------
    // 4. BANQUET STAGE — PRIORITY 4
    // --------------------------------------
    {
        id: "banquet-stage",
        folder: "banquet-stage",
        title: "Banquet",
        highlight: "Stage",

        whatsappMessage:
            "Hi, I'm interested in your Banquet Stage Decoration setups in {city}. I would like to know more about the available designs and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Banquet Stage Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "image",

        description:
            "Elegant stage decoration setups for banquets, weddings, receptions, celebrations and special events."
    },


    // --------------------------------------
    // 5. FLOWER — PRIORITY 5
    // --------------------------------------
    {
        id: "flower",
        folder: "flower",
        title: "Flower",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Flower Decoration setups in {city}. I would like to know more about the available designs and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Flower Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "flower",

        description:
            "Beautiful flower decoration setups for celebrations, ceremonies, stages, entrances and special occasions."
    },


    // --------------------------------------
    // 6. BRIDE TO BE
    // --------------------------------------
    {
        id: "bride-to-be",
        folder: "bride-to-be",
        title: "Bride To Be",
        highlight: "Celebration",

        whatsappMessage:
            "Hi, I'm interested in your Bride To Be celebration setups in {city}. I would like to know more about the themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Bride To Be celebration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "star",

        description:
            "Elegant decoration setups for bride-to-be celebrations, bridal parties and special pre-wedding moments."
    },


    // --------------------------------------
    // 7. CORPORATE
    // --------------------------------------
    {
        id: "corporate",
        folder: "corporate",
        title: "Corporate",
        highlight: "Events",

        whatsappMessage:
            "Hi, I'm interested in your Corporate Event Decoration setups in {city}. I would like to know more about the available themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Corporate Event Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "briefcase",

        description:
            "Professional decoration for corporate celebrations, office events, launches, parties and special occasions."
    },


    // --------------------------------------
    // 8. CAR BOOT
    // --------------------------------------
    {
        id: "car-boot",
        folder: "car-boot",
        title: "Car Boot",
        highlight: "Surprise",

        whatsappMessage:
            "Hi, I'm interested in your Car Boot Surprise setups in {city}. I would like to know more about the available themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Car Boot Surprise setup in {city}. Please share the available options, pricing, and availability.",

        icon: "truck",

        description:
            "Creative car boot decorations for surprises, proposals, birthdays, anniversaries and special occasions."
    },


    // --------------------------------------
    // 9. KIDS ACTIVITIES
    // --------------------------------------
    {
        id: "kids-activities",
        folder: "kids-activities",
        title: "Kids Activities",
        highlight: "",

        whatsappMessage:
            "Hi, I'm interested in your Kids Activities setups in {city}. I would like to know more about the available options and pricing.",

        bookNowMessage:
            "Hi, I would like to book Kids Activities in {city}. Please share the available options, pricing, and availability.",

        icon: "smile",

        description:
            "Fun and engaging activity setups designed to make children's celebrations exciting and memorable."
    },


    // --------------------------------------
    // 10. NAMING CEREMONY
    // --------------------------------------
    {
        id: "naming-ceremony",
        folder: "naming-ceremony",
        title: "Naming Ceremony",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Naming Ceremony Decoration setups in {city}. I would like to know more about the themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Naming Ceremony Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "baby",

        description:
            "Elegant balloon and event decorations for naming ceremonies and beautiful family celebrations."
    },


    // --------------------------------------
    // 11. CREATIVE RING
    // --------------------------------------
    {
        id: "ring-decoration",
        folder: "ring-decoration",
        title: "Creative Ring",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Creative Ring Decoration setups in {city}. I would like to know more about the designs, themes, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Creative Ring Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "circle",

        description:
            "Beautiful ring decoration setups for engagements, proposals, romantic celebrations and special moments."
    },


    // --------------------------------------
    // 12. PREMIUM U-SHAPE
    // --------------------------------------
    {
        id: "u-shape",
        folder: "u-shape",
        title: "Premium",
        highlight: "U-Shape",

        whatsappMessage:
            "Hi, I'm interested in your Premium U-Shape Decoration setups in {city}. I would like to know more about the available designs and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Premium U-Shape Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "layout",

        description:
            "Stylish U-shape balloon decoration setups designed for elegant backgrounds, celebrations and special events."
    },


    // --------------------------------------
    // 13. ROOM
    // --------------------------------------
    {
        id: "room-decoration",
        folder: "room-decoration",
        title: "Room",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I'm interested in your Room Decoration setups in {city}. I would like to know more about the available themes, designs, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Room Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "home",

        description:
            "Beautiful room decorations for birthdays, anniversaries, surprises, proposals and romantic celebrations."
    },


    // --------------------------------------
    // 14. CUSTOM — ALWAYS LAST
    // --------------------------------------
    {
        id: "custom",
        folder: "custom",
        title: "Custom",
        highlight: "Decoration",

        whatsappMessage:
            "Hi, I have a custom decoration requirement in {city}. I would like to discuss my idea, available options, and pricing.",

        bookNowMessage:
            "Hi, I would like to book a Custom Decoration setup in {city}. Please share the available options, pricing, and availability.",

        icon: "palette",

        description:
            "Have a special idea in mind? Tell us what you need and we can discuss a customized decoration setup for your occasion."
    }

]
};


// ==========================================
// BACKWARD COMPATIBILITY LAYER
// ==========================================
// IMPORTANT:
// The existing website JavaScript uses these
// legacy top-level properties.
// DO NOT REMOVE THESE MAPPINGS.
// ==========================================

config.businessName = config.business.name;

config.tagline = config.business.tagline;

config.phone = config.contact.phone;

config.whatsapp = config.contact.whatsapp;

config.email = config.contact.email;

config.address = config.location.displayAddress;

config.googleMapsLink = config.location.googleMapsLink;

config.businessHours = config.hours.display;

config.serviceArea = config.location.serviceAreas.join(", ");

config.copyright =
    `© 2026 ${config.business.name}. All Rights Reserved.`;

config.websiteUrl = config.business.url;


// ------------------------------------------
// Theme compatibility
// ------------------------------------------
config.theme = config.theme.name;


// ==========================================
// GLOBAL CONFIGURATION
// ==========================================

window.config = config;
