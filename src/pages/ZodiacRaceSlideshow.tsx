import { SlideshowViewer } from "@/components/SlideshowViewer";
import zodiacRaceScript from "@/assets/Dialogs/zodiacRaceScript.json";

// Determine total slides from the script keys (e.g., slide_1 ... slide_12)
const slideKeys = Object.keys(zodiacRaceScript as Record<string, string>)
  .filter(k => /^slide_\d+$/.test(k));
const maxSlide = slideKeys
  .map(k => parseInt(k.split("_")[1], 10))
  .reduce((a, b) => Math.max(a, b), 0);
const totalSlides = maxSlide || 12; // fallback to 12 if something unexpected

// Import Zodiac Race slideshow images from the provided folder
const zodiacRaceImages: string[] = [];
for (let i = 1; i <= totalSlides; i++) {
  try {
    const url = new URL(`/src/assets/images/Zodiac Race/${i}.png`, import.meta.url).href;
    zodiacRaceImages.push(url);
  } catch (e) {
    // Skip missing images
  }
}

// Build slides to match the total number of slides from the script
const zodiacRaceSlides = Array.from({ length: totalSlides }, (_, idx) => {
  const image = zodiacRaceImages[idx];
  return {
    id: idx + 1,
    title: `Zodiac Race - Slide ${idx + 1}`,
    content: `Adventure slide ${idx + 1} of the Zodiac Race story`,
    image,
  };
});

// Define rough sections for transitions
const zodiacRaceSections = [
  { name: "Introduction", startSlide: 1 },
  { name: "The Challenge", startSlide: 3 },
  { name: "The Race", startSlide: 6 },
  { name: "The Finish", startSlide: 10 },
];

// Normalize script into expected dialogData shape
const normalizedDialogData = (() => {
  const dialogue: Array<{ character: string; line: string }> = [];
  for (let i = 1; i <= totalSlides; i++) {
    const key = `slide_${i}` as keyof typeof zodiacRaceScript;
    const text = (zodiacRaceScript as any)[key] as string | undefined;
    // Marker line used by parser to segment slides - MUST have space for consistency
    dialogue.push({ character: "GM", line: `[Slide ${i}]` });
    if (text && typeof text === "string") {
      dialogue.push({ character: "GM", line: text });
    }
  }
  const result = {
    title: "Zodiac Race",
    meta: { notes: "Auto-normalized from zodiacRaceScript.json" },
    scenes: [
      {
        scene_number: "1",
        scene_title: "Zodiac Race",
        time_range: "",
        dialogue,
      },
    ],
  };
  if (result.scenes[0].dialogue.length === 0) {
    console.error("Zodiac Race dialog normalization failed - no dialogue created");
  }
  return result as any;
})();

export default function ZodiacRaceSlideshow() {
  return (
    <SlideshowViewer
      title="Zodiac Race Adventure"
      slides={zodiacRaceSlides}
      theme="nature"
      sections={zodiacRaceSections}
      enableCommandCenter={true}
      dialogData={normalizedDialogData}
    />
  );
}

