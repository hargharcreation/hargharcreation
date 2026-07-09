export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
  location: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'villas' | 'homes' | 'commercial' | 'retail' | 'renovations';
  categoryLabel: string;
  client: string;
  location: string;
  area: string;
  year: string;
  image: string;
  description: string;
  details: string[];
  beforeImage?: string;
  afterImage?: string;
  testimonial?: {
    name: string;
    quote: string;
    rating: number;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'Building2' | 'Paintbrush' | 'Hammer' | 'Sparkles' | 'Compass' | 'Briefcase' | 'Video';
  details: string[];
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  image: string;
  content: string[];
  author: {
    name: string;
    role: string;
    image: string;
  };
}

export const COMPANY_INFO = {
  name: "HAR GHAR CREATION",
  tagline: "Designing Spaces. Creating Dreams.",
  subHeadline: "Transforming Homes, Villas, and Commercial Spaces with Innovative Architecture & Turnkey Interior Solutions.",
  address: "First Floor Shop, 54, MKM Market Rd, opp. Ryder's Sports Academy, Block G, Sushant Lok 2, Sector 57, Gurugram, Haryana 122001",
  phone: "+91 98119 99539",
  email: "design@hargharcreation.com",
  whatsapp: "919811999539",
  mapsEmbed: "https://maps.google.com/maps?q=First%20Floor%20Shop%2C%2054%2C%20MKM%20Market%20Rd%2C%20opp.%20Ryder's%20Sports%20Academy%2C%20Block%20G%2C%20Sushant%20Lok%202%2C%20Sector%2057%2C%20Gurugram%2C%20Haryana%20122001&t=&z=15&ie=UTF8&iwloc=&output=embed",
  socials: {
    instagram: "https://instagram.com/hargharcreation"
  }
};

export const STATISTICS = [
  { value: "100+", label: "Happy Clients", desc: "Premium families & corporate partners" },
  { value: "50+", label: "Completed Projects", desc: "Luxury villas, retail, & turnkey offices" },
  { value: "5+", label: "Years Experience", desc: "Delivering architectural excellence" },
  { value: "98%", label: "Client Satisfaction", desc: "Based on final turnover & maintenance support" }
];

export const SERVICES: Service[] = [
  {
    id: "architecture-design",
    title: "Architecture Design",
    description: "Bespoke, structurally sound blueprints and spatial planning crafted for premium residential homes and magnificent luxury villas.",
    iconName: "Building2",
    details: [
      "Site analysis & feasibility planning",
      "Conceptual layout design & Vastu compliance",
      "Structural, plumbing, electrical, & HVAC drafting",
      "Municipal/Local body sanction coordination"
    ],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "interior-design",
    title: "Interior Design",
    description: "Curated aesthetics that reflect your unique personality, seamlessly merging state-of-the-art form with everyday domestic function.",
    iconName: "Paintbrush",
    details: [
      "Bespoke furniture & lighting layouts",
      "Color theory consultation & material selection",
      "Custom kitchen, wardrobe, & vanity detailing",
      "Acoustics & automated lighting integration"
    ],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "construction-turnkey",
    title: "Construction & Turnkey Projects",
    description: "Stress-free end-to-end execution. We build, manage, source, and furnish, handing you the keys to your dream space.",
    iconName: "Hammer",
    details: [
      "Material procurement from leading luxury brands",
      "Supervised on-site civil & architectural construction",
      "Strict quality control & project management checklists",
      "Zero-overhead execution & fixed budget adherence"
    ],
    image: "https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "renovation-remodeling",
    title: "Renovation & Remodeling",
    description: "Revitalize outdated spaces into masterpieces. Upgrading infrastructure, plumbing, insulation, and layout configuration.",
    iconName: "Sparkles",
    details: [
      "Structural safety audit & load redistribution",
      "Sewerage & bathroom remodeling with core sanitization",
      "Facade modernization & cladding upgrades",
      "Retrofitting smart home controls"
    ],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "vastu-planning",
    title: "Vastu Shastra Planning",
    description: "Integrating ancient principles of flow, wind, and solar direction with contemporary, modern architectural floor plans.",
    iconName: "Compass",
    details: [
      "Detailed directional energy mapping",
      "Entrance, master suite, & prayer area calibration",
      "Kitchen placement based on Agni elements",
      "Vastu-harmonious color, material, and plant recommendations"
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "commercial-design",
    title: "Commercial & Office Space Design",
    description: "High-productivity work environments and boutique corporate identity hubs customized for leading technology and finance teams.",
    iconName: "Briefcase",
    details: [
      "Ergonomic, flexible layouts",
      "Acoustic isolation & focus pod setups",
      "Collaborative cafe lounges & multi-use boardrooms",
      "Brand-aligned color theme integration"
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "visualization-3d",
    title: "3D Visualization & Walkthroughs",
    description: "Ultra-realistic virtual tours. Visualize lighting levels, custom marble grains, and structural volume before laying down a single brick.",
    iconName: "Video",
    details: [
      "Photorealistic high-fidelity 4K 3D renders",
      "Animated cinematic flythrough and walkthrough videos",
      "Virtual Reality (VR) headset-ready spatial models",
      "Day-to-night ambient lighting simulations"
    ],
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "the-zenith-villa",
    title: "The Zenith Villa",
    category: "villas",
    categoryLabel: "Luxury Villa",
    client: "Yadav Family",
    location: "DLF Phase 5, Gurgaon",
    area: "8,500 Sq. Ft.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    description: "A breathtaking architectural masterpiece defined by floating concrete slabs, majestic full-height structural glass, and a breathtaking peripheral infinity pool. Vastu-optimized for continuous positive energy flow.",
    details: [
      "Double-height living pavilion with imported Italian Calacatta Gold marble",
      "Custom cantilevered wood-and-steel sculptural floating staircase",
      "Private glass-walled lounge overlooking a cascading deck and waterfall",
      "Turnkey smart home ecosystem operating climate, locks, audio, and mood lighting"
    ],
    testimonial: {
      name: "Sanjay Yadav",
      quote: "Har Ghar Creation turned our dream of a modern oasis into a stunning reality. The double-height lounge is the focal point of all our gatherings. Absolute masters of premium engineering.",
      rating: 5
    }
  },
  {
    id: "nirvana-residence",
    title: "Nirvana Residence",
    category: "homes",
    categoryLabel: "Modern Home",
    client: "Mr. & Mrs. Sharma",
    location: "Sector 54, Golf Course Road, Gurgaon",
    area: "4,500 Sq. Ft.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "A refined multi-story residential home with a sleek contemporary brick-and-composite-cladding facade, extensive cantilever balconies, and integrated vertical gardens.",
    details: [
      "Stunning custom-built German kitchen with smart induction cooktops and high-end cabinetry",
      "Extensive terrace with custom wood-plank deck, built-in ambient lighting, and Vastu-optimized layout",
      "Plush home cinema room acoustic treatments and 4K laser projection setup",
      "Eco-friendly solar grid array and intelligent greywater recycling systems"
    ],
    testimonial: {
      name: "Anand Sharma",
      quote: "The detailing on the cabinetry and the kitchen layout is immaculate. Their Vastu consultant helped align the master bed beautifully. Outstanding attention to detail.",
      rating: 5
    }
  },
  {
    id: "ascent-hq",
    title: "Ascent Corporate Headquarters",
    category: "commercial",
    categoryLabel: "Commercial Office",
    client: "Ascent Tech Solutions",
    location: "Cyber City, Gurgaon",
    area: "12,000 Sq. Ft.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    description: "A high-performance workspace designed to encourage team synergy while establishing a bold corporate visual identity through elegant wood paneling and black metal elements.",
    details: [
      "Flexible biophilic hot-desking setups equipped with integrated cable management",
      "Premium acoustic meeting rooms lined with custom timber slats and recycled felt insulation",
      "Sophisticated corporate dining bar with a dedicated artisan espresso lounge",
      "Ergonomic workspace seating and daylight-harvesting automated blinds"
    ],
    testimonial: {
      name: "Neha Gupta (COO)",
      quote: "The physical design has boosted employee morale and collaboration significantly. It matches our brand essence perfectly. Highly professional execution.",
      rating: 5
    }
  },
  {
    id: "gilded-atelier",
    title: "The Gilded Atelier",
    category: "retail",
    categoryLabel: "Luxury Retail Space",
    client: "Atelier Haute Couture",
    location: "Mehrauli, New Delhi",
    area: "2,200 Sq. Ft.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1200&q=80",
    description: "A luxury fashion showroom designed to offer an immersive, high-end shopping experience. Soft, architectural curves are contrasted by premium gold accents and custom plush velvet furniture.",
    details: [
      "Custom brass jewelry displays illuminated with focused high-CRI museum lighting",
      "Stately fitting suites with deep charcoal walls and double-sided warm mirrors",
      "Luxurious customer hospitality bar offering a premium champagne menu",
      "Handcrafted micro-cement wall coatings providing a soft concrete texture"
    ],
    testimonial: {
      name: "Rhea Singhal",
      quote: "Our clients often stop and compliment the breathtaking interior before even looking at the clothes. Har Ghar Creation is simply unparalleled in luxury spatial styling.",
      rating: 5
    }
  },
  {
    id: "serene-penthouse",
    title: "The Serene Penthouse",
    category: "renovations",
    categoryLabel: "Interior Renovation",
    client: "Kapoor Family",
    location: "Chhattarpur Farms, New Delhi",
    area: "3,800 Sq. Ft.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    description: "A complete overhaul of a dated, structurally compromised penthouse. We knocked down restrictive load walls, expanded windows, and modernized all mechanical, plumbing, and electrical services.",
    beforeImage: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Removal of two structural walls to create an expansive, open-plan, sunlit living area",
      "Full plumbing core overhaul with premium rain shower installations",
      "Gorgeous dual-sided slate hearth dividing the formal living room and reading lounge",
      "Bespoke teak ceiling panels with warm indirect linear LED slots"
    ],
    testimonial: {
      name: "Vikram Kapoor",
      quote: "Our penthouse was completely unrecognizable after Har Ghar Creation worked their magic. The before-and-after change is unbelievable. They transformed a dark space into a sunlit paradise.",
      rating: 5
    }
  },
  {
    id: "luminary-duplex",
    title: "The Luminary Duplex",
    category: "homes",
    categoryLabel: "Modern Home",
    client: "Choudhury Family",
    location: "Sohna Road, Gurgaon",
    area: "5,200 Sq. Ft.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    description: "A sun-flooded contemporary duplex home designed around a majestic central open-to-sky courtyard with sculptural bonsai trees and soothing, minimal water streams.",
    details: [
      "Central open atrium promoting exceptional cross-ventilation and massive indirect sunlight",
      "Bespoke architectural lighting arrays highlighting a hand-selected sandstone feature wall",
      "Premium master bathroom styled as a home spa with a deep freestanding tub and private terrace",
      "Turnkey carpentry and custom metal fabrication executed in-house"
    ],
    testimonial: {
      name: "Siddharth Choudhury",
      quote: "The central courtyard brings so much calm into our daily life. The quality of finishing on the stones and doors is exemplary.",
      rating: 5
    }
  }
];

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Free Consultation",
    description: "We meet at our office or your site to understand your vision, functional requirements, timeline, budget, and design aspirations. We provide an initial walkthrough of possibilities.",
    deliverables: [
      "Requirements gathering questionnaire",
      "Site analysis and Vastu orientation review",
      "Rough project estimation guide",
      "Initial design consultation session"
    ]
  },
  {
    step: "02",
    title: "Planning & Design",
    description: "Our design team translates your requirements into comprehensive mood boards, functional layout options, and primary structural floor plans optimized for maximum flow.",
    deliverables: [
      "Custom spatial mood boards",
      "2D furniture and layout options",
      "Primary material palette ideas",
      "Vastu alignment audit report"
    ]
  },
  {
    step: "03",
    title: "3D Visualization",
    description: "We build an absolute high-fidelity digital twin of your property. You can explore exact materials, colors, lighting distributions, and detailed finishes in 4K renders.",
    deliverables: [
      "Photorealistic 3D interior renders",
      "Detailed exterior facade elevation renders",
      "Virtual walkthrough video tours",
      "Material specification documentation"
    ]
  },
  {
    step: "04",
    title: "Construction Execution",
    description: "We move on-site to handle civil engineering, plumbing, structural layout, electrical cores, and luxury custom carpentry with rigorous quality checks.",
    deliverables: [
      "Detailed structural and MEP drawings",
      "Weekly on-site progress photographic reports",
      "Supervised material testing logs",
      "Budget adherence verification milestones"
    ]
  },
  {
    step: "05",
    title: "Final Handover",
    description: "Deep sanitization, final carpentry adjustments, lighting tests, and complete styling. We walk through every detail and hand over the keys to your pristine luxury home.",
    deliverables: [
      "As-built architectural and MEP files",
      "All vendor guarantees & warranty booklets",
      "Maintenance and cleaning guidebook",
      "Champagne toast and official key handover"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    name: "Nitesh Yadav",
    role: "Client",
    quote: "Hello HGC Team, Thanks for all the work you have done for me. I am very thankful for your honesty, punctuation & dedication in your work. You have such a great team. I request you to work with the same attitude in your other projects. Thanks",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-2",
    name: "asha prajapat",
    role: "Client",
    quote: "You are dedicated to your job and have a great work ethic, which sets a positive example for others to follow. Best contractor in gurgaon 👌👌👌",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-3",
    name: "Sumitambawata Gurjar",
    role: "Homeowner",
    quote: "Best Interior Designers Gurgaon, he is very perfect design my House and farm House thank You Mr. Gulshan Yadav & Mr. Hemant kumar",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-4",
    name: "Pankaj Kumar",
    role: "Client",
    quote: "Best Construction quality and very friendly behaviour of Mr. Hemant & Mr. Gulshan Yadav. Best contractor in gurgaon.",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-5",
    name: "hemant kumar",
    role: "Client",
    quote: "Best construction company of gurgaon , he is very professional , cooperative and reliable contractor",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-6",
    name: "Dagar Yogi",
    role: "Client",
    quote: "Best Construction company of Gurgaon , He is very professional, cooperative and reliable construction 👍👍👍",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-7",
    name: "Amarjeet Yadav",
    role: "Interior Design Client",
    quote: "Best quality material used in interior design. Better Work Experience keep it up",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-8",
    name: "Deepak m kumar",
    role: "Client",
    quote: "Good work har ghar Creation best work and delivery",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-9",
    name: "Renu Hemant kumar",
    role: "Client",
    quote: "Best experience with har ghar creation and his engineers.",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-10",
    name: "KIRPAL CONSTRUCTION",
    role: "Partner",
    quote: "Genuine rates for design your sweet home …",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-11",
    name: "Suman Lata",
    role: "Client",
    quote: "Best contractor in gurgaon",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-12",
    name: "Makhan Choudhary",
    role: "Client",
    quote: "Good company",
    rating: 5,
    image: "",
    location: "Gurugram"
  },
  {
    id: "review-13",
    name: "Vitesh Kr",
    role: "Client",
    quote: "Best experience with har ghar creation",
    rating: 5,
    image: "",
    location: "Gurugram"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "trends-2026",
    title: "Luxury Interior Design Trends for 2026",
    category: "Interior Design Trends",
    readTime: "5 min read",
    date: "July 01, 2026",
    summary: "From quiet luxury palettes to curved structural walls and integrated smart biophilia, explore the design movements redefining elite homes in Delhi NCR.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    content: [
      "The year 2026 is all about emotional comfort combined with uncompromising material luxury. We are seeing a major shift away from stark, sterile minimalism towards what designers are calling 'Warm Quiet Luxury'—a blend of soft earthy tactile materials, unpolished travertine stones, and warm integrated lighting arrays.",
      "Additionally, custom metal details in brushed champagne gold and antique brass are taking precedence over cold chrome. Structural walls are shedding their square nature, adopting organic curves that guide movement smoothly between rooms.",
      "Finally, smart home automation is no longer a separate feature. It is deeply integrated into wood paneled walls, with touchless commands, air purification vents hidden in ceiling registers, and circadian lighting schedules that mirror the outside sun."
    ],
    author: {
      name: "Ar. Rohit Yadav",
      role: "Lead Architect",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80"
    }
  },
  {
    id: "vastu-secrets",
    title: "Vastu Shastra Rules for Modern Entrance & Kitchen",
    category: "Vastu Planning",
    readTime: "4 min read",
    date: "June 24, 2026",
    summary: "Discover critical spatial directions for your entryways and kitchen layout to attract wealth, positive energy, and peace into your home.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    content: [
      "Integrating Vastu Shastra principles with modern, open-concept architectures does not mean sacrificing aesthetics. In fact, many of the natural light and orientation principles of Vastu align perfectly with sound green passive-solar home designs.",
      "The main entrance, or Mahadwar, should ideally face Northeast, East, or North to channel the morning sun's beneficial rays. It should be clutter-free and illuminated with warm, inviting lights.",
      "For the kitchen, representing the fire element (Agni), the Southeast corner is the most optimal orientation. The cook should face East while preparing meals. If you are building a contemporary modular kitchen, we recommend keeping water sinks (water element) and cooktops (fire element) on separate counter legs to maintain energetic harmony."
    ],
    author: {
      name: "S. K. Dwivedi",
      role: "Vastu Advisor",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80"
    }
  },
  {
    id: "renovating-checklist",
    title: "The Ultimate Guide to Luxury Home Renovation",
    category: "Home Construction Guides",
    readTime: "7 min read",
    date: "June 15, 2026",
    summary: "Renovating a premium residence requires complex spatial coordination. Learn how we manage structural modifications, wet areas, and luxury MEP upgrades.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    content: [
      "Renovating an existing villa or high-end flat is often more structurally complex than building from scratch. It requires a meticulous understanding of existing load-bearing pillars, electrical conduit paths, and wet plumbing channels.",
      "Step one in any luxury remodel is conducting a thorough structural audit. At Har Ghar Creation, we utilize advanced moisture scanners and load distribution software to verify structural integrity before knocking down walls.",
      "When upgrading wet areas like modern spa-like bathrooms, ensure you completely strip down older plumbing cores and apply triple-membrane high-performance waterproofing. This avoids future seepage issues that could damage costly imported marble in adjoining bedrooms."
    ],
    author: {
      name: "Eng. Vikram Yadav",
      role: "Head of Construction",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80"
    }
  }
];
