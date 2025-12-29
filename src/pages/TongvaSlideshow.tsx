import { SlideshowViewer } from "@/components/SlideshowViewer";
import tongvaScriptData from "@/assets/tongvaScriptData.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_30)
const slideKeys = Object.keys(tongvaScriptData as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlide = slideKeys
  .map(k => parseInt(k.split('_')[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlides = maxSlide || 30; // fallback to 30 if something unexpected

// Import Tongva slideshow images
const tongvaImages: string[] = [];
for (let i = 1; i <= totalSlides; i++) {
  try {
    const url = new URL(`/src/assets/images/${i}.png`, import.meta.url).href;
    tongvaImages.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides from JSON data
const tongvaSlides = Array.from({ length: totalSlides }, (_, idx) => {
  const slideNumber = idx + 1;
  const image = tongvaImages[idx];
  const scriptData = tongvaScriptData as Record<string, string>;
  const slideKey = `slide_${slideNumber}`;
  const content = scriptData[slideKey] || `Slide ${slideNumber}`;
  
  // Extract title from first line if multi-line, otherwise use first part
  const lines = content.split('\n').filter(line => line.trim());
  const title = lines[0] || `Slide ${slideNumber}`;
  
  return {
    id: slideNumber,
    title: title.length > 80 ? title.substring(0, 80) + '...' : title,
    content: content,
    image,
  };
});

// Define sections for transitions
const tongvaSections = [
  { name: "How to Play", startSlide: 3 },
  { name: "How to Roll", startSlide: 16 },
  { name: "Time Travel", startSlide: 20 },
  { name: "NPC Encounter", startSlide: 22 },
  { name: "Results", startSlide: 29 }
];

// Normalize tongvaScriptData.json into expected dialogData shape
const normalizedDialogData = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  const scriptData = tongvaScriptData as Record<string, string>;
  
  for (let i = 1; i <= totalSlides; i++) {
    const key = `slide_${i}`;
    const text = scriptData[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  
  const result = {
    title: "Tongva: Time Guardians Adventure",
    meta: { notes: "Auto-normalized from tongvaScriptData.json" },
    scenes: [
      {
        scene_number: "1",
        scene_title: "Tongva Adventure",
        time_range: "",
        dialogue,
      },
    ],
  };
  
  // Validate structure
  if (result.scenes[0].dialogue.length === 0) {
    console.error('Tongva dialog normalization failed - no dialogue created');
  }
  return result as any;
})();

export default function TongvaSlideshow() {
  return (
    <SlideshowViewer
      title="Tongva: Time Guardians Adventure"
      slides={tongvaSlides}
      theme="nature"
      sections={tongvaSections}
      enableCommandCenter={true}
      dialogData={normalizedDialogData}
    />
  );
}

