import project1 from '../../../assets/Cover.png'
import project2 from '../../../assets/Mobile UI Kit_ Ecommerce (Community) (Copy).png'
import project3 from '../../../assets/Blue Gradient Linktree Background.png'
import project4 from '../../../assets/Figue.io - Typing Animation in Chat.png'
import project5 from '../../../assets/second shot v2.png';
import project6 from '../../../assets/sqlite_project.png';
import project7 from '../../../assets/Dark Blossom.png';
import project8 from '../../../assets/photopia_cover.png';
import project9 from '../../../assets/Frame 34.png';
import project10 from '../../../assets/Desktop - 2.png';
import project11 from '../../../assets/Screenshot 2026-04-21 021157.png';
import project12 from '../../../assets/coffe_app_cover.png';
import project13 from '../../../assets/djrana_cover.png';
import turfplayCover from '../../../assets/Frame 9361 (1).png';
import netroFieldMember from '../../../assets/netro/field-member-registration.webp';
import netroFieldDayEnd from '../../../assets/netro/field-day-end.webp';
import netroAdminSavings from '../../../assets/netro/admin-savings-scheme.webp';
import netroAdminPermissions from '../../../assets/netro/admin-permissions.webp';
import areisHost from '../../../assets/areis/host-live.webp';
import areisMiniPlayer from '../../../assets/areis/mini-player.webp';
import areisTradeVoting from '../../../assets/areis/trade-voting.webp';
import areisCheckout from '../../../assets/areis/checkout.webp';

export const projects = [
    {
        slug: "areis",
        accent: "#b8a5ff",
        posterColor: "#211a37",
        title: "AREIS — Live Auctions & Card Trading",
        category: "Live Streaming / Marketplace",
        role: "Flutter development",
        platform: "iOS",
        featured: true,
        appStore: "https://apps.apple.com/uz/app/areis-llc/id6807249678",
        desc: "An iOS marketplace where collectors watch live shows, bid on cards, and trade with each other.",
        longDesc: "AREIS brings card auctions and trading into a Flutter app for iPhone and iPad. Sellers host live shows, while viewers watch, chat, and bid. A floating mini player keeps the show visible as viewers browse the marketplace.",
        mockupCover: [areisHost, areisMiniPlayer],
        storeArtwork: true,
        tech: ["Flutter", "Dart", "Agora RTC", "Socket.IO", "Stripe", "Firebase"],
        caseStudy: {
            heading: "From live show to checkout",
            challenge: "Viewers need to follow the stream, see the current bid, and browse listings without losing track of the auction.",
            approachTitle: "Video and auction updates",
            approach: "The Flutter app uses Agora for live video and Socket.IO for auction and chat updates. Viewers can keep the show in a floating player while browsing, then complete a purchase through Stripe checkout.",
            galleryTitle: "App Store screenshots",
            gallery: [
                {
                    screenshots: [
                        { title: "Host a live show", image: areisHost, caption: "Start an auction and manage items from the host view." },
                        { title: "Floating mini player", image: areisMiniPlayer, caption: "Keep watching while browsing the marketplace." },
                        { title: "Trade voting", image: areisTradeVoting, caption: "Compare cards in a proposed trade and vote on the offer." },
                        { title: "Checkout", image: areisCheckout, caption: "Review the order, shipping, and payment before confirming." },
                    ],
                },
            ],
        },
        features: [
            "Live auctions: Hosts can start a show and take bids while viewers watch and chat.",
            "Floating mini player: Keep the broadcast visible while navigating the app.",
            "Card trading: Propose swaps and vote on community trades.",
            "Stripe checkout: Review the order and delivery details before paying.",
        ],
    },
    {
        slug: "netro-ngo",
        accent: "#63c8a5",
        posterColor: "#dce7de",
        title: "Netro NGO — Microfinance Management",
        category: "Fintech / NGO Operations",
        role: "Flutter & FastAPI development",
        platform: "Android",
        featured: true,
        desc: "Two Flutter apps and a FastAPI backend for field collections and branch operations.",
        longDesc: "Built for a Bangladeshi client, Netro NGO pairs two Bangla-first Flutter apps with a FastAPI backend. Field officers record loan repayments and savings deposits during visits. Branch staff use the admin app to review collections, approve requests, and reconcile cash.",
        mockupCover: [netroAdminSavings, netroFieldDayEnd],
        tech: ["Flutter", "Dart", "Python", "FastAPI", "PostgreSQL"],
        caseStudy: {
            heading: "From field collection to branch reconciliation",
            challenge: "Field officers need to record payments during visits, even when connectivity drops. Branch staff need those records to review collections, check cash handovers, and follow up on overdue installments.",
            approachTitle: "The FastAPI backend",
            approach: "I built a shared REST API in Python with FastAPI and PostgreSQL. The field app queues collections on the device and submits them when it reconnects. Separate routes and permissions let branch staff review those records, approve cash handovers, and run reports.",
            gallery: [
                {
                    app: "Field Officer App",
                    screenshots: [
                        {
                            title: "Member registration",
                            image: netroFieldMember,
                            caption: "Register a member and submit the record for branch approval.",
                        },
                        {
                            title: "Day-end cash count",
                            image: netroFieldDayEnd,
                            caption: "Count cash by denomination before handing it over to the branch.",
                        },
                    ],
                },
                {
                    app: "Admin App",
                    screenshots: [
                        {
                            title: "Savings schemes",
                            image: netroAdminSavings,
                            caption: "Set the deposit schedule, minimum contribution, and term.",
                        },
                        {
                            title: "Roles and permissions",
                            image: netroAdminPermissions,
                            caption: "Choose which staff can manage records and approve cash handovers.",
                        },
                    ],
                },
            ],
        },
        features: [
            "Member and group management: Organize member records, savings groups, branches, and field assignments.",
            "Loan and savings workflows: Review applications, track installment schedules, and record savings deposits and withdrawals.",
            "Field collection and sync: Capture repayments during visits and synchronize pending entries when the device reconnects.",
            "Branch accounting and reports: Review cash handovers, daily collections, disbursements, and overdue loans.",
        ],
    },
    {
        slug: "beancraft-coffee",
        accent: "#c8834a",
        title: "BeanCraft Coffee App",
        category: "Mobile App",
        featured: true,
        desc: "A premium coffee ordering and delivery application featuring custom brew settings, scheduled pickup, and integrated loyalty rewards.",
        longDesc: "BeanCraft is a highly polished mobile application designed for coffee enthusiasts. It allows users to search for premium coffee blends, customize drinks (milk preferences, sweetness, extra espresso shots), schedule pick-up times to avoid queues, and track delivery routes in real time.",
        img: project12,
        tech: ["Flutter", "Provider", "Node.js", "AWS", "Stripe"],
        features: [
            "Interactive beverage customization engine",
            "Scheduled pick-up queue management system",
            "Loyalty rewards stamp card and point dashboard",
            "Secured quick checkout integration via Stripe"
        ],
        live: "#",
    },
    {
        slug: "pokemon-scanner",
        accent: "#f4c430",
        title: "Pokémon Card Scanner",
        category: "AI & Collector Tool",
        featured: true,
        desc: "Advanced AI-powered scanner that identifies Pokémon cards instantly and tracks real-time market values, collection trends, and price history.",
        longDesc: "An AI-powered scanner designed for Pokémon card collectors. The application uses advanced computer vision to instantly identify cards, check real-time market valuations across multiple platforms, and catalog collections with interactive historical charts.",
        img: project9,
        tech: ["Flutter", "AI / ML", "Rest API", "Socket", "Push Notification"],
        features: [
            "Real-time AI camera detection for instant card scanning",
            "Integration with TCGPlayer API for up-to-date pricing",
            "Historical valuation charts to track collection worth over time",
            "Wishlist and deck-building management tools"
        ],
        live: "#",
    },
    {
        slug: "djarna-marketplace",
        accent: "#d9a441",
        title: "Djarna — Multi-Vendor Marketplace",
        category: "E-Commerce / Mobile App",
        featured: true,
        isLive: true,
        desc: "An enterprise-grade multi-vendor marketplace connecting buyers and sellers across West Africa with real-time chat, PayDunya mobile payments, dispute resolution, and Shorebird OTA updates.",
        longDesc: "Djarna is a full-featured, cross-platform marketplace mobile application built with Flutter that empowers users to seamlessly discover, buy, and sell products. Inspired by modern classified and e-commerce platforms, it features a dual-role user architecture (Buyer & Seller), live 1-on-1 WebSocket chat (Socket.io), product boosting with integrated West African mobile wallets (Orange Money, Wave, Free Money via PayDunya), automated dispute resolution workflows with client-side compressed media uploads, and Shorebird Over-The-Air (OTA) code push for zero-downtime hotfixes.",
        img: project13,
        tech: [
            "Flutter",
            "Dart",
            "Provider",
            "REST API",
            "Socket.io",
            "PayDunya",
            "Shorebird OTA",
            "Firebase FCM",
            "GetStorage"
        ],
        features: [
            "Dual-Role Ecosystem: Seamless switching between buyer and seller modes within a single account",
            "Real-Time In-App Messaging: Low-latency 1-on-1 WebSocket chat directly linked to product listings with unread badges",
            "Product Boosting & Monetization: Integrated PayDunya mobile money payments (Orange Money, Wave, Free Money)",
            "Order & Dispute Management: Full order lifecycle tracking with evidence-backed dispute workflows and compressed image uploads",
            "Push Notifications & Deep Linking: Multi-state FCM alerts with deep links routing directly to specific products and chats",
            "Zero-Downtime Shorebird OTA: Instant production bug fixes and UI updates without App Store / Play Store delays",
            "Multilingual Support (i18n): Native internationalization support for French (fr) and English (en)"
        ],
        live: "https://play.google.com/store/apps/details?id=com.mohamed.djarna&pcampaignid=web_share",
        appStore: "https://apps.apple.com/pk/app/djarna/id6787214492",
        playStore: "https://play.google.com/store/apps/details?id=com.mohamed.djarna&pcampaignid=web_share",
    },
    {
        slug: "turfplay-app",
        accent: "#2fbf5b",
        title: "TurfPlay — On-Demand Sports Turf Booking SaaS",
        category: "SaaS Platform / Mobile App",
        featured: true,
        isLive: true,
        desc: "A Flutter app for booking sports venues, with a dashboard for venue owners.",
        longDesc: "I built TurfPlay to let players find nearby football, cricket, and badminton venues, check availability, and book and pay from their phones. Venue owners can manage their schedules, record walk-ins, and track booking revenue.",
        img: turfplayCover,
        tech: [
            "Flutter",
            "Dart",
            "GetX",
            "REST API",
            "Firebase",
            "Payment Gateway",
            "Google Maps API",
            "Cloud Functions"
        ],
        features: [
            "Live availability: Players see available time slots and the app locks a slot during booking.",
            "Geo-Location Discovery: Interactive Google Maps integration with radius-based search and filter by sport & amenities",
            "Secure Payment Gateway: Instant online checkout with digital invoice generation and SMS/App notification alerts",
            "Multi-Sport Venue Support: Customizable time-slot matrices for Football 5-a-side/7-a-side, Cricket turfs, and Badminton courts",
            "Venue dashboard: Track revenue, check peak booking hours, and record walk-ins."
        ],
        live: "https://play.google.com/store/apps/details?id=com.turfplay.app&hl=en",
        playStore: "https://play.google.com/store/apps/details?id=com.turfplay.app&hl=en",
    },
    {
        slug: "event-discovery",
        accent: "#e8457c",
        title: "Gathering — Event Discovery & Social",
        category: "Mobile App / Social",
        featured: true,
        isLive: true,
        desc: "A feature-rich social event discovery app with real-time maps, ticket reservations, category filtering, and social engagement tools. Live on Google Play.",
        longDesc: "Gathering is a feature-rich event planning and discovery application built with Flutter. It helps users find nearby concerts, meetups, parties, and workshops using an interactive map, and features tools for seamless ticket reservation, digital check-ins, and event hosting.",
        img: project7,
        tech: ["Flutter", "Dart", "Google Maps", "Firebase", "REST API"],
        features: [
            "Interactive Google Maps implementation with custom event markers",
            "Real-time ticket registration and digital check-ins via QR codes",
            "Personalized recommendations based on user interests and location",
            "Social engagement features including event comments, RSVPs, and sharing"
        ],
        live: "https://play.google.com/store/apps/details?id=com.gathering.social&pcampaignid=web_share",
        playStore: "https://play.google.com/store/apps/details?id=com.gathering.social&pcampaignid=web_share",
    },
    {
        slug: "photopia-marketplace",
        accent: "#7c5cff",
        title: "Photopia - Moment Marketplace",
        category: "Platform",
        desc: "A dedicated marketplace for photographers to showcase and sell their captured moments.",
        longDesc: "A robust marketplace app dedicated to professional and amateur photographers. Creators can host portfolios, set pricing tiers, and sell digital downloads securely with automated payment handling.",
        img: project8,
        tech: ["Flutter", "Firebase", "Stripe"],
        features: [
            "Instant digital delivery with automated watermarking",
            "Secure online payments powered by Stripe",
            "Flexible licensing options for commercial and personal usage",
            "Curated explorer feed featuring top-rated photographers"
        ],
        live: "#",
    },
    {
        slug: "clipframe-scheduler",
        accent: "#ff4d1c",
        title: "ClipFrame - Social Scheduler",
        category: "Social Media / Utility",
        desc: "Advanced social media management app for scheduling posts, reels, and stories. Features built-in photo/video editing powered by FFmpeg.",
        longDesc: "A social media tool that lets creators draft, edit, and schedule video content. Leveraging FFmpeg directly on the client, users can apply filters and render short clips before automated publishing.",
        img: project11,
        tech: ["Flutter", "FFmpeg", "GetX", "Rest API", "Socket"],
        features: [
            "Visual timeline scheduler with calendar views",
            "Client-side video editing and transcoding powered by FFmpeg",
            "Multi-platform auto-posting (Instagram, TikTok, YouTube Shorts)",
            "Engagement metrics and analytics dashboard"
        ],
        live: "#",
    },
    {
        slug: "online-grocery",
        accent: "#3fbf74",
        title: "Online Grocery App",
        category: "E-Commerce",
        desc: "A modern grocery delivery app featuring a smooth browsing experience, cart management, and order tracking.",
        longDesc: "A fast, modern grocery app designed for seamless e-commerce transactions. Users can browse thousands of products across categories, manage dynamic shopping carts, and track delivery drivers in real time.",
        img: project2,
        tech: ["Flutter", "Provider", "Rest API"],
        features: [
            "Lightning-fast product search with predictive autocomplete",
            "Dynamic cart updates and secure multi-method checkout",
            "Real-time order status tracking with driver navigation",
            "Personalized grocery lists and recurring orders"
        ],
        live: "#",
    },
    {
        slug: "task-manager",
        accent: "#3b82f6",
        title: "Task Manager Pro",
        category: "Productivity",
        desc: "Efficient task management solution with GetX state management for real-time updates and seamless UX.",
        longDesc: "An advanced productivity workspace that goes beyond standard checklists. Featuring GetX state management, it offers interactive Kanban boards, time-tracking logs, and team workspace collaboration.",
        img: project3,
        tech: ["Flutter", "GetX", "Rest API"],
        features: [
            "Drag-and-drop Kanban board for task status tracking",
            "Integrated pomodoro timer with daily productivity statistics",
            "Workspace sharing with live synchronized comments",
            "Custom color-coded labels and priority filtering"
        ],
        live: "#",
    },
    {
        slug: "ai-chatbot",
        accent: "#19d3c5",
        title: "AI Chat Bot",
        category: "Artificial Intelligence",
        desc: "Smart conversational AI interface with typing animations and real-time response handling.",
        longDesc: "An intelligent conversational agent featuring real-time speech-to-text, context retention, and multi-turn chat loops powered by the latest OpenAI language models. Includes fluid bubble animations and typing feedback.",
        img: project4,
        tech: ["Flutter", "OpenAI API", "Animation"],
        features: [
            "Streaming API integrations for real-time typing response",
            "Interactive custom animations for speech visualizer and typing bubbles",
            "Markdown parser for clean rendering of code snippets and tables",
            "Offline chat history backup and exports"
        ],
        live: "#",
    },
    {
        slug: "meditation-app",
        accent: "#9b87f5",
        title: "Meditation App",
        category: "Health & Wellness",
        desc: "Calming meditation app with audio playback, minimalist UI, and progress tracking features.",
        longDesc: "A beautiful wellness application designed to support mental clarity. It includes an extensive library of ambient soundscapes, guided breathing timers, and detailed meditation streaks tracked with Riverpod.",
        img: project5,
        tech: ["Flutter", "Audio Player", "Riverpod"],
        features: [
            "High-fidelity background audio player with volume blending",
            "Animated circular breathing visualizer with customizable intervals",
            "Streak trackers and milestone calendars for user retention",
            "Offline mode for downloaded soundscapes"
        ],
        live: "#",
    },
    {
        slug: "sqlite-crud",
        accent: "#4fa3d1",
        title: "SQLite CRUD App",
        category: "Database Tool",
        desc: "Robust local database management app demonstrating CRUD operations with offline retention.",
        longDesc: "A robust offline utility app illustrating data retention best practices in mobile environments. Users can structure, filter, and search persistent data schemas without an active internet connection.",
        img: project6,
        tech: ["Flutter", "SQLite", "Local Storage"],
        features: [
            "Raw SQL query editor with safe parametrization",
            "Fast bulk imports/exports via CSV and JSON formats",
            "Custom data tables with dynamic search filtering",
            "Automatic database migration handles"
        ],
        live: "#",
    },
];

export const isProjectLive = (p) => Boolean(p.isLive || p.appStore || p.playStore || (p.live && p.live !== "#"));

// "Djarna — Multi-Vendor Marketplace" -> ["Djarna", "Multi-Vendor Marketplace"]
export const splitTitle = (title) => {
    const [name, ...rest] = title.split(/\s+[—-]\s+/);
    return [name, rest.join(" — ")];
};
