import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Settings, BookOpen } from "lucide-react";
import { DialogData, getDialogForSlide, getSceneForSlide, getScene3Options } from "@/lib/dialogUtils";

interface Slide {
  id: number;
  title: string;
  content: string;
  image?: string;
}

interface CommandCenterProps {
  slides: Slide[];
  title: string;
  theme?: "tech" | "nature" | "art" | "business";
  dialogData?: DialogData;
}

export function CommandCenter({ slides, title, theme = "tech", dialogData }: CommandCenterProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [notes, setNotes] = useState<string>("");
  const [selectedScene3, setSelectedScene3] = useState<string | null>(null);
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

  // Helper function to get current dialog
  const getCurrentDialog = () => {
    if (!dialogData) return [];
    
    // For slide 3, check if we have a selected scene option
    if (currentSlide === 2 && selectedScene3) { // Slide 3 (0-indexed = 2)
      const scene3Options = getScene3Options(dialogData);
      const selectedScene = scene3Options.find(scene => scene.scene_number === selectedScene3);
      return selectedScene ? selectedScene.dialogue.filter(line => line.character === 'GM') : [];
    }
    
    return getDialogForSlide(currentSlide + 1, dialogData);
  };

  // Helper function to get current scene info
  const getCurrentSceneInfo = () => {
    if (!dialogData) return null;
    
    if (currentSlide === 2 && selectedScene3) { // Slide 3 (0-indexed = 2)
      const scene3Options = getScene3Options(dialogData);
      return scene3Options.find(scene => scene.scene_number === selectedScene3) || null;
    }
    
    return getSceneForSlide(currentSlide + 1, dialogData);
  };

  const themeGradients = {
    tech: "bg-gradient-to-br from-primary/20 via-background to-primary/10",
    nature: "bg-gradient-to-br from-green-500/20 via-background to-green-300/10",
    art: "bg-gradient-to-br from-purple-500/20 via-background to-pink-300/10",
    business: "bg-gradient-to-br from-blue-500/20 via-background to-indigo-300/10"
  };

  const currentSlideData = slides[currentSlide];
  const currentDialog = getCurrentDialog();
  const currentSceneInfo = getCurrentSceneInfo();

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
            <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Command Center - {title}
            </h1>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleMute}
                className="flex items-center gap-2"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                {isMuted ? "Unmute" : "Mute"}
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Slide Preview */}
          <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
            <h2 className="text-lg font-semibold mb-4">Current Slide Preview</h2>
            <div className="aspect-video bg-muted/50 rounded-lg overflow-hidden mb-4">
              {currentSlideData?.image ? (
                <img 
                  src={currentSlideData.image} 
                  alt={currentSlideData.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-center p-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {currentSlideData?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {currentSlideData?.content}
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Slide Navigation */}
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateSlide('prev')}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                {currentSlide + 1} of {slides.length}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateSlide('next')}
                className="flex items-center gap-2"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Slide Dots */}
            <div className="flex justify-center gap-2 flex-wrap">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? "bg-primary scale-125" 
                      : "bg-muted hover:bg-muted-foreground"
                  }`}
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

          {/* Notes and Controls */}
          <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
            <h2 className="text-lg font-semibold mb-4">Slide Notes</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-foreground mb-2">
                  {currentSlideData?.title}
                </h3>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add your notes for this slide..."
                  className="w-full h-32 p-3 border border-border rounded-lg bg-background/50 backdrop-blur-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigateSlide('prev')}>
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => navigateSlide('next')}>
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">D20 Roller</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground">Enter the number for a success:</label>
                    <input
                      type="number"
                      value={goalNumber}
                      onChange={(e) => setGoalNumber(e.target.value)}
                      placeholder="e.g., 15"
                      className="w-full mt-1 p-2 border border-border rounded-lg bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      min="1"
                      max="20"
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={toggleGoalDisplay}
                    disabled={!goalNumber && !isGoalDisplayed}
                    className="w-full"
                  >
                    {isGoalDisplayed ? "Hide Goal" : "Display Goal"}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={toggleD20Display}
                    className="w-full"
                  >
                    {isD20Displayed ? "Hide D20" : "Display D20"}
                  </Button>
                  <Button 
                    variant="default" 
                    size="sm" 
                    onClick={rollD20}
                    disabled={isRolling}
                    className="w-full"
                  >
                    {isRolling ? "Rolling..." : "Roll D20"}
                  </Button>
                  {d20Result && (
                    <div className="p-2 bg-primary/10 rounded-lg text-center">
                      <p className="text-sm font-medium">Roll Result: {d20Result}</p>
                      <p className="text-xs text-muted-foreground">
                        {d20Result >= parseInt(goalNumber) ? "Success!" : "Failure"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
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
                {/* Scene Selection for Scene 3 */}
                {currentSlide === 2 && !selectedScene3 && (() => {
                  const scene3Options = getScene3Options(dialogData);
                  return scene3Options.length > 0 ? (
                    <div className="mb-4">
                      <h3 className="font-medium mb-2">Choose Scene Path:</h3>
                      <div className="space-y-2">
                        {scene3Options.map((scene) => (
                          <Button
                            key={scene.scene_number}
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedScene3(scene.scene_number)}
                            className="w-full justify-start"
                          >
                            {scene.scene_title}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ) : null;
                })()}

                {/* Scene Info */}
                {currentSceneInfo && (
                  <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                    <h3 className="font-medium text-sm text-muted-foreground mb-1">Scene Info</h3>
                    <p className="font-semibold text-sm">{currentSceneInfo.scene_title}</p>
                    <p className="text-xs text-muted-foreground">{currentSceneInfo.time_range}</p>
                  </div>
                )}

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

        {/* Bottom Controls */}
        <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Connected to main slideshow
              </span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateSlide('prev')}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous Slide
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigateSlide('next')}
              >
                Next Slide
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
