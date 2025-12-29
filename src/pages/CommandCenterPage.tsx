import React from "react";
import { useSearchParams } from "react-router-dom";
import { CommandCenter } from "@/components/CommandCenter";
import { BiomeWarriorsCommandCenter } from "@/components/BiomeWarriorsCommandCenter";
import { TongvaAdventureCommandCenter } from "@/components/TongvaAdventureCommandCenter";

interface Slide {
  id: number;
  title: string;
  content: string;
  image?: string;
}

export default function CommandCenterPage() {
  const [searchParams] = useSearchParams();
  
  // Get small data from URL params
  const title = searchParams.get("title") || "";
  const theme = (searchParams.get("theme") || "tech") as "tech" | "nature" | "art" | "business";
  const dataKey = searchParams.get("key");
  
  // Retrieve large data from sessionStorage
  let slides: Slide[] = [];
  let dialogData: any = undefined;
  
  if (dataKey) {
    try {
      const slidesJson = sessionStorage.getItem(`${dataKey}-slides`);
      const dialogDataJson = sessionStorage.getItem(`${dataKey}-dialogData`);
      
      if (slidesJson) {
        slides = JSON.parse(slidesJson);
      }
      if (dialogDataJson) {
        dialogData = JSON.parse(dialogDataJson);
      }
      
      // Clean up old data (optional - keeps sessionStorage clean)
      // We'll keep the data for this session in case user refreshes
    } catch (error) {
      console.error('Failed to retrieve command center data:', error);
    }
  }
  
  // Show error if data is missing
  if (!dataKey || slides.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold mb-4">Command Center Error</h1>
          <p className="text-muted-foreground mb-4">
            Failed to load command center data. Please try opening it again from the slideshow.
          </p>
          <button
            onClick={() => window.close()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Close Window
          </button>
        </div>
      </div>
    );
  }
  
  // Detect if this is Biome Warriors
  const isBiomeWarriors = title.includes("Biome Warriors");
  
  // Detect if this is Tongva Adventure
  const isTongva = title.includes("Tongva") || title.includes("Time Guardians");
  
  if (isBiomeWarriors) {
    return (
      <BiomeWarriorsCommandCenter
        slides={slides}
        title={title}
        theme={theme}
        dialogData={dialogData}
      />
    );
  }
  
  if (isTongva) {
    return (
      <TongvaAdventureCommandCenter
        slides={slides}
        title={title}
        theme={theme}
      />
    );
  }
  
  return (
    <CommandCenter
      slides={slides}
      title={title}
      theme={theme}
      dialogData={dialogData}
    />
  );
}

