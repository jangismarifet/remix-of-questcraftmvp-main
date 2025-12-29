import { SlideshowViewer } from "@/components/SlideshowViewer";
import biomeScriptEp4 from "@/assets/Dialogs/biome_warriors_into_the_clouds_script.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_10)
const slideKeysEp4 = Object.keys(biomeScriptEp4 as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlideEp4 = slideKeysEp4
  .map(k => parseInt(k.split("_")[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlidesEp4 = maxSlideEp4 || 10; // fallback to 10 if something unexpected

// Import Biome Warriors Episode 4 slideshow images from the provided folder
const biomeWarriorsEp4Images: string[] = [];
for (let i = 1; i <= totalSlidesEp4; i++) {
  try {
    const url = new URL(`/src/assets/images/Biome Warriors In the Clouds/${i}.png`, import.meta.url).href;
    biomeWarriorsEp4Images.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides to match the total number of slides from the script
const biomeSlidesEp4 = Array.from({ length: totalSlidesEp4 }, (_, idx) => {
  const image = biomeWarriorsEp4Images[idx];
  return {
    id: idx + 1,
    title: `Biome Warriors Episode 4 - Slide ${idx + 1}`,
    content: `Adventure slide ${idx + 1} of the Into the Clouds story`,
    image,
  };
});

// Define rough sections for transitions
const biomeSectionsEp4 = [
  { name: "Introduction", startSlide: 1 },
  { name: "Recap", startSlide: 2 },
  { name: "Preparing for Episode", startSlide: 3 },
  { name: "Setting the Scene", startSlide: 4 },
  { name: "Flying Through Clouds", startSlide: 6 },
  { name: "Learning About Stratus", startSlide: 7 },
  { name: "Conclusion", startSlide: 9 },
];

// Normalize script into expected dialogData shape
const normalizedDialogDataEp4 = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  for (let i = 1; i <= totalSlidesEp4; i++) {
    const key = `slide_${i}` as keyof typeof biomeScriptEp4;
    const text = (biomeScriptEp4 as any)[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  const result = {
    title: "Biome Warriors - Quest of the Stormkeepers Episode 4",
    meta: { notes: "Auto-normalized from biome_warriors_into_the_clouds_script.json" },
    scenes: [
      {
        scene_number: "4",
        scene_title: "Biome Warriors Episode 4",
        time_range: "",
        dialogue,
      },
    ],
  };
  if (result.scenes[0].dialogue.length === 0) {
    console.error("Biome Warriors Episode 4 dialog normalization failed - no dialogue created");
  }
  return result as any;
})();

export default function BiomeWarriorsEp4Slideshow() {
  return (
    <SlideshowViewer
      title="Biome Warriors Episode 4 Adventure"
      slides={biomeSlidesEp4}
      theme="nature"
      sections={biomeSectionsEp4}
      enableCommandCenter={true}
      dialogData={normalizedDialogDataEp4}
    />
  );
}

