import { SlideshowViewer } from "@/components/SlideshowViewer";
import techPreview from "@/assets/tech-preview.jpg";

const techSlides = [
  {
    id: 1,
    title: "The Future of Technology",
    content: "Exploring emerging technologies that will shape our digital landscape in the coming decade.",
    image: techPreview
  },
  {
    id: 2,
    title: "Artificial Intelligence Revolution",
    content: "How AI and machine learning are transforming industries and creating new possibilities for innovation."
  },
  {
    id: 3,
    title: "Quantum Computing Breakthrough",
    content: "Understanding the potential of quantum computers to solve complex problems exponentially faster."
  },
  {
    id: 4,
    title: "Blockchain & Web3",
    content: "Decentralized technologies reshaping finance, ownership, and digital interactions."
  },
  {
    id: 5,
    title: "IoT & Smart Cities",
    content: "Connected devices and intelligent infrastructure building the cities of tomorrow."
  },
  {
    id: 6,
    title: "Cybersecurity Evolution",
    content: "Advanced security measures protecting our increasingly digital world from emerging threats."
  }
];

const techSections = [
  { name: "Introduction to Tech", startSlide: 1 },
  { name: "AI & Computing", startSlide: 3 },
  { name: "Future Infrastructure", startSlide: 5 }
];

export default function TechSlideshow() {
  return (
    <SlideshowViewer 
      title="Technology & Innovation"
      slides={techSlides}
      theme="tech"
      sections={techSections}
    />
  );
}