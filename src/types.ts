export type LuxuryVerticalId = "resort" | "watch" | "architecture" | "fashion";

export interface LuxuryVertical {
  id: LuxuryVerticalId;
  name: string;
  tagline: string;
  subtitle: string;
  aboutTitle: string;
  aboutParagraph: string;
  serviceTitle: string;
  services: {
    id: string;
    title: string;
    description: string;
    price: string;
    image: string;
  }[];
  experienceQuote: string;
  experienceAuthor: string;
  heroImage: string;
  aboutImage1: string;
  aboutImage2: string;
}

export type FontPairingId = "classic" | "editorial" | "brutalist" | "fashion";

export interface FontPairing {
  id: FontPairingId;
  name: string;
  headingClass: string;
  bodyClass: string;
  subheadingClass: string;
  monospaceClass: string;
}

export type ColorPaletteId = "champagne" | "emerald" | "velvet" | "obsidian";

export interface ColorPalette {
  id: ColorPaletteId;
  name: string;
  primary: string;      // main background
  secondary: string;    // card offset background
  accent: string;       // glowing/border color
  accentText: string;   // text color for components
  textPrimary: string;  // headings
  textSecondary: string;// descriptors
  border: string;       // subtle frame lines
}

export type LayoutVibe = "pristine" | "minimal-wire" | "fluid-asymmetric";

export interface CustomBrandingConfig {
  verticalId: LuxuryVerticalId;
  fontPairingId: FontPairingId;
  colorPaletteId: ColorPaletteId;
  layoutVibe: LayoutVibe;
  brandName: string;
  heroTagline: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutParagraph: string;
  experienceQuote: string;
  customServices: {
    id: string;
    title: string;
    description: string;
    price: string;
  }[];
}
