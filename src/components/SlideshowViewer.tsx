import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Home, Play, Pause, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Slide {
  id: number;
  title: string;
  content: string;
  image?: string;
}

interface Section {
  name: string;
  startSlide: number;
}

interface SlideshowViewerProps {
  title: string;
  slides: Slide[];
  theme?: "tech" | "nature" | "art" | "business";
  sections?: Section[];
  enableCommandCenter?: boolean;
  dialogData?: any;
  customSlideActions?: (slideIndex: number, goToSlide: (index: number) => void) => React.ReactNode | null;
}

export function SlideshowViewer({ title, slides, theme = "tech", sections = [], enableCommandCenter = false, dialogData, customSlideActions }: SlideshowViewerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [transitionData, setTransitionData] = useState<{ current: string; next: string } | null>(null);
  const [commandCenterWindow, setCommandCenterWindow] = useState<Window | null>(null);
  const [showGoal, setShowGoal] = useState(false);
  const [showD20, setShowD20] = useState(false);
  const [d20Goal, setD20Goal] = useState<number>(0);
  const [d20Result, setD20Result] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [isUIHidden, setIsUIHidden] = useState(false);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const navigate = useNavigate();

  const getCurrentSection = (slideNumber: number) => {
    for (let i = sections.length - 1; i >= 0; i--) {
      if (slideNumber >= sections[i].startSlide - 1) {
        return sections[i].name;
      }
    }
    return "Introduction";
  };

  const getNextSection = (slideNumber: number) => {
    const currentSectionIndex = sections.findIndex(section => 
      slideNumber < section.startSlide - 1
    );
    return currentSectionIndex !== -1 ? sections[currentSectionIndex].name : null;
  };

  const isLastSlideOfSection = (slideNumber: number) => {
    if (sections.length === 0) return false;
    
    const nextSectionIndex = sections.findIndex(section => 
      slideNumber + 1 < section.startSlide - 1
    );
    
    if (nextSectionIndex === -1) return false;
    
    return slideNumber + 2 === sections[nextSectionIndex].startSlide;
  };

  const nextSlide = () => {
    if (sections.length > 0 && isLastSlideOfSection(currentSlide)) {
      const currentSection = getCurrentSection(currentSlide);
      const nextSection = getNextSection(currentSlide);
      
      if (nextSection) {
        setTransitionData({ current: currentSection, next: nextSection });
        setShowTransition(true);
        return;
      }
    }
    
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setShowTransition(false);
  };

  const continueToNextSection = () => {
    setShowTransition(false);
    setCurrentSlide((prev) => prev + 1);
  };

  // BroadcastChannel communication for command center
  useEffect(() => {
    if (enableCommandCenter) {
      channelRef.current = new BroadcastChannel('slideshow-control');
      
      const channel = channelRef.current;
      
      // Listen for commands from command center
      channel.addEventListener('message', (event) => {
        switch (event.data.type) {
          case 'navigate-slide':
            if (event.data.direction === 'next') {
              nextSlide();
            } else if (event.data.direction === 'prev') {
              prevSlide();
            }
            break;
          case 'go-to-slide':
            goToSlide(event.data.slideIndex);
            break;
          case 'request-slide-data':
            // Send current slide data to command center
            channel.postMessage({
              type: 'slideshow-data',
              currentSlide: currentSlide,
              totalSlides: slides.length,
              title: title
            });
            break;
          case 'display-goal':
            setShowGoal(true);
            setD20Goal(event.data.goal);
            break;
          case 'hide-goal':
            setShowGoal(false);
            break;
          case 'display-d20':
            setShowD20(true);
            setD20Result(null);
            break;
          case 'hide-d20':
            setShowD20(false);
            setD20Result(null);
            break;
          case 'roll-d20':
            setIsRolling(true);
            setD20Result(null);
            // Simulate rolling animation for 2 seconds
            setTimeout(() => {
              const result = Math.floor(Math.random() * 20) + 1;
              setD20Result(result);
              setIsRolling(false);
              // Send result back to command center
              channel.postMessage({
                type: 'd20-roll-result',
                result: result
              });
            }, 2000);
            break;
          case 'toggle-ui':
            setIsUIHidden(event.data.hidden);
            break;
        }
      });

      return () => {
        channel.close();
      };
    }
  }, [enableCommandCenter, currentSlide, slides.length, title]);

  // Notify command center of slide changes
  useEffect(() => {
    if (channelRef.current && enableCommandCenter) {
      channelRef.current.postMessage({
        type: 'slide-changed',
        slideIndex: currentSlide,
        totalSlides: slides.length
      });
    }
  }, [currentSlide, enableCommandCenter, slides.length]);

  const openCommandCenter = () => {
    if (commandCenterWindow && !commandCenterWindow.closed) {
      commandCenterWindow.focus();
      return;
    }

    // Generate a unique key for this command center session
    const dataKey = `command-center-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
    
    // Store large data in sessionStorage to avoid URL length limits
    try {
      sessionStorage.setItem(`${dataKey}-slides`, JSON.stringify(slides));
      if (dialogData) {
        sessionStorage.setItem(`${dataKey}-dialogData`, JSON.stringify(dialogData));
      }
    } catch (error) {
      console.error('Failed to store command center data:', error);
      // Fallback: try with smaller data or show error
      alert('Failed to open command center. Data too large.');
      return;
    }

    // Build URL with minimal params (only small data in URL)
    const params = new URLSearchParams();
    params.set('title', title);
    params.set('theme', theme);
    params.set('key', dataKey);
    
    const commandCenterUrl = `/command-center?${params.toString()}`;
    
    // Open the command center in a new window
    const newWindow = window.open(
      commandCenterUrl,
      'command-center',
      'width=1200,height=800,scrollbars=yes,resizable=yes'
    );
    
    if (newWindow) {
      setCommandCenterWindow(newWindow);
    }
  };

  React.useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(nextSlide, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const themeGradients = {
    tech: "bg-gradient-to-br from-primary/20 via-background to-primary/10",
    nature: "bg-gradient-to-br from-green-500/20 via-background to-green-300/10",
    art: "bg-gradient-to-br from-purple-500/20 via-background to-pink-300/10",
    business: "bg-gradient-to-br from-blue-500/20 via-background to-indigo-300/10"
  };

  if (showTransition && transitionData) {
    return (
      <div className={`min-h-screen ${themeGradients[theme]} flex items-center justify-center`}>
        <Card className="max-w-md w-full mx-6 bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated text-center p-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            <em>{transitionData.current}</em> Complete
          </h2>
          <div className="mb-6">
            <div className="w-16 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <Button 
            onClick={continueToNextSection}
            className="bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300"
          >
            Continue to <em>{transitionData.next}</em>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className={`h-screen flex flex-col overflow-hidden ${themeGradients[theme]}`}>
      {/* Header */}
      <div className="flex-shrink-0 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="px-4 py-3 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <Home className="h-4 w-4" />
            Back to Dashboard
          </Button>
          
          <h1 className="text-lg md:text-xl lg:text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent truncate">
            {title}
          </h1>
          
          <div className="flex items-center gap-2">
            {enableCommandCenter && (
              <Button
                variant="outline"
                size="sm"
                onClick={openCommandCenter}
                className="flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="hidden sm:inline">Command Center</span>
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Slideshow */}
      <div className="flex-1 flex flex-col p-2 md:p-4 min-h-0">
        <Card className="flex-1 relative overflow-hidden bg-gradient-card backdrop-blur-sm border-border/50 shadow-elevated flex flex-col min-h-0">
          <div className="flex-1 bg-muted/50 flex items-center justify-center relative min-h-0">
            {slides[currentSlide]?.image ? (
              <img 
                src={slides[currentSlide].image} 
                alt={slides[currentSlide].title}
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <div className="text-center space-y-3 md:space-y-4 p-4 md:p-6 lg:p-8">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                  {slides[currentSlide]?.title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
                  {slides[currentSlide]?.content}
                </p>
              </div>
            )}
            
            {/* Goal and D20 Display Overlay */}
            {(showGoal || showD20) && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <div className="bg-background/95 backdrop-blur-sm rounded-lg p-4 md:p-6 lg:p-8 text-center shadow-2xl border border-border/50 max-w-sm w-full">
                  {showGoal && (
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground mb-3 md:mb-4">Goal: {d20Goal}</h3>
                  )}
                  {showD20 && (
                    <>
                      <div className="relative">
                        <div className={`w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 mx-auto bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center text-white font-bold text-2xl md:text-3xl lg:text-4xl shadow-lg transition-all duration-300 ${
                          isRolling ? 'animate-spin' : ''
                        }`}>
                          {isRolling ? '?' : d20Result ?? '?'}
                        </div>
                        {isRolling && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-6 h-6 md:w-8 md:h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                          </div>
                        )}
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground mt-3 md:mt-4">
                        {isRolling ? 'Rolling...' : d20Result ? `Rolled: ${d20Result}` : 'Ready to roll'}
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Overlay */}
            <div className="absolute inset-0 flex items-center justify-between p-2 md:p-4 lg:p-6 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <Button
                variant="secondary"
                size="icon"
                onClick={prevSlide}
                className="bg-background/80 backdrop-blur-sm hover:bg-background/90"
              >
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={nextSlide}
                className="bg-background/80 backdrop-blur-sm hover:bg-background/90"
              >
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
          </div>
          
          {/* Slide Info */}
          {!isUIHidden && (
            <div className="flex-shrink-0 p-3 md:p-4 lg:p-6 bg-background/50 backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3 md:mb-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground truncate">
                  {slides[currentSlide]?.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Slide {currentSlide + 1} of {slides.length}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={prevSlide} className="flex-1 sm:flex-none">
                  <ChevronLeft className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                  <span className="hidden sm:inline">Previous</span>
                </Button>
                {!customSlideActions || !customSlideActions(currentSlide, goToSlide) ? (
                  <Button variant="outline" size="sm" onClick={nextSlide} className="flex-1 sm:flex-none">
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="h-3 w-3 md:h-4 md:w-4 ml-1" />
                  </Button>
                ) : null}
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-muted rounded-full h-1 md:h-2 mb-3 md:mb-4">
              <div 
                className="bg-gradient-primary h-1 md:h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              />
            </div>
            
            {/* Custom Actions Section - Show below progress bar if custom actions are provided */}
            {customSlideActions && customSlideActions(currentSlide, goToSlide) && (
              <div className="mb-3 md:mb-4">
                {customSlideActions(currentSlide, goToSlide)}
              </div>
            )}
            
            {/* Slide Dots */}
            <div className="flex justify-center gap-1 md:gap-2 flex-wrap">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? "bg-primary scale-125" 
                      : "bg-muted hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>
          </div>
          )}
        </Card>
      </div>
    </div>
  );
}