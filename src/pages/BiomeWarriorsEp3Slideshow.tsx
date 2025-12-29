import { SlideshowViewer } from "@/components/SlideshowViewer";
import biomeScriptEp3 from "@/assets/Dialogs/biome_warriors_chasing_petrichor_script.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_12)
const slideKeysEp3 = Object.keys(biomeScriptEp3 as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlideEp3 = slideKeysEp3
  .map(k => parseInt(k.split("_")[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlidesEp3 = maxSlideEp3 || 12; // fallback to 12 if something unexpected

// Import Biome Warriors Episode 3 slideshow images from the provided folder
const biomeWarriorsEp3Images: string[] = [];
for (let i = 1; i <= totalSlidesEp3; i++) {
  try {
    const url = new URL(`/src/assets/images/Biome Warriors Chasing Petrichor/${i}.png`, import.meta.url).href;
    biomeWarriorsEp3Images.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides to match the total number of slides from the script
const biomeSlidesEp3 = Array.from({ length: totalSlidesEp3 }, (_, idx) => {
  const image = biomeWarriorsEp3Images[idx];
  return {
    id: idx + 1,
    title: `Biome Warriors Episode 3 - Slide ${idx + 1}`,
    content: `Adventure slide ${idx + 1} of the Chasing Petrichor story`,
    image,
  };
});

// Define rough sections for transitions
const biomeSectionsEp3 = [
  { name: "Introduction", startSlide: 1 },
  { name: "Recap", startSlide: 2 },
  { name: "Investigating the Bottle", startSlide: 3 },
  { name: "Teaching about Clouds", startSlide: 4 },
  { name: "Test for Knowledge", startSlide: 5 },
  { name: "Setting the Scene", startSlide: 7 },
  { name: "Meeting Koa", startSlide: 9 },
  { name: "What Koa Knows", startSlide: 10 },
  { name: "Conclusion", startSlide: 12 },
];

// Normalize script into expected dialogData shape
const normalizedDialogDataEp3 = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  for (let i = 1; i <= totalSlidesEp3; i++) {
    const key = `slide_${i}` as keyof typeof biomeScriptEp3;
    const text = (biomeScriptEp3 as any)[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  const result = {
    title: "Biome Warriors - Quest of the Stormkeepers Episode 3",
    meta: { notes: "Auto-normalized from biome_warriors_chasing_petrichor_script.json" },
    scenes: [
      {
        scene_number: "3",
        scene_title: "Biome Warriors Episode 3",
        time_range: "",
        dialogue,
      },
    ],
  };
  if (result.scenes[0].dialogue.length === 0) {
    console.error("Biome Warriors Episode 3 dialog normalization failed - no dialogue created");
  }
  return result as any;
})();

export default function BiomeWarriorsEp3Slideshow() {
  return (
    <SlideshowViewer
      title="Biome Warriors Episode 3 Adventure"
      slides={biomeSlidesEp3}
      theme="nature"
      sections={biomeSectionsEp3}
      enableCommandCenter={true}
      dialogData={normalizedDialogDataEp3}
    />
  );
}

