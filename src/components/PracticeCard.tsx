import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { X } from "lucide-react";

// Simplified component - remove TypeScript interfaces and complex props  
export function PracticeCard({ title, image, buttonText, buttons, activityId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIframe, setCurrentIframe] = useState("");

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div className="group relative overflow-hidden bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-elevated transition-all duration-500 hover:scale-[1.02]">
        <div className="aspect-square relative overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        
        <div className="p-4 space-y-3">
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary-glow transition-colors duration-300">
            {title}
          </h3>
          
          {buttons ? (
            <div className="space-y-2">
              {buttons.map((button, index) => (
                <DialogTrigger key={index} asChild>
                  <button 
                    onClick={() => setCurrentIframe(button.iframe)}
                    className="w-full bg-gradient-primary hover:shadow-glow group-hover:animate-pulse-glow transition-all duration-300 px-3 py-2 rounded-lg text-white font-medium text-sm"
                  >
                    {button.text}
                  </button>
                </DialogTrigger>
              ))}
            </div>
          ) : (
            <button 
              onClick={() => {
                if (activityId === "meet-npc") {
                  window.open("https://www.playlab.ai/project/cmffw7mq20e5anz0uobkjkyjm", "_blank");
                } else {
                  setCurrentIframe("https://chatgpt.com/g/g-68c33ae6bc248191a2fcae1c78edcbb8-toypurina-time-guardian-npc-v2-0");
                  setIsOpen(true);
                }
              }}
              className="w-full bg-gradient-primary hover:shadow-glow group-hover:animate-pulse-glow transition-all duration-300 px-3 py-2 rounded-lg text-white font-medium text-sm"
            >
              {buttonText}
            </button>
          )}
        </div>
      </div>
      
      <DialogContent className="max-w-6xl w-[95vw] h-[90vh] p-0">
        <div className="flex justify-end p-4 absolute top-0 right-0 z-10">
          <button 
            onClick={() => setIsOpen(false)}
            className="bg-background/80 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <iframe
          src={currentIframe || "https://chatgpt.com/g/g-68c33ae6bc248191a2fcae1c78edcbb8-toypurina-time-guardian-npc-v2-0"}
          className="w-full h-full rounded-lg"
          title="Practice Activity"
        />
      </DialogContent>
    </Dialog>
  );
}