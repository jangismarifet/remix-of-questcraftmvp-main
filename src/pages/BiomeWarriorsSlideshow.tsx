import { SlideshowViewer } from "@/components/SlideshowViewer";
import biomeScript from "@/assets/Dialogs/biome_warriors_script.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_15)
const slideKeys = Object.keys(biomeScript as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlide = slideKeys
  .map(k => parseInt(k.split('_')[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlides = maxSlide || 15; // fallback to 15 if something unexpected

// Import Biome Warriors slideshow images from the provided folder
const biomeWarriorsImages: string[] = [];
for (let i = 1; i <= totalSlides; i++) {
  try {
    const url = new URL(`/src/assets/images/Biome Warriors Red Sky at Morning/${i}.png`, import.meta.url).href;
    biomeWarriorsImages.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides to match the total number of slides from the script
const biomeSlides = Array.from({ length: totalSlides }, (_, idx) => {
  const image = biomeWarriorsImages[idx];
  return {
    id: idx + 1,
    title: `Biome Warriors - Slide ${idx + 1}`,
    content: `Adventure slide ${idx + 1} of the Biome Warriors story`,
    image,
  };
});

// Define rough sections for transitions
const biomeSections = [
  { name: "Introduction", startSlide: 1 },
  { name: "Weather Rhyme", startSlide: 2 },
  { name: "Explainers", startSlide: 3 },
  { name: "Meet the Heroes", startSlide: 7 },
  { name: "Character Select", startSlide: 13 },
  { name: "Encounter", startSlide: 14 },
];

// Normalize biome_warriors_script.json into expected dialogData shape
const normalizedDialogData = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  for (let i = 1; i <= totalSlides; i++) {
    const key = `slide_${i}` as keyof typeof biomeScript;
    const text = (biomeScript as any)[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  const result = {
    title: "Biome Warriors - Quest of the Stormkeepers",
    meta: { notes: "Auto-normalized from biome_warriors_script.json" },
    scenes: [
      {
        scene_number: "1",
        scene_title: "Biome Warriors",
        time_range: "",
        dialogue,
      },
    ],
  };
  // Validate structure
  if (result.scenes[0].dialogue.length === 0) {
    console.error('Biome Warriors dialog normalization failed - no dialogue created');
  }
  return result as any;
})();

export default function BiomeWarriorsSlideshow() {
  return (
    <SlideshowViewer
      title="Biome Warriors Adventure"
      slides={biomeSlides}
      theme="nature"
      sections={biomeSections}
      enableCommandCenter={true}
      dialogData={normalizedDialogData}
    />
  );
}
