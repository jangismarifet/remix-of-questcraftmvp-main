import { useState } from "react";
import { useNavigate } from "react-router-dom";


// Define sections and their starting slides
const sections = [
  { name: "How to Play", startSlide: 3 },
  { name: "How to Roll", startSlide: 16 },
  { name: "Time Travel", startSlide: 20 },
  { name: "NPC Encounter", startSlide: 22 },
  { name: "Results", startSlide: 29 }
];

// Main Adventure Page Component
function TongvaAdventurePage() {
  const navigate = useNavigate();

  const handleBeginAdventure = () => {
    navigate('/adventure/tongva/slideshow');
  };

  const handleSectionClick = (startSlideNumber) => {
    // Navigate to slideshow with slide parameter (0-based index)
    const slideIndex = startSlideNumber - 1;
    navigate(`/adventure/tongva/slideshow?slide=${slideIndex}`);
  };

  return (
    <div className="min-h-screen bg-gradient-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Tongva: Time Guardians Adventure
          </h1>
          <p className="text-lg text-muted-foreground">
            Get ready for an epic adventure through time and culture
          </p>
        </div>

        {/* Intro Video Placeholder */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-card backdrop-blur-sm rounded-2xl p-8 border-2 border-transparent" style={{borderImage: 'var(--gradient-outline) 1'}}>
            <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">Adventure Introduction</h2>
            
            {/* Video Placeholder */}
            <div className="bg-muted/20 border-2 border-dashed border-muted-foreground/30 rounded-2xl p-12 text-center mb-8">
              <div className="h-16 w-16 mx-auto text-muted-foreground mb-6 flex items-center justify-center text-4xl">▶</div>
              <h3 className="text-2xl font-medium text-muted-foreground mb-4">Intro Video Coming Soon</h3>
              <p className="text-lg text-muted-foreground">The How To Play introduction video will be available here</p>
            </div>
            
            {/* Begin Adventure Button */}
            <div className="text-center mb-6">
              <button 
                onClick={handleBeginAdventure}
                className="bg-gradient-primary px-8 py-4 rounded-lg text-white font-semibold text-lg hover:shadow-glow transition-all hover:scale-105"
              >
                Begin Tongva Adventure
              </button>
            </div>

            {/* Adventure Sections */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold text-foreground mb-4 text-center">Jump to Section</h4>
              <ul className="space-y-2">
                {sections.map((section, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleSectionClick(section.startSlide)}
                      className="w-full text-left px-4 py-2 rounded-lg text-foreground hover:bg-primary/10 transition-colors flex items-center justify-between"
                    >
                      <span>{section.name}</span>
                      <span className="text-sm text-muted-foreground">Slide {section.startSlide}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Back to Adventure Setup Button */}
        <div className="text-center">
          <button
            onClick={() => window.history.back()}
            className="border-2 px-6 py-3 rounded-lg bg-transparent text-foreground hover:bg-primary/10 transition-colors"
            style={{borderImage: 'var(--gradient-outline) 1'}}
          >
            Back to Adventure Setup
          </button>
        </div>
      </div>
    </div>
  );
}

export default TongvaAdventurePage;
