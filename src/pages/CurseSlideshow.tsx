import { SlideshowViewer } from "@/components/SlideshowViewer";
import dialogData from "@/assets/Dialogs/The_Curse_of_the_River_Village_Full_Script.json";

// Import all curse slideshow images from the Curse of the River Village folder
const curseSlideshowImages = [];
for (let i = 1; i <= 14; i++) {
  curseSlideshowImages.push(new URL(`/src/assets/images/Curse of the River Village.pptx/1760555301039-594efa52-1544-43de-860e-2e472e1fe3f4pptx_${i}.png`, import.meta.url).href);
}

// Create slides array with images
const curseSlides = curseSlideshowImages.map((image, index) => ({
  id: index + 1,
  title: `Curse of the River Village - Slide ${index + 1}`,
  content: `Adventure slide ${index + 1} of the Curse of the River Village story`,
  image: image
}));

// Define sections for the curse adventure
const curseSections = [
  { name: "Introduction", startSlide: 1 },
  { name: "The Mystery Begins", startSlide: 4 },
  { name: "Investigation", startSlide: 8 },
  { name: "The Curse Revealed", startSlide: 12 },
  { name: "Resolution", startSlide: 14 }
];

export default function CurseSlideshow() {
  return (
    <SlideshowViewer 
      title="Curse of the River Village Adventure"
      slides={curseSlides}
      theme="tech"
      sections={curseSections}
      enableCommandCenter={true}
      dialogData={dialogData}
    />
  );
}
