import React, { useState } from "react";
import { 
  Sparkles, Type, Palette, Layout, Layers, RotateCcw, Code, 
  ChevronRight, ChevronLeft, Eye, RefreshCw, Check, Clipboard, X, Download
} from "lucide-react";
import { 
  CustomBrandingConfig, LuxuryVerticalId, FontPairingId, ColorPaletteId, LayoutVibe 
} from "../types";
import { VERTICALS_PRESETS, FONT_PAIRINGS, COLOR_PALETTES } from "../data";

interface DesignerConsoleProps {
  config: CustomBrandingConfig;
  onChange: (newConfig: CustomBrandingConfig) => void;
  onReset: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function DesignerConsole({
  config,
  onChange,
  onReset,
  isOpen,
  setIsOpen
}: DesignerConsoleProps) {
  // Active editing tab in the config console
  const [activeTab, setActiveTab] = useState<"vertical" | "typography" | "color" | "layout" | "ai">("vertical");
  const [showCodeExport, setShowCodeExport] = useState(false);
  const [copied, setCopied] = useState(false);

  // AI copywriting input state
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiVibe, setAiVibe] = useState("Timeless, poetic, highly sophisticated");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeAiTarget, setActiveAiTarget] = useState<"hero-tagline" | "hero-subtitle" | "about-title" | "about-paragraph">("hero-tagline");

  // Call the server-side Gemini copywriting generator endpoint
  const handleGenerateAiCopy = async () => {
    setIsGenerating(true);
    try {
      const selectedVerticalName = VERTICALS_PRESETS.find(v => v.id === config.verticalId)?.name || "Luxury House";
      
      const response = await fetch("/api/generate-luxe-copy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          vertical: selectedVerticalName,
          prompt: aiPrompt,
          sectionType: activeAiTarget,
          styleVibe: aiVibe
        })
      });
      
      const data = await response.json();
      if (data.success && data.text) {
        const updateField: Partial<CustomBrandingConfig> = {};
        if (activeAiTarget === "hero-tagline") updateField.heroTagline = data.text;
        else if (activeAiTarget === "hero-subtitle") updateField.heroSubtitle = data.text;
        else if (activeAiTarget === "about-title") updateField.aboutTitle = data.text;
        else if (activeAiTarget === "about-paragraph") updateField.aboutParagraph = data.text;
        
        onChange({
          ...config,
          ...updateField
        });
      }
    } catch (err) {
      console.error("Failed to generate AI Copy:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const currentVertical = VERTICALS_PRESETS.find(v => v.id === config.verticalId);

  // XML / HTML Layout code generation for export
  const getHTMLTemplateCode = () => {
    const pal = COLOR_PALETTES.find(p => p.id === config.colorPaletteId) || COLOR_PALETTES[0];
    const fp = FONT_PAIRINGS.find(p => p.id === config.fontPairingId) || FONT_PAIRINGS[0];
    
    return `<!-- LuxeCraft Premium Website Template Blueprint -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.brandName || "Luxury Portfolio"}</title>
    <!-- Premium Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cinzel:wght@400;600&family=Syne:wght@400;800&family=Plus+Jakarta+Sans:wght@300;400;600&family=JetBrains+Mono:wght@300;400&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS (V4 Delivery structure) -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              serif: ['Cormorant Garamond', 'serif'],
              display: ['Cinzel', 'serif'],
              fashion: ['Syne', 'sans-serif'],
              sans: ['Plus Jakarta Sans', 'sans-serif'],
              mono: ['JetBrains Mono', 'monospace'],
            }
          }
        }
      }
    </script>
</head>
<body class="${pal.primary} ${pal.textPrimary} selection:bg-amber-500/30 selection:text-white overflow-x-hidden">

    <!-- Global Layout Frame: ${config.layoutVibe} theme -->
    <header class="w-full py-8 px-6 md:px-12 flex justify-between items-center ${config.layoutVibe === "minimal-wire" ? "border-b border-white/10" : ""}">
        <div class="tracking-[0.2em] font-light text-sm uppercase">${config.brandName}</div>
        <nav class="hidden md:flex gap-8 text-xs tracking-widest uppercase text-white/60">
            <a href="#heritage" class="hover:text-white transition">Heritage</a>
            <a href="#creations" class="hover:text-white transition">Creations</a>
            <a href="#consult" class="hover:text-white transition">Bespoke Inquiry</a>
        </nav>
    </header>

    <!-- Master Hero Section -->
    <section class="min-h-screen flex flex-col justify-center px-6 md:px-12 relative">
        <div class="max-w-4xl mx-auto text-center py-20 z-10">
            <span class="tracking-[0.4em] text-xs uppercase text-amber-500/80 mb-6 block font-mono">ESTABLISHED EST. 2026</span>
            <h1 class="${fp.headingClass} leading-tight mb-8">${config.heroTagline}</h1>
            <p class="max-w-xl mx-auto text-white/60 mt-4 leading-relaxed font-light text-sm md:text-base">${config.heroSubtitle}</p>
        </div>
    </section>
</body>
</html>`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getHTMLTemplateCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadBlueprintHTML = () => {
    const htmlCode = getHTMLTemplateCode();
    const blob = new Blob([htmlCode], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    
    // Create a personalized safe filename representing their luxurious brand
    const safeBrandName = config.brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "luxury-blueprint";
    link.setAttribute("download", `${safeBrandName}-atelier-template.html`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Floating Toggle Icon */}
      <button
        id="toggle_console_btn"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-stone-900 border border-amber-500/50 hover:border-amber-500 text-amber-400 rounded-full shadow-2xl backdrop-blur-md cursor-pointer transition-all duration-300 hover:scale-115 flex items-center justify-center group"
        title="Open Luxury Atelier Console"
      >
        {isOpen ? <X className="w-5 h-5" /> : (
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 animate-pulse text-amber-500" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-36 transition-all duration-500 ease-out text-xs font-semibold tracking-widest uppercase select-none pr-1">Atelier Editor</span>
          </div>
        )}
      </button>

      {/* Editor Drawer */}
      <div
        id="luxe_console_drawer"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#100f0d] border-l border-stone-800 shadow-2xl z-40 transform transition-transform duration-500 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-800 flex justify-between items-center bg-[#0e0d0c]">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h2 className="text-sm font-semibold tracking-[0.25em] text-[#f5f1ea] uppercase">Atelier Studio</h2>
            </div>
            <p className="text-[11px] text-[#ae9a80] tracking-wider mt-1">Professional Customizer & Blueprint Generator</p>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-stone-800 text-stone-400 hover:text-[#f5f1ea] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-stone-800 text-stone-400 bg-[#0e0d0c] text-[10px] tracking-widest uppercase overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("vertical")}
            className={`flex-1 min-w-[70px] py-3 text-center transition-all ${
              activeTab === "vertical" ? "text-amber-400 border-b-2 border-amber-500 bg-stone-900/40" : "hover:text-stone-200"
            }`}
          >
            Sectors
          </button>
          <button
            onClick={() => setActiveTab("typography")}
            className={`flex-1 min-w-[90px] py-3 text-center transition-all ${
              activeTab === "typography" ? "text-amber-400 border-b-2 border-amber-500 bg-stone-900/40" : "hover:text-stone-200"
            }`}
          >
            Typeface
          </button>
          <button
            onClick={() => setActiveTab("color")}
            className={`flex-1 min-w-[70px] py-3 text-center transition-all ${
              activeTab === "color" ? "text-amber-400 border-b-2 border-amber-500 bg-stone-900/40" : "hover:text-stone-200"
            }`}
          >
            Palette
          </button>
          <button
            onClick={() => setActiveTab("layout")}
            className={`flex-1 min-w-[80px] py-3 text-center transition-all ${
              activeTab === "layout" ? "text-amber-400 border-b-2 border-amber-500 bg-stone-900/40" : "hover:text-stone-200"
            }`}
          >
            Layouts
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex-1 min-w-[60px] py-3 text-center transition-all flex items-center justify-center gap-1 ${
              activeTab === "ai" ? "text-amber-400 border-b-2 border-amber-500 bg-stone-900/40" : "hover:text-stone-200"
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" /> Copy
          </button>
        </div>

        {/* Panels Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 select-none">
          {/* SECS: vertical tab */}
          {activeTab === "vertical" && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-[11px] font-mono tracking-widest text-[#ae9a80] uppercase">1. Luxury Industry Vertical</div>
              <div className="grid grid-cols-1 gap-2">
                {VERTICALS_PRESETS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      onChange({
                        ...config,
                        verticalId: v.id,
                        brandName: v.name,
                        heroTagline: v.tagline,
                        heroSubtitle: v.subtitle,
                        aboutTitle: v.aboutTitle,
                        aboutParagraph: v.aboutParagraph,
                        experienceQuote: v.experienceQuote,
                        customServices: v.services.map(ser => ({
                          id: ser.id,
                          title: ser.title,
                          description: ser.description,
                          price: ser.price
                        }))
                      });
                    }}
                    className={`p-4 rounded-lg border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                      config.verticalId === v.id
                        ? "bg-amber-500/5 border-amber-500/60"
                        : "bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/80"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold tracking-wider text-[#f5f1ea]">{v.name}</span>
                      {config.verticalId === v.id && <span className="text-[10px] uppercase tracking-widest text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded">Active</span>}
                    </div>
                    <span className="text-[11px] text-stone-500 italic mt-0.5 line-clamp-1">"{v.tagline}"</span>
                  </button>
                ))}
              </div>

              {/* Brand Name custom edit */}
              <div className="space-y-2 pt-4 border-t border-stone-800">
                <label className="text-[11px] font-mono tracking-widest text-[#ae9a80] uppercase">Maison/House Brand Name</label>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => onChange({ ...config, brandName: e.target.value })}
                  className="w-full bg-[#171614] border border-stone-800 focus:border-amber-550 focus:outline-none rounded p-3 text-xs text-[#f5f1ea] tracking-widest uppercase font-display"
                />
              </div>
            </div>
          )}

          {/* TAB: Typography */}
          {activeTab === "typography" && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-[11px] font-mono tracking-widest text-[#ae9a80] uppercase">2. Editorial Typography Pairing</div>
              <div className="grid grid-cols-1 gap-3">
                {FONT_PAIRINGS.map((fp) => (
                  <button
                    key={fp.id}
                    onClick={() => onChange({ ...config, fontPairingId: fp.id })}
                    className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                      config.fontPairingId === fp.id
                        ? "bg-amber-500/5 border-amber-500/60"
                        : "bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/80"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold tracking-wider text-[#f5f1ea]">{fp.name}</span>
                      {config.fontPairingId === fp.id && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    {/* Visual preview list */}
                    <div className="p-2.5 bg-[#171614] rounded space-y-1.5 border border-stone-800/40">
                      <span className={`block text-lg text-white font-serif tracking-tight ${fp.id === 'brutalist' ? 'font-display' : fp.id === 'fashion' ? 'font-fashion lowercase text-base font-bold' : ''}`}>
                        Sculpture Of Time
                      </span>
                      <span className="block text-[10px] text-stone-500 tracking-wider">
                        Pure micro-mechanical details assembled with perfect care.
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Palette */}
          {activeTab === "color" && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-[11px] font-mono tracking-widest text-[#ae9a80] uppercase">3. Luxury Accent Color Scheme</div>
              <div className="grid grid-cols-1 gap-3">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.id}
                    onClick={() => onChange({ ...config, colorPaletteId: palette.id })}
                    className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                      config.colorPaletteId === palette.id
                        ? "bg-amber-500/5 border-amber-500/60"
                        : "bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/80"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold tracking-wider text-[#f5f1ea]">{palette.name}</span>
                      {config.colorPaletteId === palette.id && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    {/* Visual bar of colors */}
                    <div className="flex gap-1.5 h-7 w-full rounded overflow-hidden">
                      <div className={`flex-1 ${palette.primary} border-r border-[#222]`} title="Background" />
                      <div className={`flex-1 ${palette.secondary}`} title="Secondary Background" />
                      <div className="w-8 flex items-center justify-center bg-stone-950 font-serif text-[10px] text-stone-400">
                        AA
                      </div>
                      <div className={`w-12 border-l border-neutral-900 flex items-center justify-center`} style={{ backgroundColor: palette.accent.split('[')[1].split(']')[0] }} title="Accent Accent Color">
                        <span className={`text-[10px] mix-blend-difference font-semibold`}>💎</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB: Layout */}
          {activeTab === "layout" && (
            <div className="space-y-4 animate-fade-in">
              <div className="text-[11px] font-mono tracking-widest text-[#ae9a80] uppercase">4. Architectural Layout Alignment</div>
              <div className="grid grid-cols-1 gap-3">
                {(["pristine", "minimal-wire", "fluid-asymmetric"] as LayoutVibe[]).map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => onChange({ ...config, layoutVibe: vibe })}
                    className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                      config.layoutVibe === vibe
                        ? "bg-amber-500/5 border-amber-500/60"
                        : "bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/80"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-semibold tracking-wider text-[#f5f1ea] capitalize">{vibe.replace("-", " ")} Blueprint</span>
                      {config.layoutVibe === vibe && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <span className="text-[11px] text-stone-500 tracking-wide block leading-relaxed xl:w-5/6">
                      {vibe === "pristine" && "Absolute harmony, subtle drop shadows, seamless and centered layouts emphasizing rich imagery and spacious whitespace."}
                      {vibe === "minimal-wire" && "Structured, high-contrast wireframe lines, precise coordinates, grid framing borders like high-end blueprint drawings."}
                      {vibe === "fluid-asymmetric" && "Expressive luxury editorial look with staggered columns, offset text items, and majestic asymmetrical balances."}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB: AI copywrite helper */}
          {activeTab === "ai" && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-[11px] font-mono tracking-widest text-[#ae9a80] uppercase">5. Brand Copywriter (Gemini AI)</span>
              </div>
              
              <div className="text-[11px] text-stone-500 leading-relaxed bg-stone-900/30 p-3 rounded-lg border border-stone-900">
                Instruct the AI Luxury Creative Director to craft tailored, prestigious brand taglines, philosophies, or descriptions.
              </div>

              {/* Text Area Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase text-stone-400">Context, Inspiration or Custom Concept</label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g., obsidian volcano hot springs, minimalist, slow architecture of ancient cement..."
                  rows={3}
                  className="w-full bg-[#171614] border border-stone-800 rounded p-3 text-xs text-[#f5f1ea] focus:border-amber-500/60 focus:outline-none placeholder-stone-600 font-sans tracking-wide leading-relaxed resize-none"
                />
              </div>

              {/* Creative Tone selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase text-stone-400">Copywriting Theme/Vibe</label>
                <select
                  value={aiVibe}
                  onChange={(e) => setAiVibe(e.target.value)}
                  className="w-full bg-[#171614] border border-stone-800 rounded p-3 text-xs text-[#f5f1ea] focus:border-amber-500 focus:outline-none font-sans"
                >
                  <option value="Timeless, poetic, highly sophisticated">Poetic & Deep</option>
                  <option value="Avant-garde, bold, minimal, clean">Minimalist & Architectural</option>
                  <option value="Monolithic, dark, heavy material prestige">Monolithic & Heavy</option>
                  <option value="Exquisite, celestial, soft tranquility">Luminous Restoration</option>
                </select>
              </div>

              {/* Selection of copy block target */}
              <div className="space-y-2">
                <label className="text-[10px] tracking-wider uppercase text-stone-400">Target Segment to Update</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["hero-tagline", "hero-subtitle", "about-title", "about-paragraph"] as const).map((tgt) => (
                    <button
                      key={tgt}
                      type="button"
                      onClick={() => setActiveAiTarget(tgt)}
                      className={`py-2 px-3 text-left rounded border text-[10px] font-mono tracking-tight capitalize transition-all cursor-pointer ${
                        activeAiTarget === tgt 
                          ? "bg-amber-500/10 border-amber-500/50 text-amber-300" 
                          : "bg-stone-900/60 border-stone-850 text-stone-400 hover:border-stone-700"
                      }`}
                    >
                      {tgt.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleGenerateAiCopy}
                disabled={isGenerating}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 disabled:text-stone-500 text-stone-950 font-semibold tracking-[0.2em] text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 active:scale-98"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Sculpting prose...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Couture Copy</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Console Action Footer */}
        <div className="p-6 border-t border-stone-800 bg-[#0e0d0c] space-y-3">
          <div className="space-y-2">
            <button
              onClick={downloadBlueprintHTML}
              className="w-full py-2.5 bg-[#C5A059] hover:bg-[#b08b46] text-black font-semibold text-[10px] tracking-widest uppercase rounded flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 shadow-md shadow-amber-500/10"
            >
              <Download className="w-3.5 h-3.5" />
              Download Website (HTML)
            </button>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onReset}
                className="py-2.5 px-3 border border-stone-850 hover:border-stone-700 text-stone-400 hover:text-white text-[10px] tracking-widest uppercase rounded flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              
              <button
                onClick={() => setShowCodeExport(true)}
                className="py-2.5 px-3 bg-[#1e1d1a] border border-stone-850 hover:border-stone-700 text-[#C5A059] hover:text-[#e4be78] text-[10px] tracking-widest uppercase rounded flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-95"
              >
                <Code className="w-3.5 h-3.5" />
                View Code
              </button>
            </div>
          </div>
          
          <div className="text-[9px] text-stone-600 text-center font-mono tracking-wider pt-1">
            Meticulously customized to absolute excellence
          </div>
        </div>
      </div>

      {/* Code Blueprint Modal overlay */}
      {showCodeExport && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-55 p-4 backdrop-blur-md animate-fade-in select-text">
          <div className="bg-[#100f0d] border border-stone-800 rounded-lg w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="p-5 border-b border-stone-800 flex justify-between items-center bg-[#0d0c0a]">
              <div>
                <h3 className="text-white text-xs font-semibold tracking-widest uppercase flex items-center gap-2">
                  <Code className="w-3.5 h-3.5 text-amber-500" />
                  Maison Blueprint Code
                </h3>
                <p className="text-[10px] text-stone-500 tracking-wide mt-1">Ready-to-use premium HTML page with design settings</p>
              </div>
              <button 
                onClick={() => setShowCodeExport(false)}
                className="p-1 hover:bg-stone-800 rounded text-stone-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Code body */}
            <div className="flex-1 overflow-y-auto p-5 bg-[#080807] font-mono text-xs text-stone-400 border-b border-stone-850">
              <pre className="whitespace-pre-wrap select-text leading-relaxed text-[11px] text-emerald-400/90">{getHTMLTemplateCode()}</pre>
            </div>

            {/* Modal Action footer */}
            <div className="p-4 bg-[#0d0c0a] flex justify-between items-center">
              <span className="text-[10px] text-stone-500 font-mono tracking-wider">
                Est. 2026. Designed with pure quietness.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCodeExport(false)}
                  className="px-4 py-2 border border-stone-800 text-stone-400 hover:text-white text-xs uppercase tracking-widest rounded cursor-pointer transition"
                >
                  Close
                </button>
                
                <button
                  onClick={downloadBlueprintHTML}
                  className="px-4 py-2 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black text-xs uppercase tracking-widest rounded font-medium cursor-pointer transition flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download HTML
                </button>

                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-[#C5A059] hover:bg-[#b08b46] text-black text-xs uppercase tracking-widest rounded font-medium cursor-pointer transition flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-3.5 h-3.5" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
