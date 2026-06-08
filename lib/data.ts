// ─── COMPANY INFO ────────────────────────────────────────────────────────────
export const COMPANY = {
    name: "Nexcool Refrigeration",
    phone: "+263787722077",
    phoneDisplay: "+263 787 722 077",
    email: "info@nexcool.org",
    website: "nexcool.org",
    address: "9764 Retreat Park, Waterfalls, Harare, Zimbabwe",
    hours: "Open 24 Hours · Monday – Saturday",
    whatsapp: "https://wa.me/263787722077",
} as const;

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
export interface Testimonial {
    id: string;
    quote: string;
    author: string;
    business: string;
    location: string;
    rating: number;
    product: string;
}

export const TESTIMONIALS: Testimonial[] = [
    {
        id: "t1",
        quote:
            "Excellent service from Nexcool Refrigeration! Our C40 Deep Freezer and 5-compartment Display Freezer work perfectly. Highly recommended.",
        author: "Mr Aiden",
        business: "Mutare Butchery",
        location: "Mutare",
        rating: 5,
        product: "C40 Deep Freezer & Display Freezer",
    },
    {
        id: "t2",
        quote:
            "Nexcool delivered exactly what we needed. Our 5-compartment Display and C40 Deep Freezer are performing great.",
        author: "Mr D. Munesti",
        business: "Entimbane Shops",
        location: "Bulawayo",
        rating: 5,
        product: "C40 Deep Freezer & Display Freezer",
    },
    {
        id: "t3",
        quote:
            "We're very happy with our 5-compartment meat display fridges from Nexcool. Business is growing every day.",
        author: "Franco Logistics",
        business: "Franco Butcheries",
        location: "Zimbabwe",
        rating: 5,
        product: "5-Compartment Meat Display Fridge",
    },
];

// ─── PRODUCTS ────────────────────────────────────────────────────────────────
export type ProductCategory =
    | "all"
    | "freezers"
    | "display"
    | "coldrooms"
    | "butchery"
    | "ac";

export interface Product {
    id: string;
    slug: string;
    name: string;
    category: ProductCategory;
    categoryLabel: string;
    tagline: string;
    description: string;
    image: string;       // update with real image URL
    badge?: string;       // e.g. "Best Seller" | "New"
    features: string[];
    idealFor: string[];
    specs?: Record<string, string>;
}

export const PRODUCTS: Product[] = [
    // ── DEEP FREEZERS ────────────────────────────────────────────────
    {
        id: "p1",
        slug: "c40-deep-freezer",
        name: "C40 Deep Freezer",
        category: "freezers",
        categoryLabel: "Deep Freezer",
        tagline: "Heavy-duty commercial chest freezer built for high-volume storage",
        description:
            "The C40 is our flagship commercial deep freezer, trusted by butcheries and shops across Zimbabwe. Engineered for extreme reliability in demanding environments.",
        image: "/images/products/image-1.jpg",
        badge: "Best Seller",
        features: [
            "High-capacity commercial storage",
            "Energy-efficient compressor",
            "Rapid freeze-down technology",
            "Heavy-duty lid with secure seal",
            "Interior LED lighting",
            "Adjustable thermostat control",
        ],
        idealFor: ["Butcheries", "Supermarkets", "Restaurants", "Cold Storage"],
        specs: {
            Capacity: "UPDATE L",
            Temperature: "UPDATE °C to UPDATE °C",
            Power: "UPDATE W",
            Dimensions: "UPDATE × UPDATE × UPDATE mm",
        },
    },
    {
        id: "p2",
        slug: "commercial-deep-freezer-upright",
        name: "Commercial Upright Freezer",
        category: "freezers",
        categoryLabel: "Deep Freezer",
        tagline: "Space-saving vertical design with glass-door display access",
        description:
            "Ideal where floor space is at a premium. This upright commercial freezer delivers maximum capacity without compromising on floor footprint.",
        image: "/images/products/image-2.jpg",
        features: [
            "Glass door for easy product visibility",
            "Multiple adjustable shelves",
            "Auto-defrost system",
            "Digital temperature display",
            "Anti-frost door seal",
            "Lockable for security",
        ],
        idealFor: ["Retail Shops", "Convenience Stores", "Hotels"],
        specs: {
            Capacity: "UPDATE L",
            Temperature: "UPDATE °C to UPDATE °C",
            Power: "UPDATE W",
            Dimensions: "UPDATE × UPDATE × UPDATE mm",
        },
    },

    // ── MEAT DISPLAY ─────────────────────────────────────────────────
    {
        id: "p3",
        slug: "5-compartment-meat-display",
        name: "5-Compartment Meat Display Fridge",
        category: "display",
        categoryLabel: "Meat Display",
        tagline: "Showcase your cuts, drive more sales every day",
        description:
            "Our 5-compartment open-face meat display fridge is the best-selling unit among Zimbabwe's butcheries. Maximises product visibility while keeping meat at the perfect temperature.",
        image: "/images/products/image-3.jpg",
        badge: "Most Popular",
        features: [
            "5 separate temperature-controlled compartments",
            "Open-face design for maximum customer access",
            "Bright LED strip lighting",
            "Stainless steel interior lining",
            "Integrated drain system",
            "Precise thermostat per zone",
        ],
        idealFor: ["Butcheries", "Delis", "Supermarket Meat Sections"],
        specs: {
            Compartments: "5",
            Temperature: "UPDATE °C to UPDATE °C",
            Power: "UPDATE W",
            Dimensions: "UPDATE × UPDATE × UPDATE mm",
        },
    },
    {
        id: "p4",
        slug: "3-compartment-meat-display",
        name: "3-Compartment Meat Display Fridge",
        category: "display",
        categoryLabel: "Meat Display",
        tagline: "Compact display power for growing butcheries",
        description:
            "Same premium quality as our 5-compartment unit in a smaller footprint. Perfect for start-up butcheries or shops with limited counter space.",
        image: "/images/products/image-2.jpg",
        features: [
            "3 compartment open-face design",
            "Full-length LED lighting",
            "Stainless steel lining",
            "Easy-clean removable trays",
            "Quiet, efficient compressor",
            "Durable powder-coat exterior",
        ],
        idealFor: ["Small Butcheries", "Farm Shops", "Delis"],
        specs: {
            Compartments: "3",
            Temperature: "UPDATE °C to UPDATE °C",
            Power: "UPDATE W",
            Dimensions: "UPDATE × UPDATE × UPDATE mm",
        },
    },

    // ── COLD ROOMS ───────────────────────────────────────────────────
    {
        id: "p5",
        slug: "walk-in-cold-room",
        name: "Walk-In Cold Room",
        category: "coldrooms",
        categoryLabel: "Cold Room",
        tagline: "Custom-built cold storage for serious operations",
        description:
            "Nexcool designs and builds bespoke walk-in cold rooms tailored to your exact dimensions, temperature requirements, and throughput needs. Fully installed and commissioned.",
        image: "/images/products/image-3.jpg",
        badge: "Custom Built",
        features: [
            "Custom sizing to your space",
            "Insulated sandwich panel walls",
            "Industrial-grade refrigeration unit",
            "Stainless steel interior fittings",
            "Heavy-duty door with safety release",
            "Temperature monitoring system",
        ],
        idealFor: ["Abattoirs", "Large Supermarkets", "Hotels", "Distribution"],
        specs: {
            Temperature: "UPDATE °C to UPDATE °C",
            Panel: "100mm insulated sandwich",
            Power: "UPDATE kW",
            Sizing: "Custom to order",
        },
    },

    // ── BUTCHERY EQUIPMENT ───────────────────────────────────────────
    {
        id: "p6",
        slug: "bandsaw-machine",
        name: "Commercial Bandsaw Machine",
        category: "butchery",
        categoryLabel: "Butchery Equipment",
        tagline: "Precision meat cutting for professional butcheries",
        description:
            "Heavy-duty commercial bandsaws engineered for continuous use. Cuts through bone and frozen meat with clean, precise results every time.",
        image: "/images/products/image-1.jpg",
        features: [
            "Continuous heavy-duty motor",
            "Adjustable cutting height",
            "Stainless steel cutting table",
            "Easy-access blade change system",
            "Safety blade guard",
            "Removable drip tray for easy cleaning",
        ],
        idealFor: ["Butcheries", "Abattoirs", "Meat Processors"],
        specs: {
            Motor: "UPDATE kW",
            Blade: "UPDATE mm",
            Table: "Stainless steel",
            Dimensions: "UPDATE × UPDATE × UPDATE mm",
        },
    },

    // ── AIR CONDITIONING ─────────────────────────────────────────────
    {
        id: "p7",
        slug: "split-ac-unit",
        name: "Commercial Split AC Unit",
        category: "ac",
        categoryLabel: "Air Conditioning",
        tagline: "Professional installation and supply of commercial AC systems",
        description:
            "We supply and install high-efficiency split-type air conditioning units for commercial and industrial environments. Fully commissioned with ongoing maintenance support.",
        image: "/images/products/image-1.jpg",
        features: [
            "High energy-efficiency rating",
            "Inverter technology for low running costs",
            "Professional installation included",
            "Heating and cooling modes",
            "Remote control with LCD display",
            "Annual maintenance contracts available",
        ],
        idealFor: ["Offices", "Shops", "Restaurants", "Warehouses"],
        specs: {
            Capacity: "UPDATE BTU / UPDATE kW",
            Efficiency: "UPDATE SEER",
            Power: "UPDATE W",
            Refrigerant: "R410A",
        },
    },
];

// ─── SERVICES ────────────────────────────────────────────────────────────────
export interface Service {
    id: string;
    icon: string;           // lucide-react icon name as string
    title: string;
    tagline: string;
    description: string;
    bullets: string[];
    cta: string;
}

export const SERVICES: Service[] = [
    {
        id: "s1",
        icon: "Thermometer",
        title: "Cold Room Design & Installation",
        tagline: "Built to your exact spec — on time, done right",
        description:
            "We design, fabricate, and fully install bespoke cold rooms for businesses of all sizes across Zimbabwe. Every cold room is commissioned by our technicians and comes with a full handover.",
        bullets: [
            "Custom sizing and layout planning",
            "Insulated sandwich panel construction",
            "Industrial refrigeration unit supply & fit",
            "Electrical and monitoring system integration",
            "Full commission and staff training",
            "Post-installation support",
        ],
        cta: "Get a Cold Room Quote",
    },
    {
        id: "s2",
        icon: "Wrench",
        title: "Refrigeration Repairs & Maintenance",
        tagline: "24/7 emergency response — we don't let your stock spoil",
        description:
            "Fast, reliable repair service for all commercial refrigeration equipment. Our technicians carry common parts so most repairs are completed in a single visit.",
        bullets: [
            "24/7 emergency callout",
            "All brands and models serviced",
            "Compressor, motor & thermostat repairs",
            "Gas top-up and recharging",
            "Preventive maintenance contracts",
            "Genuine parts used",
        ],
        cta: "Book a Repair",
    },
    {
        id: "s3",
        icon: "Wind",
        title: "AC Installation & Repair",
        tagline: "Supply, install, and service — one team, total accountability",
        description:
            "From single office units to multi-room commercial systems, Nexcool handles the full AC project — sourcing, installation, and ongoing maintenance.",
        bullets: [
            "Commercial and residential AC supply",
            "Professional installation by certified technicians",
            "All major brands supported",
            "Routine servicing and gas recharging",
            "Emergency repair callouts",
            "Maintenance contracts available",
        ],
        cta: "Request AC Service",
    },
    {
        id: "s4",
        icon: "Package",
        title: "Equipment Supply & Delivery",
        tagline: "Factory-fresh equipment delivered to your door",
        description:
            "We manufacture and supply commercial butchery and refrigeration equipment directly, cutting out the middleman. Delivery available nationwide across Zimbabwe.",
        bullets: [
            "Direct manufacturer pricing",
            "Nationwide delivery",
            "Full installation available",
            "Equipment commissioning on-site",
            "Staff operation training",
            "Warranty on all units",
        ],
        cta: "View Products",
    },
];

// ─── STATS ───────────────────────────────────────────────────────────────────
export const STATS = [
    { value: "500+", label: "Units Installed" },
    { value: "24/7", label: "Emergency Support" },
    { value: "10+", label: "Years Experience" },
    { value: "100%", label: "Zimbabwe-Based" },
] as const;

// ─── WHY NEXCOOL ─────────────────────────────────────────────────────────────
export const WHY_NEXCOOL = [
    {
        icon: "Shield",
        title: "Locally Manufactured",
        body: "Built in Zimbabwe for Zimbabwe's conditions — no import delays, no compatibility issues.",
    },
    {
        icon: "Clock",
        title: "24/7 Support",
        body: "Breakdowns don't wait for business hours. Neither do we. Emergency callout any time.",
    },
    {
        icon: "Zap",
        title: "Fast Turnaround",
        body: "Most repairs completed same day. New equipment delivered and commissioned within days.",
    },
    {
        icon: "Star",
        title: "Proven Track Record",
        body: "Trusted by butcheries, supermarkets, and abattoirs across Zimbabwe since day one.",
    },
] as const;