import React, { useState } from "react";
import { 
  motion, AnimatePresence 
} from "motion/react";
import { 
  ArrowRight, Calendar, Mail, FileText, Phone, Send, Info, CheckCircle2, Clock, Globe, ArrowDown, MapPin, Sparkle, RefreshCw
} from "lucide-react";
import { CustomBrandingConfig } from "../types";
import { FONT_PAIRINGS, COLOR_PALETTES, VERTICALS_PRESETS } from "../data";

interface LuxuryTemplateProps {
  config: CustomBrandingConfig;
}

export default function LuxuryTemplate({ config }: LuxuryTemplateProps) {
  // Find design matching properties based on active ID
  const activeVertical = VERTICALS_PRESETS.find(v => v.id === config.verticalId) || VERTICALS_PRESETS[0];
  const activePalette = COLOR_PALETTES.find(p => p.id === config.colorPaletteId) || COLOR_PALETTES[0];
  const activeFont = FONT_PAIRINGS.find(f => f.id === config.fontPairingId) || FONT_PAIRINGS[0];

  // Booking reservation form local state
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [inquireStatus, setInquireStatus] = useState<"idle" | "sending" | "success">("idle");
  const [selectedInquiryService, setSelectedInquiryService] = useState<string>("");

  // Booking submit response handler
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail) return;
    setInquireStatus("sending");
    
    setTimeout(() => {
      setInquireStatus("success");
      // Resets after some time
      setTimeout(() => {
        setInquireStatus("idle");
        setBookingName("");
        setBookingEmail("");
        setBookingDate("");
        setBookingNotes("");
      }, 5000);
    }, 1500);
  };

  const currentThemeHex = activePalette.accent.includes("[") 
    ? activePalette.accent.split("[")[1].split("]")[0] 
    : "#c5a880";

  return (
    <div 
      id="luxury_master_container"
      className={`min-h-screen transition-all duration-700 ease-in-out ${activePalette.primary} ${activePalette.textPrimary} relative pb-20 selection:bg-amber-500/20 selection:text-white`}
    >
      {/* Dynamic Background decorative grid/lines based on layout vibe */}
      {config.layoutVibe === "minimal-wire" && (
        <div id="grid_lines_background" className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-color-dodge opacity-15">
          <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-[#666]" />
          <div className="absolute top-0 bottom-0 right-12 w-[1px] bg-[#666]" />
          <div className="absolute top-48 left-0 right-0 h-[1px] bg-[#666]" />
          <div className="absolute bottom-48 left-0 right-0 h-[1px] bg-[#666]" />
        </div>
      )}

      {/* Floating subtle ambient lights for pristine theme */}
      {config.layoutVibe === "pristine" && (
        <div id="ambient_orbs" className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute top-2/3 right-1/4 w-80 h-80 bg-stone-500/5 rounded-full blur-[100px] mix-blend-screen" />
        </div>
      )}

      {/* Global Framed border for wireframe setup */}
      {config.layoutVibe === "minimal-wire" && (
        <div id="outer_wire_frame" className="fixed inset-4 border border-white/5 pointer-events-none z-30 hidden md:block" />
      )}

      {/* HEADER SECTION */}
      <header 
        id="luxury_header"
        className={`w-full py-8 px-6 md:px-12 backdrop-blur-sm z-20 relative flex flex-col md:flex-row justify-between items-center gap-4 ${
          config.layoutVibe === "minimal-wire" ? `border-b ${activePalette.border}` : ""
        }`}
      >
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-1.5"
        >
          {config.layoutVibe === "minimal-wire" && <span className="text-[10px] font-mono text-stone-500 mr-2">SYS.MOD:01</span>}
          <span 
            className={`tracking-[0.3em] font-light text-base md:text-lg uppercase text-transparent bg-clip-text bg-gradient-to-r ${
              config.colorPaletteId === "obsidian" ? "from-white via-indigo-200 to-white" : "from-stone-100 via-amber-200 to-stone-50"
            }`}
            style={{ fontFamily: config.fontPairingId === "brutalist" ? '"Cinzel", serif' : '"Plus Jakarta Sans", sans-serif' }}
          >
            {config.brandName || "AURA"}
          </span>
          {config.layoutVibe === "pristine" && <Sparkle className="w-3.5 h-3.5 text-amber-400 rotate-12 ml-1" />}
        </motion.div>

        {/* Navigation lists with active styling */}
        <motion.nav 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex items-center gap-6 md:gap-8 text-[10px] md:text-xs tracking-[0.25em] uppercase text-stone-400 font-mono"
        >
          <a href="#heritage" className="hover:text-white transition duration-300 relative group py-1">
            Heritage
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-400 group-hover:w-full transition-all duration-300" />
          </a>
          <a href="#creation" className="hover:text-white transition duration-300 relative group py-1">
            Creations
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-400 group-hover:w-full transition-all duration-300" />
          </a>
          <a 
            href="#inquire" 
            className={`px-5 py-2 border select-none transition-all duration-300 font-mono text-[10px] tracking-widest`}
            style={{ 
              borderColor: currentThemeHex, 
              color: currentThemeHex,
              backgroundColor: "transparent"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = currentThemeHex;
              e.currentTarget.style.color = "#000000";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = currentThemeHex;
            }}
          >
            Inquire
          </a>
        </motion.nav>
      </header>

      {/* HERO SECTION */}
      <section 
        id="luxury_hero" 
        className="min-h-[85vh] flex flex-col justify-center px-6 md:px-12 relative z-10 py-16"
      >
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero text branding information */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2">
                <span className={`block h-[1px] w-8 ${activePalette.border}`} style={{ backgroundColor: currentThemeHex }} />
                <span className={`text-[10px] md:text-xs tracking-[0.4em] uppercase ${activeFont.monospaceClass} ${activePalette.accentText}`}>
                  Exclusive Collection . 2026 Edition
                </span>
              </div>
              <h1 className={`${activeFont.headingClass} text-white leading-tight font-display tracking-wide`}>
                {config.heroTagline}
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className={`${activeFont.bodyClass} max-w-xl text-[#ae9a80]/90 font-light`}
            >
              {config.heroSubtitle}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex items-center gap-4 pt-4"
            >
              <a 
                id="hero_primary_cta"
                href="#creation" 
                className={`px-8 py-4 tracking-widest text-[11px] uppercase transition-all duration-300 flex items-center gap-2 group cursor-pointer ${
                  config.colorPaletteId === "champagne"
                    ? "bg-[#C5A059] text-black font-bold hover:bg-[#b08b46] border border-[#C5A059]"
                    : config.layoutVibe === "minimal-wire" 
                    ? "border-[#eee] bg-white text-stone-950 hover:bg-stone-900 hover:text-white"
                    : `border-[#ae9a80]/40 hover:border-[#ae9a80] text-[#f5f1ea] hover:bg-stone-900/30`
                }`}
              >
                Explore Portfolio
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <a 
                id="hero_secondary_cta"
                href="#inquire" 
                className="text-[11px] tracking-widest uppercase text-stone-400 hover:text-white transition duration-300 font-mono py-2 py-px flex items-center gap-1.5"
              >
                Inquire Advisory
              </a>
            </motion.div>
          </div>

          {/* Hero image visual container - framed based on theme vibe */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Sleek Design Custom Framing Corners */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-[#C5A059]/30 pointer-events-none z-20"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-[#C5A059]/30 pointer-events-none z-20"></div>

            <div className={`relative w-full aspect-[4/5] overflow-hidden ${
              config.layoutVibe === "minimal-wire" 
                ? `p-3 border ${activePalette.border} rounded-none` 
                : "rounded-lg shadow-2xl"
            }`}>
              <div className="w-full h-full overflow-hidden relative group">
                {/* Overlay with subtle lux gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent z-10 mix-blend-multiply" />
                <img 
                  src={activeVertical.heroImage} 
                  alt={config.brandName || "Luxury Hero Mock"} 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-[0%] transition-all duration-[2000ms] group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              
                {/* Floating label */}
                <div className="absolute bottom-6 left-6 z-20 font-mono text-[10px] tracking-widest uppercase bg-stone-950/80 backdrop-blur-md border border-white/10 px-4 py-2">
                  {activeVertical.id === 'watch' ? 'CALIBER MK II' : activeVertical.id === 'resort' ? 'VILLA VIII' : 'PROJECT: MONOLITH'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tiny downward interactive indicator */}
        <div className="flex justify-center mt-12">
          <motion.a 
            href="#heritage"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2 text-[10px] font-mono tracking-widest text-stone-550 hover:text-white transition"
          >
            SCP.HERITAGE
            <ArrowDown className="w-3.5 h-3.5 text-amber-500" />
          </motion.a>
        </div>
      </section>

      {/* HERITAGE & PHILOSOPHY */}
      <section 
        id="heritage" 
        className={`py-24 md:py-32 px-6 md:px-12 relative z-10 ${
          config.layoutVibe === "minimal-wire" ? `border-t border-b ${activePalette.border}` : ""
        } ${activePalette.secondary}`}
      >
        <div className="max-w-6xl mx-auto">
          {/* Asymmetric or Grid Titles */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 lg:mb-24 items-baseline">
            <h2 className={`lg:col-span-5 text-stone-500 ${activeFont.monospaceClass}`}>
              [01] // HERITAGE & ORIGINS
            </h2>
            <div className="lg:col-span-7">
              <h3 className={`${activeFont.headingClass} text-[#f2edd5]`}>
                {config.aboutTitle}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Split images based on asymmetrical layout vibe */}
            {config.layoutVibe === "fluid-asymmetric" ? (
              <div className="lg:col-span-6 space-y-12 lg:-translate-y-8">
                <div className="relative aspect-[3/4] overflow-hidden rounded-none border-l border-amber-500/20 pl-4">
                  <img 
                    src={activeVertical.aboutImage1} 
                    alt="Heritage Material Close-up" 
                    className="w-full h-full object-cover shadow-2xl scale-102 hover:scale-105 transition duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-[10px] text-stone-400 font-mono mt-3 text-right italic font-light">
                    The slow calibration of form.
                  </div>
                </div>
              </div>
            ) : (
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className={`aspect-[4/5] overflow-hidden ${config.layoutVibe === "minimal-wire" ? `border ${activePalette.border} p-1.5` : "rounded-lg"}`}>
                  <img 
                    src={activeVertical.aboutImage1} 
                    alt="Detail 1" 
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={`aspect-[4/5] overflow-hidden mt-8 ${config.layoutVibe === "minimal-wire" ? `border ${activePalette.border} p-1.5` : "rounded-lg"}`}>
                  <img 
                    src={activeVertical.aboutImage2} 
                    alt="Detail 2" 
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            )}

            {/* Heritage narrative prose text */}
            <div className="lg:col-span-6 space-y-8 pl-0 lg:pl-12">
              <p className={`${activeFont.bodyClass} leading-relaxed text-[#bcaea1] font-light text-justify`}>
                {config.aboutParagraph}
              </p>
              
              <div className="pt-6 border-t border-stone-800 space-y-4">
                <h4 className={`text-xs tracking-widest uppercase text-stone-400 ${activeFont.monospaceClass}`}>The Uncompromising Commitments</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs text-stone-400 font-light">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Bespoke Personal Commission
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Ultra-rare raw sourcing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Generate lifetime warranty
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Slow, ethical creation loop
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIONS / SERVICES SECTION */}
      <section 
        id="creation" 
        className="py-24 md:py-32 px-6 md:px-12 relative z-10"
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 border-b border-stone-800 pb-8">
            <div>
              <span className={`text-[10px] font-mono text-stone-500 uppercase tracking-widest ${activeFont.monospaceClass}}`}>[02] // EXHIBIT</span>
              <h2 className={`${activeFont.headingClass} mt-2 text-white`}>{activeVertical.serviceTitle}</h2>
            </div>
            <p className="text-stone-500 text-xs tracking-wider uppercase font-mono mt-2 md:mt-0">
              Limited Commissions Available
            </p>
          </div>

          {/* Grid creation items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activeVertical.services.map((item, index) => {
              // Read custom override if user updated via designer console
              const customMatch = config.customServices.find(cs => cs.id === item.id);
              const activeTitle = customMatch?.title || item.title;
              const activeDesc = customMatch?.description || item.description;
              const activePrice = customMatch?.price || item.price;

              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.8 }}
                  className={`flex flex-col h-full bg-[#131210]/40 group border transition-all duration-500 ${
                    config.layoutVibe === "minimal-wire" 
                      ? `${activePalette.border} p-4 rounded-none hover:bg-white/5` 
                      : "border-stone-850 p-6 rounded-lg hover:border-[#ae9a80]/30 hover:shadow-2xl hover:bg-stone-900/10"
                  }`}
                >
                  {/* Decorative number tag */}
                  <div className="font-mono text-[10px] text-stone-600 mb-3 tracking-widest">
                    MODEL_NO // 00{index+1}
                  </div>

                  {/* Service image */}
                  <div className={`aspect-square w-full overflow-hidden mb-6 ${
                    config.layoutVibe === "minimal-wire" ? "" : "rounded"
                  }`}>
                    <img 
                      src={item.image} 
                      alt={activeTitle} 
                      className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-108 grayscale-[20%] group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info text fields */}
                  <div className="flex-1 space-y-3">
                    <h3 className="font-serif text-lg tracking-wide text-white group-hover:text-amber-400 transition-colors duration-300">
                      {activeTitle}
                    </h3>
                    <p className="text-xs text-stone-400 font-light leading-relaxed line-clamp-3">
                      {activeDesc}
                    </p>
                  </div>

                  {/* Pricing and Action click reservation */}
                  <div className="pt-6 mt-6 border-t border-stone-800 flex justify-between items-center bg-transparent">
                    <span className="font-mono text-xs tracking-wider text-amber-500 font-medium">
                      {activePrice}
                    </span>
                    <a
                      href="#inquire"
                      onClick={() => {
                        setSelectedInquiryService(activeTitle);
                      }}
                      className="text-[10px] font-mono tracking-widest text-[#ae9a80] group-hover:text-white transition duration-300 flex items-center gap-1 uppercase"
                    >
                      Bespoke Select <ArrowRight className="w-3" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GUEST REVIEWS / QUOTE EMBELLISHMENT */}
      <section 
        id="reviews_highlights" 
        className={`py-20 bg-gradient-to-b from-[#100f0d] to-[#040404] text-center px-6 ${
          config.layoutVibe === "minimal-wire" ? "border-t border-b border-white/5" : ""
        }`}
      >
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs tracking-[0.4em] uppercase text-stone-600 font-mono flex items-center justify-center gap-2">
            ✦ PROVENANCE
          </span>
          <p className="text-lg md:text-2xl font-serif italic text-stone-200 leading-relaxed font-light font-serif">
            "{config.experienceQuote}"
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 bg-amber-500" />
            <span className="text-[10px] tracking-widest uppercase font-mono text-[#c5a880]">
              {activeVertical.experienceAuthor}
            </span>
            <div className="h-[1px] w-6 bg-amber-500" />
          </div>
        </div>
      </section>

      {/* BESPOKE RESERVATION CONSULTATION FORM */}
      <section 
        id="inquire" 
        className="py-24 md:py-32 px-6 md:px-12 relative z-10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form Left intro text */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-8">
              <span className="text-[10px] text-stone-550 font-mono uppercase tracking-widest">[03] // PRIVATE INQUIRY</span>
              <h2 className={`${activeFont.headingClass} text-white`}>The Atelier Desk</h2>
              <p className="text-stone-400 text-xs md:text-sm font-light leading-relaxed">
                Connect deeply with our private concierge team. Provide your contact details, select a date of preference, and we will arrange a secure digital atelier preview to calibrate your commission.
              </p>

              <div className="space-y-3.5 pt-6 text-xs text-stone-400 font-mono">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-500/70" />
                  <span>Response Time: Within 2 Hours</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500/70" />
                  <span>Atelier: Paris / Zurich / Tokyo / Digital</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-amber-500/70" />
                  <span>Phone: +41 (44) 932-CLASSIC</span>
                </div>
              </div>
            </div>

            {/* Inquire Active Interactive Form */}
            <div className="lg:col-span-7 bg-[#141311]/40 border border-stone-850 p-6 md:p-8 rounded-lg relative overflow-hidden backdrop-blur-sm shadow-2xl">
              <AnimatePresence mode="wait">
                {inquireStatus === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-16 text-center space-y-4"
                  >
                    <div className="inline-flex items-center justify-center p-3 rounded-full bg-amber-500/10 text-amber-300">
                      <CheckCircle2 className="w-8 h-8 animate-pulse text-amber-500" />
                    </div>
                    <h3 className="font-serif text-xl tracking-wide text-white">Your Inquiry is Received</h3>
                    <p className="text-xs text-stone-400 font-light max-w-sm mx-auto leading-relaxed">
                      Luxe Atelier has securely queued your interest for {bookingDate || "your calendar priority"}. A dedicated curator will address you via {bookingEmail} promptly.
                    </p>
                    <div className="text-[9px] text-[#ae9a80] font-mono tracking-widest uppercase bg-stone-900/50 p-2 border border-stone-850 rounded max-w-[200px] mx-auto">
                      ID // UX_QUE_023
                    </div>
                  </motion.div>
                ) : (
                  <motion.form 
                    onSubmit={handleInquirySubmit}
                    className="space-y-6"
                  >
                    {/* Selected Service pre-population */}
                    {selectedInquiryService && (
                      <div className="bg-[#1b1916] border border-stone-800 p-3 rounded flex items-center justify-between text-xs text-stone-300">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          <span>Interest: <strong>{selectedInquiryService}</strong></span>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => setSelectedInquiryService("")}
                          className="text-stone-500 hover:text-white transition uppercase text-[10px] font-mono cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    {/* Form row 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] tracking-widest uppercase text-stone-400 font-mono">Full Name</label>
                        <input
                          type="text"
                          required
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          placeholder="e.g., Jean-Luc Sterling"
                          className="w-full bg-[#171614] border border-stone-850 p-3 text-xs text-white focus:outline-none focus:border-amber-550 focus:bg-stone-900 transition rounded"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] tracking-widest uppercase text-stone-400 font-mono">Direct Email Address</label>
                        <input
                          type="email"
                          required
                          value={bookingEmail}
                          onChange={(e) => setBookingEmail(e.target.value)}
                          placeholder="e.g., jl@sterling.com"
                          className="w-full bg-[#171614] border border-stone-850 p-3 text-xs text-white focus:outline-none focus:border-amber-550 focus:bg-stone-900 transition rounded"
                        />
                      </div>
                    </div>

                    {/* Booking Date selection */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] tracking-widest uppercase text-stone-400 font-mono">Acuteness Preference Date</label>
                      <div className="relative">
                        <input
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-[#171614] border border-stone-850 p-3 text-xs text-white focus:outline-none focus:border-amber-550 focus:bg-stone-900 transition rounded relative z-10"
                        />
                      </div>
                    </div>

                    {/* Custom Request message context */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] tracking-widest uppercase text-stone-400 font-mono">Confidential Commission Details</label>
                      <textarea
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        placeholder="Detail any architectural measurements, custom horology ideas, spatial layouts, or bespoke requests..."
                        rows={4}
                        className="w-full bg-[#171614] border border-stone-850 p-3 text-xs text-white focus:outline-none focus:border-amber-550 focus:bg-stone-900 transition rounded font-sans leading-relaxed resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={inquireStatus === "sending"}
                      className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:bg-stone-850 text-stone-950 font-bold tracking-[0.25em] text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 active:scale-98"
                    >
                      {inquireStatus === "sending" ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Dispatching Secure Transmission...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Bespoke Inquiry</span>
                        </>
                      )}
                    </button>

                    <div className="text-center">
                      <span className="text-[9px] text-stone-600 font-mono tracking-widest uppercase">
                        🔒 End-to-End Encrypted Secure Atelier Channel
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER BRASS AND INTENT */}
      <footer 
        id="luxury_footer" 
        className="pt-20 pb-12 border-t border-stone-850 max-w-6xl mx-auto px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1 info */}
          <div className="space-y-4">
            <span className="text-xs tracking-widest text-stone-200 font-semibold uppercase">{config.brandName || "AURA"}</span>
            <p className="text-[11px] text-stone-500 leading-relaxed font-light font-mono">
              Couture website templates & design systems crafted for high autonomy. Designed in Paris, hosted globally.
            </p>
          </div>

          {/* Column 2 links */}
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.2em] text-stone-400 uppercase font-mono">The Portfolios</span>
            <ul className="space-y-2 text-[11px] text-stone-500 font-light">
              <li><span className="hover:text-white cursor-pointer transition">Aura Luxury Resort</span></li>
              <li><span className="hover:text-white cursor-pointer transition">Aethel Fine Horology</span></li>
              <li><span className="hover:text-white cursor-pointer transition">Vanguard Architecture</span></li>
              <li><span className="hover:text-white cursor-pointer transition">Maison Haute Clothing</span></li>
            </ul>
          </div>

          {/* Column 3 details */}
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.2em] text-stone-400 uppercase font-mono">The Studio Desk</span>
            <ul className="space-y-2 text-[11px] text-stone-500 font-light">
              <li>Maison de l'Avenue des Champs-Élysées</li>
              <li>8001 Zürich, Bahnhofstrasse</li>
              <li>Minato-ku, Tokyo, Roppongi</li>
            </ul>
          </div>

          {/* Column 4 developer telemetry detail */}
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.2em] text-stone-400 uppercase font-mono font-bold">Atelier Blueprint</span>
            <div className="bg-[#131210]/60 border border-stone-850/60 p-3 rounded font-mono text-[9px] text-stone-550 space-y-1">
              <div>Vibe: <span className="text-amber-400 capitalize">{config.layoutVibe}</span></div>
              <div>Type: <span className="text-stone-300 capitalize">{config.fontPairingId}</span></div>
              <div>Palette: <span className="text-stone-300 capitalize">{config.colorPaletteId}</span></div>
            </div>
          </div>
        </div>

        {/* Bottom footer credit bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-stone-550 border-t border-stone-900 pt-8 gap-4">
          <div className="font-mono">
            &copy; 2026 {config.brandName || "AURA"} ATELIER. ALL PRESTIGE PRESERVED.
          </div>
          <div className="flex gap-6 font-mono">
            <span className="hover:text-white cursor-pointer transition">TERMS OF COMPOSURE</span>
            <span className="hover:text-white cursor-pointer transition">CONCEALMENT POLICY</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
