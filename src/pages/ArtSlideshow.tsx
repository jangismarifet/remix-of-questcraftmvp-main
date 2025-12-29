import { SlideshowViewer } from "@/components/SlideshowViewer";
import artPreview from "@/assets/art-preview.jpg";

const artSlides = [
  {
    id: 1,
    title: "Abstract Expressions",
    content: "Bold compositions exploring color, form, and emotion through contemporary abstract art.",
    image: artPreview
  },
  {
    id: 2,
    title: "Digital Renaissance",
    content: "Modern artists pushing boundaries with digital tools and new media expressions."
  },
  {
    id: 3,
    title: "Color Theory in Practice",
    content: "Understanding how color relationships create mood, depth, and visual harmony."
  },
  {
    id: 4,
    title: "Geometric Abstractions",
    content: "Precise forms and mathematical beauty in minimalist geometric compositions."
  },
  {
    id: 5,
    title: "Texture & Movement",
    content: "Dynamic artworks that capture motion and tactile qualities through various techniques."
  },
  {
    id: 6,
    title: "Contemporary Sculptures",
    content: "Three-dimensional artworks that challenge space, perception, and material boundaries."
  }
];

const artSections = [
  { name: "Digital Art", startSlide: 1 },
  { name: "Color & Form", startSlide: 3 },
  { name: "Modern Sculptures", startSlide: 5 }
];

export default function ArtSlideshow() {
  return (
    <SlideshowViewer 
      title="Abstract Art Collection"
      slides={artSlides}
      theme="art"
      sections={artSections}
    />
  );
}