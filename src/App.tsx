import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import PracticeSkills from "./pages/PracticeSkills";
import TongvaAdventurePage from "./pages/TongvaAdventurePage";
import TongvaSlideshow from "./pages/TongvaSlideshow";
import CurseAdventure from "./pages/CurseAdventure";
import CurseSlideshow from "./pages/CurseSlideshow";
import HirabariAdventure from "./pages/HirabariAdventure";
import UltimateEggAdventure from "./pages/UltimateEggAdventure";
import WhiteFlameAdventure from "./pages/WhiteFlameAdventure";
import AmericanRevAdventure from "./pages/AmericanRevAdventure";
{/*import TechSlideshow from "./pages/TechSlideshow";
import NatureSlideshow from "./pages/NatureSlideshow";
import ArtSlideshow from "./pages/ArtSlideshow";
import BusinessSlideshow from "./pages/BusinessSlideshow";*/}
import NotFound from "./pages/NotFound";
import BiomeWarriorsAdventure from "./pages/BiomeWarriorsAdventure";
import BiomeWarriorsEp2 from "./pages/BiomeWarriorsEp2";
import BiomeWarriorsEp3 from "./pages/BiomeWarriorsEp3";
import BiomeWarriorsEp4 from "./pages/BiomeWarriorsEp4";
import BiomeWarriorsEp5 from "./pages/BiomeWarriorsEp5";
import BiomeWarriorsSlideshow from "./pages/BiomeWarriorsSlideshow";
import BiomeWarriorsEp2Slideshow from "./pages/BiomeWarriorsEp2Slideshow";
import BiomeWarriorsEp3Slideshow from "./pages/BiomeWarriorsEp3Slideshow";
import BiomeWarriorsEp4Slideshow from "./pages/BiomeWarriorsEp4Slideshow";
import BiomeWarriorsEp5Slideshow from "./pages/BiomeWarriorsEp5Slideshow";
import ZodiacRace from "./pages/ZodiacRace";
import ZodiacRaceSlideshow from "./pages/ZodiacRaceSlideshow";
import CommandCenterPage from "./pages/CommandCenterPage";
import TongvaAdventureCommandCenterPage from "./pages/TongvaAdventureCommandCenterPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/practice-skills" element={<PracticeSkills />} />
          <Route path="/adventure/tongva" element={<TongvaAdventurePage />} />
          <Route path="/adventure/tongva/play" element={<TongvaAdventurePage />} />
          <Route path="/adventure/tongva/slideshow" element={<TongvaSlideshow />} />
          <Route path="/adventure/tongva/command-center" element={<TongvaAdventureCommandCenterPage />} />
          <Route path="/adventure/curse" element={<CurseAdventure />} />
          <Route path="/adventure/curse/slideshow" element={<CurseSlideshow />} />
          <Route path="/adventure/hirabari" element={<HirabariAdventure />} />
          <Route path="/adventure/ultimate-egg" element={<UltimateEggAdventure />} />
          <Route path="/adventure/white-flame" element={<WhiteFlameAdventure />} />
          <Route path="/adventure/american-revolution" element={<AmericanRevAdventure />} />
          <Route path="/adventure/biomewarriors" element={<BiomeWarriorsAdventure />} />
          <Route path="/adventure/biomewarriors/slideshow" element={<BiomeWarriorsSlideshow />} />
          <Route path="/adventure/biomewarriors-ep2/slideshow" element={<BiomeWarriorsEp2Slideshow />} />
          <Route path="/adventure/biomewarriors-ep2" element={<BiomeWarriorsEp2 />} />
          <Route path="/adventure/biomewarriors-ep3/slideshow" element={<BiomeWarriorsEp3Slideshow />} />
          <Route path="/adventure/biomewarriors-ep3" element={<BiomeWarriorsEp3 />} />
          <Route path="/adventure/biomewarriors-ep4/slideshow" element={<BiomeWarriorsEp4Slideshow />} />
          <Route path="/adventure/biomewarriors-ep4" element={<BiomeWarriorsEp4 />} />
          <Route path="/adventure/biomewarriors-ep5/slideshow" element={<BiomeWarriorsEp5Slideshow />} />
          <Route path="/adventure/biomewarriors-ep5" element={<BiomeWarriorsEp5 />} />
          <Route path="/adventure/zodiac-race/slideshow" element={<ZodiacRaceSlideshow />} />
          <Route path="/adventure/zodiac-race" element={<ZodiacRace />} />
          <Route path="/command-center" element={<CommandCenterPage />} />
          {/*<Route path="/slideshow/tech" element={<TechSlideshow />} />
          <Route path="/slideshow/nature" element={<NatureSlideshow />} />
          <Route path="/slideshow/art" element={<ArtSlideshow />} />
          <Route path="/slideshow/business" element={<BusinessSlideshow />} />*/}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
