import { SlideshowViewer } from "@/components/SlideshowViewer";
import naturePreview from "@/assets/nature-preview.jpg";

const natureSlides = [
  {
    id: 1,
    title: "Serene Forest Landscapes",
    content: "Discover the tranquil beauty of ancient forests and their diverse ecosystems.",
    image: naturePreview
  },
  {
    id: 2,
    title: "Mountain Majesty",
    content: "Breathtaking peaks and alpine vistas that showcase nature's grand architecture."
  },
  {
    id: 3,
    title: "Ocean Depths",
    content: "Exploring the mysterious underwater world and its incredible marine biodiversity."
  },
  {
    id: 4,
    title: "Desert Solitude",
    content: "The stark beauty and resilient life forms thriving in Earth's most arid regions."
  },
  {
    id: 5,
    title: "Wildlife in Motion",
    content: "Capturing the raw energy and grace of animals in their natural habitats."
  },
  {
    id: 6,
    title: "Seasonal Transformations",
    content: "Nature's cyclical beauty through the changing seasons and their unique characteristics."
  }
];

const natureSections = [
  { name: "Landscapes", startSlide: 1 },
  { name: "Marine Life", startSlide: 3 },
  { name: "Wildlife & Seasons", startSlide: 5 }
];

export default function NatureSlideshow() {
  return (
    <SlideshowViewer 
      title="Nature Photography"
      slides={natureSlides}
      theme="nature"
      sections={natureSections}
    />
  );
}