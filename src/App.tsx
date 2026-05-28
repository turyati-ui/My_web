import React, { useState } from "react";
import { CustomBrandingConfig } from "./types";
import { VERTICALS_PRESETS } from "./data";
import DesignerConsole from "./components/DesignerConsole";
import LuxuryTemplate from "./components/LuxuryTemplate";

// Initial state builder based on the primary default vertical (Aura Resort)
const buildDefaultConfig = (): CustomBrandingConfig => {
  const primaryPreset = VERTICALS_PRESETS[0]; // Aura Resort & Spa
  return {
    verticalId: "resort",
    fontPairingId: "classic",
    colorPaletteId: "champagne",
    layoutVibe: "pristine",
    brandName: primaryPreset.name,
    heroTagline: primaryPreset.tagline,
    heroSubtitle: primaryPreset.subtitle,
    aboutTitle: primaryPreset.aboutTitle,
    aboutParagraph: primaryPreset.aboutParagraph,
    experienceQuote: primaryPreset.experienceQuote,
    customServices: primaryPreset.services.map(s => ({
      id: s.id,
      title: s.title,
      description: s.description,
      price: s.price
    }))
  };
};

export default function App() {
  const [config, setConfig] = useState<CustomBrandingConfig>(buildDefaultConfig());
  const [consoleOpen, setConsoleOpen] = useState(false);

  const handleReset = () => {
    setConfig(buildDefaultConfig());
  };

  return (
    <div id="app_workspace" className="relative bg-[#050505] min-h-screen text-white select-none overflow-x-hidden">
      {/* Editorial Watermark Label (Quiet Luxury) */}
      <div 
        id="luxury_studio_watermark"
        className="fixed top-6 left-6 z-35 bg-stone-900/40 backdrop-blur-md px-3.5 py-1.5 border border-white/5 font-mono text-[9px] text-[#ae9a80]/80 tracking-[0.25em] uppercase pointer-events-none hidden xl:block"
      >
        LuxeCraft Atelier System v2.6
      </div>

      {/* Main Preview Container */}
      <main id="luxury_preview_viewport" className="w-full min-h-screen">
        <LuxuryTemplate config={config} />
      </main>

      {/* Collapsible Atelier Workspace Controller Panel */}
      <DesignerConsole 
        config={config} 
        onChange={setConfig} 
        onReset={handleReset} 
        isOpen={consoleOpen}
        setIsOpen={setConsoleOpen}
      />
    </div>
  );
}
