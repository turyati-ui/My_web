import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client to avoid crashes if API key is not present initially
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY is not defined. Falling back to local/static responses.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// System instructions for the luxury creative director AI
const COPIWRITER_SYSTEM = `You are an elite, award-winning Luxury Creative Director and Brand Copywriter for high-end boutique houses.
Your tone is deeply evocative, rich, poetic, highly sophisticated, mysterious, and evokes absolute prestige, timeless heritage, and meticulous craftsmanship.
Avoid common clichés, marketing jargon, exclamation points, and loud sales pitches. Write with quiet, understated, confident prestige.
Generate ONLY the requested text. No surrounding commentary, no markdown boxes (unless specifically requested), no conversational preambles. Just return the generated text directly.`;

// API Endpoint for generating bespoke luxury copy
app.post("/api/generate-luxe-copy", async (req, res) => {
  const { vertical, prompt, sectionType, styleVibe } = req.body;

  if (!vertical || !sectionType) {
    return res.status(400).json({ error: "Vertical and Section Type are required." });
  }

  const client = getGeminiClient();
  if (!client) {
    // If no key is set, return a high-quality mock luxury copy based on the request so the app is always functional!
    return res.json({
      success: true,
      text: getFallbackLuxuryCopy(vertical, sectionType, prompt),
      isFallback: true,
    });
  }

  try {
    const userPrompt = `
      Create a luxurious ${sectionType} for a high-end brand in the "${vertical}" sector.
      Additional brand context / theme: "${prompt || "elegant, classic, high prestige"}"
      Style details of the copy: "${styleVibe || "poetic and timeless"}"
      
      Requirements for ${sectionType}:
      ${getSectionRequirements(sectionType)}
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: COPIWRITER_SYSTEM,
        temperature: 0.85,
      },
    });

    const generatedText = response.text?.trim() || "An unwritten masterpiece of timeless elegance.";
    return res.json({ success: true, text: generatedText, isFallback: false });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.json({
      success: true,
      text: getFallbackLuxuryCopy(vertical, sectionType, prompt) + " (Mock Preview Mode)",
      isFallback: true,
      rawError: err.message,
    });
  }
});

// Helper for requirements based on text slot
function getSectionRequirements(sectionType: string): string {
  switch (sectionType) {
    case "hero-tagline":
      return "A single, majestic, high-impact headline or tagline (3 to 8 words). Extremely impactful, poetic, evoking grand visual imagery or timeless quality.";
    case "hero-subtitle":
      return "A secondary descriptive sentence (12 to 18 words) that expands on the tagline with sophisticated prose. Adds detail about heritage, craft, or location.";
    case "about-title":
      return "A short premium section heading (2 to 4 words) representing the house heritage or core philosophy.";
    case "about-paragraph":
      return "A beautiful, evocative editorial paragraph (50 to 80 words) speaking to the meticulous craft, slow design, legacy, or sensory experience of the brand.";
    case "service-item":
      return "A short name and refined description (15 to 25 words) for an elite, tailored service, exclusive product, range, or high-end bespoke offering.";
    case "experience-highlight":
      return "A brief descriptive review or sensory quote (20 to 30 words) evoking the absolute perfection of participating in a brand moment.";
    default:
      return "An exquisite piece of copy suited for a high-end designer workspace.";
  }
}

// Beautiful hard-coded luxurious fallback text in case Gemini key isn't configured
function getFallbackLuxuryCopy(vertical: string, sectionType: string, prompt: string): string {
  const customTag = prompt ? ` inspired by ${prompt}` : "";
  
  if (vertical.toLowerCase().includes("resort") || vertical.toLowerCase().includes("hospitality")) {
    switch (sectionType) {
      case "hero-tagline":
        return `Sovereign Sanctuaries${customTag ? " of " + prompt : " of Rest"}`;
      case "hero-subtitle":
        return "Where architectural purity meets the majestic expanse of the sea, crafted for those who seek absolute stillness.";
      case "about-title":
        return "The Ethos of Quiet Luxury";
      case "about-paragraph":
        return "Carved directly into the limestone cliffs, our sanctuary stands as a testament to the art of quietude. Each private villa features raw, locally sourced volcanic stone, natural linen drapery, and private heated plunge pools that merge seamlessly with the infinite horizon. Here, hour after hour dissolves in complete, undisturbed harmony under the careful stewardship of our legendary butler concierge.";
      case "service-item":
        return "A privately chartered sensory tour, exploring hidden maritime coves with custom culinary pairings created live by our Michelin-starred kitchen.";
      case "experience-highlight":
        return "A state of pure, elevated transcendence where the absolute quietness of nature meets flawless human attention.";
      default:
        return "A serene and breathtaking space crafted with uncompromised attention to private comfort.";
    }
  } else if (vertical.toLowerCase().includes("watch") || vertical.toLowerCase().includes("horology")) {
    switch (sectionType) {
      case "hero-tagline":
        return `Architects of Eternal Space${customTag ? " & " + prompt : ""}`;
      case "hero-subtitle":
        return "Time is not merely measured; it is sculpted into a work of absolute micro-mechanical grandeur.";
      case "about-title":
        return "The Horological Crucible";
      case "about-paragraph":
        return "In our secluded manufacture in the Joux Valley, master watchmakers dedicate their lives to the pursuit of mechanical perfection. Every tourbillon movement is finished entirely by hand, showcasing micro-chamfering, circular graining, and mirror-polished steel bridges. Each watch is a physical manifestation of time itself, created using premium high-nitrogen steel and hand-selected rare meteorite dials.";
      case "service-item":
        return "A personal commissioning session to select a custom hand-engraved perpetual calendar balance wheel in solid platinum.";
      case "experience-highlight":
        return "A masterpiece of astronomical precision, ticking seventy-two thousand times an hour on your wrist with absolute stability.";
      default:
        return "A rare and precious mechanical instrument forged through generations of uncompromising artisanal precision.";
    }
  } else if (vertical.toLowerCase().includes("architecture") || vertical.toLowerCase().includes("atelier")) {
    switch (sectionType) {
      case "hero-tagline":
        return `Sculpting Light & Silence${customTag ? " in " + prompt : ""}`;
      case "hero-subtitle":
        return "Monolithic concrete structures that frame natural panoramas, celebrating the geometry of shadow and raw stone.";
      case "about-title":
        return "Monolithic Harmony";
      case "about-paragraph":
        return "We operate at the intersection of raw nature and precise geometric modernism. Our practice treats raw poured concrete, oxidized copper, and seasoned white oak as spiritual elements, carefully designed to weather gracefully over centuries. By limiting our custom commissions, we guarantee our team devotes absolute, undivided craftsmanship to realizing each client's architectural legacy.";
      case "service-item":
        return "A bespoke environmental analysis and site layout planning that aligns sunlight angles perfectly with seasonal living areas.";
      case "experience-highlight":
        return "A spatial experience where structural massing guides light, creating a poetic dialogue between human intimacy and the outdoor landscape.";
      default:
        return "A spatial monument designed to elevate domestic living to an ancient art form.";
    }
  } else {
    // Fashion / Haute Maison
    switch (sectionType) {
      case "hero-tagline":
        return `Sartorial Architecture${customTag ? " of " + prompt : ""}`;
      case "hero-subtitle":
        return "The silent dialogue between premium heavy silk, Structured wool, and the human silhouette.";
      case "about-title":
        return "The Poetry of Materiality";
      case "about-paragraph":
        return "From our historical Parisian atelier, we reject the noise of fast trends. Instead, we elevate pure linen, cold-pressed raw silk, and vegetable-dyed cashmeres into sculptural wearable art. Every double-breasted coat takes seventy-two hours of meticulous hand-stitching, ensuring a clean drape that shifts elegantly with the rhythm of your gait.";
      case "service-item":
        return "Bespoke tailoring consulting with master couturiers to design a custom evening silhouette with personalized hand-drawn linings.";
      case "experience-highlight":
        return "An exquisite sensory touch of rare brushed cashmere styled with immaculate proportions, creating a confident personal aura.";
      default:
        return "A sartorial masterpiece custom-fitted to express raw confidence and quiet prestige.";
    }
  }
}

// Vite and Static serving setup
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Luxury server running on port ${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
