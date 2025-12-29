import { SlideshowViewer } from "@/components/SlideshowViewer";
import businessPreview from "@/assets/business-preview.jpg";

const businessSlides = [
  {
    id: 1,
    title: "Market Analytics Dashboard",
    content: "Comprehensive data visualization showing market trends, performance metrics, and strategic insights.",
    image: businessPreview
  },
  {
    id: 2,
    title: "Financial Performance",
    content: "Key performance indicators and financial metrics driving business growth and profitability."
  },
  {
    id: 3,
    title: "Customer Insights",
    content: "Understanding customer behavior patterns and preferences through advanced analytics."
  },
  {
    id: 4,
    title: "Strategic Planning",
    content: "Long-term business strategies and roadmaps for sustainable competitive advantage."
  },
  {
    id: 5,
    title: "Digital Transformation",
    content: "Leveraging technology to optimize operations and enhance customer experiences."
  },
  {
    id: 6,
    title: "Future Opportunities",
    content: "Emerging market opportunities and innovation strategies for continued growth."
  }
];

const businessSections = [
  { name: "Analytics & Performance", startSlide: 1 },
  { name: "Strategy & Planning", startSlide: 3 },
  { name: "Digital Future", startSlide: 5 }
];

export default function BusinessSlideshow() {
  return (
    <SlideshowViewer 
      title="Business & Analytics"
      slides={businessSlides}
      theme="business"
      sections={businessSections}
    />
  );
}