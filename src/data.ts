import { LuxuryVertical, FontPairing, ColorPalette } from "./types";

export const FONT_PAIRINGS: FontPairing[] = [
  {
    id: "classic",
    name: "Classic Cormorant Serif",
    headingClass: "font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]",
    bodyClass: "font-sans text-sm md:text-base text-white/50 font-light leading-relaxed",
    subheadingClass: "font-serif italic text-lg md:text-xl text-[#C5A059] tracking-wide",
    monospaceClass: "font-mono text-xs tracking-widest uppercase",
  },
  {
    id: "editorial",
    name: "Editorial Playfair",
    headingClass: "font-serif text-4xl md:text-6xl font-normal tracking-tight",
    bodyClass: "font-sans text-sm md:text-base text-gray-300 font-light leading-relaxed",
    subheadingClass: "font-mono text-xs tracking-widest text-[#C5A059] uppercase",
    monospaceClass: "font-mono text-xs tracking-widest uppercase",
  },
  {
    id: "brutalist",
    name: "Cinzel Monolithic",
    headingClass: "font-display text-3xl md:text-5xl font-normal tracking-wider",
    bodyClass: "font-mono text-xs md:text-sm text-gray-400 font-light leading-loose",
    subheadingClass: "font-display text-sm text-gray-200 tracking-widest uppercase",
    monospaceClass: "font-mono text-xs tracking-wider uppercase",
  },
  {
    id: "fashion",
    name: "Avant-Garde Syne",
    headingClass: "font-fashion text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase",
    bodyClass: "font-sans text-xs md:text-sm text-gray-300 font-normal leading-relaxed tracking-wide",
    subheadingClass: "font-fashion text-base md:text-lg font-bold tracking-widest text-[#C5A059] uppercase",
    monospaceClass: "font-mono text-xs tracking-widest uppercase",
  },
];

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: "champagne",
    name: "Sleek Obsidian & Gold",
    primary: "bg-[#0A0A0A]",
    secondary: "bg-[#111111]",
    accent: "border-[#C5A059]",
    accentText: "text-[#C5A059]",
    textPrimary: "text-[#F5F5F5]",
    textSecondary: "text-white/50",
    border: "border-white/10",
  },
  {
    id: "emerald",
    name: "Imperial Emerald & Slate",
    primary: "bg-[#060c0a]",
    secondary: "bg-[#0f1915]",
    accent: "border-[#c4dec9]",
    accentText: "text-[#9bc2a0]",
    textPrimary: "text-[#ecf3ee]",
    textSecondary: "text-[#abbfb0]",
    border: "border-[#1c2c25]",
  },
  {
    id: "velvet",
    name: "Midnight Horology (Blue/Silver)",
    primary: "bg-[#040811]",
    secondary: "bg-[#0b1222]",
    accent: "border-[#9bb6e2]",
    accentText: "text-[#a0bcd1]",
    textPrimary: "text-[#edf4fc]",
    textSecondary: "text-[#9cb2cc]",
    border: "border-[#15243f]",
  },
  {
    id: "obsidian",
    name: "High Couture Monochrome",
    primary: "bg-[#050505]",
    secondary: "bg-[#111111]",
    accent: "border-[#ffffff]",
    accentText: "text-[#ffffff]",
    textPrimary: "text-[#f9f9f9]",
    textSecondary: "text-[#9c9c9c]",
    border: "border-[#2a2a2a]",
  },
];

export const VERTICALS_PRESETS: LuxuryVertical[] = [
  {
    id: "resort",
    name: "Aura Sanctuary & Spa",
    tagline: "The Art of Slow Living",
    subtitle: "A secluded Aegean coastline refuge carved into limestone cliffs, dedicated to the ancient ritual of pause and restoration.",
    aboutTitle: "An Intentional Sanctuary",
    aboutParagraph: "Aura stands as a spatial monument of silence and light. Every suites-only villa features raw monolithic travertine blocks, private saltwater plunge pools, and floor-to-ceiling vistas framing the infinite deep horizon. Time here is slow and rhythmic, governed only by the gentle tide and bespoke, elite service crafted to absolute perfection.",
    serviceTitle: "Bespoke Restorations",
    services: [
      {
        id: "s1",
        title: "The Altar Spa Ritual",
        description: "A signature sensory body release integrating hot local volcanic stones, infused raw ocean minerals, and hand-combed organic lavender oils.",
        price: "$450 / 90 min",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "s2",
        title: "Private Horizon Deck",
        description: "Intimate morning alignment session with an intuitive yogic guide on our cliff-edge floating platform, including raw adaptogenic tea service.",
        price: "$300 / h",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "s3",
        title: "The Chef's Atrium",
        description: "A custom seven-course blind degustation menu curated live by our double-starred chef, paired with rare volcanic Aegean vintages.",
        price: "$650 pp",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400"
      }
    ],
    experienceQuote: "The absolute masterpiece of this sanctuary is the quiet. It breathes back into you the life the world takes away.",
    experienceAuthor: "Eleonora Vance, Creative Director",
    heroImage: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1200",
    aboutImage1: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=600",
    aboutImage2: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "watch",
    name: "Aethel Horology",
    tagline: "Sculpting Mechanical Eternity",
    subtitle: "At the pinnacle of Swiss micro-engineering, crafting custom astronomical calibers representing humanity's dialogue with time.",
    aboutTitle: "Valley of Precision",
    aboutParagraph: "Crafted deep within the snowy pines of Switzerland's Joux Valley, Aethel calibers are assembled and detailed entirely by hand. To build a watch is to create an object of absolute permanence. Each micro-bridge is chamfered, and each tooth polished meticulously with hand-forged diamond tools, ensuring structural accuracy spanning standard lifetimes.",
    serviceTitle: "High Complications",
    services: [
      {
        id: "w1",
        title: "Chronograph Perpetual Calendar",
        description: "A rare mechanical alignment displaying day, week, and lunar cycles, calibrated error-free until the year 2400 in hand-forged luxury white gold.",
        price: "Inquire for Pricing",
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "w2",
        title: "Bespoke Balance Wheel Balance",
        description: "In-person calibration of a custom tourbillon escapement, individually micro-engraved and weighted with solid platinum components.",
        price: "$8,500 consultation",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "w3",
        title: "Obsidian Tourbillon S1",
        description: "A breathtaking skeleton architecture displaying an unhindered view of the raw ruthenium escapement cage, housed in lightweight luxury carbon.",
        price: "$120,000 commission",
        image: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=400"
      }
    ],
    experienceQuote: "Time is not our master; it is our canvas, upon which we engrave our highest humilities.",
    experienceAuthor: "Aurelius Stern, Master Watchmaker",
    heroImage: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1200",
    aboutImage1: "https://images.unsplash.com/photo-1609350058660-f62550186595?auto=format&fit=crop&q=80&w=600",
    aboutImage2: "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "architecture",
    name: "Vanguard Atelier",
    tagline: "Architecture of Monolithic Grace",
    subtitle: "Designing minimalist residential artifacts that establish a silent, timeless dialogue between physical mass and the poetry of light.",
    aboutTitle: "Raw Geometric Integrity",
    aboutParagraph: "Vanguard operates from the conviction that architecture is a sacred discipline. We treat board-formed concrete, native timber, and oxidized copper as organic elements designed to weather beautifully over generations. Our spaces are monolithic yet highly sensitive, sculpting the sun's trajectory to form fluid interior shadows that alter throughout the seasons.",
    serviceTitle: "Spatial Commissions",
    services: [
      {
        id: "a1",
        title: "The Cliff Monolith House",
        description: "A complete custom ocean-facing residence structured around a private central garden courtyard, showcasing seamless timber transitions.",
        price: "Consultation Request",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "a2",
        title: "High-Contrast Spatial Interiors",
        description: "Bespoke interior architectural blueprints selecting custom limestone flagstones, raw steel accents, and hidden shadow-gap integrated lighting.",
        price: "$15,000 project fee",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "a3",
        title: "Bespoke Garden pavilion",
        description: "A luxurious modular shelter constructed of charred Japanese cedar designed to house physical meditation, outdoor fire baths, and cold plunge therapy pools.",
        price: "$45,000",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=400"
      }
    ],
    experienceQuote: "We do not build structures; we design frames through which light and nature become intimate, living sculpture.",
    experienceAuthor: "Koji Sato, Principal Spatial architect",
    heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200",
    aboutImage1: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600",
    aboutImage2: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "fashion",
    name: "Maison Silvestre",
    tagline: "Sartorial Silence & Line",
    subtitle: "Crafting architectural wearable garments from heavy double-faced wool, cold-pressed raw silk, and uncompromised structural tailoring.",
    aboutTitle: "Sartorial Architecture",
    aboutParagraph: "Rejecting the temporary noise of cycles and trends, Maison Silvestre works in the slow space of absolute proportion. In our Parisian workshop, each coat, blazer, and draped collar is sculpted directly on the form. We source custom-milled biological linens and heavy-weight cashmeres that hold structural geometries while moving majestically with the human gait.",
    serviceTitle: "The Curated Closet",
    services: [
      {
        id: "f1",
        title: "The Monolithic Overcoat",
        description: "Double-breasted unstructured masterpiece crafted from seventy hours of artisan hand-stitching in 100% heavy biological cashmere.",
        price: "$4,800",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "f2",
        title: "The Sculptured Drape Dress",
        description: "Asymmetrical raw linen evening masterwork that molds uniquely to the client's frame with custom-stitched internal silk corsetry.",
        price: "$3,600",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "f3",
        title: "Custom Atelier Fit",
        description: "Personal measurements session with a dedicated couturier to curate five high-end capsule elements built around client lifestyle.",
        price: "$18,000 series",
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=400"
      }
    ],
    experienceQuote: "The absolute zenith of elegance is when you can feel the complete weight of the fabric and the silent mastery of its cut.",
    experienceAuthor: "Chantal Silvestre, Creative Director",
    heroImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200",
    aboutImage1: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600",
    aboutImage2: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600"
  }
];
