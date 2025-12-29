import { SlideshowViewer } from "@/components/SlideshowViewer";
import biomeScriptEp2 from "@/assets/Dialogs/biome_warriors_sailors_warning_script.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_15)
const slideKeysEp2 = Object.keys(biomeScriptEp2 as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlideEp2 = slideKeysEp2
  .map(k => parseInt(k.split("_")[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlidesEp2 = maxSlideEp2 || 15; // fallback to 15 if something unexpected

// Import Biome Warriors Episode 2 slideshow images from the provided folder
const biomeWarriorsEp2Images: string[] = [];
for (let i = 1; i <= totalSlidesEp2; i++) {
  try {
    const url = new URL(`/src/assets/images/Biome Warriors Sailor's Warning/${i}.png`, import.meta.url).href;
    biomeWarriorsEp2Images.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides to match the total number of slides from the script
const biomeSlidesEp2 = Array.from({ length: totalSlidesEp2 }, (_, idx) => {
  const image = biomeWarriorsEp2Images[idx];
  return {
    id: idx + 1,
    title: `Biome Warriors Episode 2 - Slide ${idx + 1}`,
    content: `Adventure slide ${idx + 1} of the Sailors' Warning story`,
    image,
  };
});

// Define rough sections for transitions
const biomeSectionsEp2 = [
  { name: "Introduction", startSlide: 1 },
  { name: "Setting Sail", startSlide: 2 },
  { name: "Storm Warning", startSlide: 5 },
  { name: "Crew Briefing", startSlide: 9 },
  { name: "Mystery Unfolds", startSlide: 12 },
  { name: "Cliffhanger", startSlide: 15 },
];

// Normalize script into expected dialogData shape
const normalizedDialogDataEp2 = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  for (let i = 1; i <= totalSlidesEp2; i++) {
    const key = `slide_${i}` as keyof typeof biomeScriptEp2;
    const text = (biomeScriptEp2 as any)[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  const result = {
    title: "Biome Warriors - Quest of the Stormkeepers Episode 2",
    meta: { notes: "Auto-normalized from biome_warriors_sailors_warning_script.json" },
    scenes: [
      {
        scene_number: "2",
        scene_title: "Biome Warriors Episode 2",
        time_range: "",
        dialogue,
      },
    ],
  };
  if (result.scenes[0].dialogue.length === 0) {
    console.error("Biome Warriors Episode 2 dialog normalization failed - no dialogue created");
  }
  return result as any;
})();

export default function BiomeWarriorsEp2Slideshow() {
  return (
    <SlideshowViewer
      title="Biome Warriors Episode 2 Adventure"
      slides={biomeSlidesEp2}
      theme="nature"
      sections={biomeSectionsEp2}
      enableCommandCenter={true}
      dialogData={normalizedDialogDataEp2}
    />
  );
}


