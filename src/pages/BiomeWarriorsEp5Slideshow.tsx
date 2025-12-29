import { SlideshowViewer } from "@/components/SlideshowViewer";
import biomeScriptEp5 from "@/assets/Dialogs/biome_warriors_climate_chaos_script.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_12)
const slideKeysEp5 = Object.keys(biomeScriptEp5 as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlideEp5 = slideKeysEp5
  .map(k => parseInt(k.split("_")[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlidesEp5 = maxSlideEp5 || 12; // fallback to 12 if something unexpected

// Import Biome Warriors Episode 5 slideshow images from the provided folder
const biomeWarriorsEp5Images: string[] = [];
for (let i = 1; i <= totalSlidesEp5; i++) {
  try {
    const url = new URL(`/src/assets/images/Biome Warriors Climate Chaos/${i}.png`, import.meta.url).href;
    biomeWarriorsEp5Images.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides to match the total number of slides from the script
const biomeSlidesEp5 = Array.from({ length: totalSlidesEp5 }, (_, idx) => {
  const image = biomeWarriorsEp5Images[idx];
  return {
    id: idx + 1,
    title: `Biome Warriors Episode 5 - Slide ${idx + 1}`,
    content: `Adventure slide ${idx + 1} of the Climate Chaos story`,
    image,
  };
});

// Define rough sections for transitions
const biomeSectionsEp5 = [
  { name: "Introduction", startSlide: 1 },
  { name: "Recap", startSlide: 2 },
  { name: "Cloud Review", startSlide: 3 },
  { name: "Character Review", startSlide: 5 },
  { name: "Temperate Climate", startSlide: 6 },
  { name: "Tropical Climate", startSlide: 8 },
  { name: "Desert Climate", startSlide: 10 },
  { name: "Conclusion", startSlide: 11 },
];

// Normalize script into expected dialogData shape
const normalizedDialogDataEp5 = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  for (let i = 1; i <= totalSlidesEp5; i++) {
    const key = `slide_${i}` as keyof typeof biomeScriptEp5;
    const text = (biomeScriptEp5 as any)[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  const result = {
    title: "Biome Warriors - Quest of the Stormkeepers Episode 5",
    meta: { notes: "Auto-normalized from biome_warriors_climate_chaos_script.json" },
    scenes: [
      {
        scene_number: "5",
        scene_title: "Biome Warriors Episode 5",
        time_range: "",
        dialogue,
      },
    ],
  };
  if (result.scenes[0].dialogue.length === 0) {
    console.error("Biome Warriors Episode 5 dialog normalization failed - no dialogue created");
  }
  return result as any;
})();

export default function BiomeWarriorsEp5Slideshow() {
  return (
    <SlideshowViewer
      title="Biome Warriors Episode 5 Adventure"
      slides={biomeSlidesEp5}
      theme="nature"
      sections={biomeSectionsEp5}
      enableCommandCenter={true}
      dialogData={normalizedDialogDataEp5}
    />
  );
}

