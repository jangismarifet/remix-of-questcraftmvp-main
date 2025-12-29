import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Settings, BookOpen } from "lucide-react";
import { DialogData, getDialogForSlide } from "@/lib/dialogUtils";

interface Slide {
  id: number;
  title: string;
  content: string;
  image?: string;
}

interface BiomeWarriorsCommandCenterProps {
  slides: Slide[];
  title: string;
  theme?: "tech" | "nature" | "art" | "business";
  dialogData?: DialogData;
}

export function BiomeWarriorsCommandCenter({ slides, title, theme = "nature", dialogData }: BiomeWarriorsCommandCenterProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [notes, setNotes] = useState<string>("");
  const [goalNumber, setGoalNumber] = useState<string>("");
  const [d20Result, setD20Result] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [isGoalDisplayed, setIsGoalDisplayed] = useState(false);
  const [isD20Displayed, setIsD20Displayed] = useState(false);
  const [isUIHidden, setIsUIHidden] = useState(false);
  const [highlightNext, setHighlightNext] = useState<boolean>(false);
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    // Create broadcast channel for communication
    channelRef.current = new BroadcastChannel('slideshow-control');
    
    const channel = channelRef.current;
    
    // Listen for slide changes from main slideshow
    channel.addEventListener('message', (event) => {
      if (event.data.type === 'slide-changed') {
        setCurrentSlide(event.data.slideIndex);
      } else if (event.data.type === 'slideshow-data') {
        setCurrentSlide(event.data.currentSlide);
      } else if (event.data.type === 'd20-roll-result') {
        setD20Result(event.data.result);
        setIsRolling(false);
      }
    });

    // Request current slide data when component mounts
    channel.postMessage({ type: 'request-slide-data' });

    return () => {
      channel.close();
    };
  }, []);

  const navigateSlide = (direction: 'prev' | 'next') => {
    if (channelRef.current) {
      channelRef.current.postMessage({ 
        type: 'navigate-slide', 
        direction 
      });
    }
  };

  const goToSlide = (index: number) => {
    if (channelRef.current) {
      channelRef.current.postMessage({ 
        type: 'go-to-slide', 
        slideIndex: index 
      });
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (channelRef.current) {
      channelRef.current.postMessage({ 
        type: 'toggle-mute', 
        muted: !isMuted 
      });
    }
  };

  const toggleGoalDisplay = () => {
    if (channelRef.current) {
      if (isGoalDisplayed) {
        // Hide Goal
        channelRef.current.postMessage({ 
          type: 'hide-goal' 
        });
        setIsGoalDisplayed(false);
      } else if (goalNumber) {
        // Show Goal
        channelRef.current.postMessage({ 
          type: 'display-goal', 
          goal: parseInt(goalNumber) 
        });
        setIsGoalDisplayed(true);
      }
    }
  };

  const toggleD20Display = () => {
    if (channelRef.current) {
      if (isD20Displayed) {
        // Hide D20
        channelRef.current.postMessage({ 
          type: 'hide-d20' 
        });
        setIsD20Displayed(false);
      } else {
        // Show D20
        channelRef.current.postMessage({ 
          type: 'display-d20' 
        });
        setIsD20Displayed(true);
      }
    }
  };

  const rollD20 = () => {
    if (channelRef.current) {
      setIsRolling(true);
      setD20Result(null);
      channelRef.current.postMessage({ 
        type: 'roll-d20' 
      });
    }
  };

  const toggleUI = () => {
    if (channelRef.current) {
      setIsUIHidden(!isUIHidden);
      channelRef.current.postMessage({ 
        type: 'toggle-ui', 
        hidden: !isUIHidden 
      });
    }
  };

  const navigateDialog = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      navigateSlide('next');
    } else {
      navigateSlide('prev');
    }
  };

  // Simplified function - only uses slide markers, no scene logic
  const getCurrentDialog = () => {
    if (!dialogData) return [];
    return getDialogForSlide(currentSlide + 1, dialogData);
  };

  const themeGradients = {
    tech: "bg-gradient-to-br from-primary/20 via-background to-primary/10",
    nature: "bg-gradient-to-br from-green-500/20 via-background to-green-300/10",
    art: "bg-gradient-to-br from-purple-500/20 via-background to-pink-300/10",
    business: "bg-gradient-to-br from-blue-500/20 via-background to-indigo-300/10"
  };

  const currentSlideData = slides[currentSlide];
  const currentDialog = getCurrentDialog();

  // Highlight next button when slide changes
  useEffect(() => {
    setHighlightNext(true);
    const timer = setTimeout(() => {
      setHighlightNext(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <div className={`min-h-screen ${themeGradients[theme]} p-4`}>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">{title}</h1>
              <p className="text-sm text-muted-foreground">Slide {currentSlide + 1} of {slides.length}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title="Settings"
              >
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Current Slide Preview */}
            <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Current Slide Preview</h2>
              </div>
              
              {currentSlideData?.image ? (
                <img 
                  src={currentSlideData.image} 
                  alt={currentSlideData.title}
                  className="w-full rounded-lg mb-4 object-cover"
                  style={{ maxHeight: '200px' }}
                />
              ) : (
                <div className="w-full bg-muted rounded-lg mb-4 p-8 text-center">
                  <p className="text-muted-foreground">{currentSlideData?.title || 'No image'}</p>
                </div>
              )}
              
              <div className="space-y-2">
                <h3 className="font-medium">{currentSlideData?.title}</h3>
                <p className="text-sm text-muted-foreground">{currentSlideData?.content}</p>
              </div>

              {/* Progress Dots */}
              <div className="flex flex-wrap gap-2 mt-4">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide 
                        ? "bg-primary scale-125" 
                        : "bg-muted hover:bg-muted-foreground"
                    }`}
                    title={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* UI Toggle Button */}
              <div className="mt-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={toggleUI}
                  className="w-full"
                >
                  {isUIHidden ? "Show UI" : "Hide UI"}
                </Button>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Quick Actions</h2>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => navigateSlide('prev')}
                  disabled={currentSlide === 0}
                  className="flex-1"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => navigateSlide('next')}
                  disabled={currentSlide === slides.length - 1}
                  className="flex-1"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Notes and Controls */}
            <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Notes and Controls</h2>
              </div>
              
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add your notes here..."
                className="w-full min-h-[100px] p-3 border rounded-lg mb-4 bg-background"
              />

              {/* D20 Controls */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Enter the number for a success:
                  </label>
                  <input
                    type="number"
                    value={goalNumber}
                    onChange={(e) => setGoalNumber(e.target.value)}
                    placeholder="Enter goal number"
                    min="1"
                    max="20"
                    className="w-full p-2 border rounded-lg bg-background"
                  />
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleGoalDisplay}
                  className="w-full"
                  disabled={!goalNumber && !isGoalDisplayed}
                >
                  {isGoalDisplayed ? "Hide Goal" : "Display Goal"}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleD20Display}
                  className="w-full"
                  disabled={!isD20Displayed && false}
                >
                  {isD20Displayed ? "Hide D20" : "Display D20"}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={rollD20}
                  disabled={isRolling}
                  className="w-full"
                >
                  {isRolling ? "Rolling..." : "Roll D20"}
                </Button>

                {d20Result && (
                  <div className="p-3 bg-primary/10 border border-primary rounded-lg">
                    <p className="text-sm font-medium text-primary">
                      D20 Result: {d20Result}
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* GM Dialog */}
            <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5" />
                <h2 className="text-lg font-semibold">GM Dialog</h2>
              </div>
              
              {dialogData && currentDialog.length > 0 ? (
                <div className="space-y-4">
                  {/* All Dialog Lines for Current Slide */}
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {currentDialog.map((line, index) => (
                      <div key={index} className="p-3 bg-background/50 rounded-lg border-l-4 border-primary">
                        <div className="text-sm font-medium text-primary mb-1">GM</div>
                        <div className="text-sm whitespace-pre-wrap">{line.line}</div>
                      </div>
                    ))}
                    
                    {/* Dialog Navigation */}
                    <div className="flex justify-between items-center pt-2 sticky bottom-0 bg-background/80 backdrop-blur-sm">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigateDialog('prev')}
                        disabled={currentSlide === 0}
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous Slide
                      </Button>
                      
                      <span className="text-xs text-muted-foreground">
                        Slide {currentSlide + 1} Dialog
                      </span>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigateDialog('next')}
                        disabled={currentSlide === slides.length - 1}
                        className={highlightNext ? "bg-primary text-primary-foreground animate-pulse" : ""}
                      >
                        Next Slide
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No dialog available for this slide</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

