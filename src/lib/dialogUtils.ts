export interface DialogLine {
  character: string;
  line: string;
}

export interface Scene {
  scene_number: string;
  scene_title: string;
  time_range: string;
  dialogue: DialogLine[];
}

export interface DialogData {
  title: string;
  meta: {
    notes: string;
  };
  scenes: Scene[];
}

// Parse the dialog JSON and create slide-to-dialog mapping based on slide markers
export function parseDialogData(dialogData: DialogData) {
  const slideDialogMap: { [slideNumber: number]: DialogLine[] } = {};
  
  // Process all scenes and extract dialog segments by slide markers
  dialogData.scenes.forEach((scene) => {
    const gmLines = scene.dialogue.filter(line => line.character === 'GM');
    
    let currentSlideNumber = 0;
    let currentSlideDialog: DialogLine[] = [];
    
    gmLines.forEach((line) => {
      // Check if this line is a slide marker
      const slideMatch = line.line.match(/\[Slide\s*(\d+)\]/i);
      
      if (slideMatch) {
        // Save previous slide dialog if it exists
        if (currentSlideNumber > 0 && currentSlideDialog.length > 0) {
          slideDialogMap[currentSlideNumber] = [...currentSlideDialog];
        }
        
        // Start new slide
        currentSlideNumber = parseInt(slideMatch[1]);
        currentSlideDialog = [];
      } else {
        // Add line to current slide dialog
        currentSlideDialog.push(line);
      }
    });
    
    // Save the last slide dialog
    if (currentSlideNumber > 0 && currentSlideDialog.length > 0) {
      slideDialogMap[currentSlideNumber] = [...currentSlideDialog];
    }
  });
  
  return slideDialogMap;
}

// Get dialog for a specific slide
export function getDialogForSlide(slideNumber: number, dialogData: DialogData): DialogLine[] {
  const dialogMap = parseDialogData(dialogData);
  return dialogMap[slideNumber] || [];
}

// Get scene information for a slide
export function getSceneForSlide(slideNumber: number, dialogData: DialogData): Scene | null {
  const sceneIndex = slideNumber - 1;
  return dialogData.scenes[sceneIndex] || null;
}

// Get available scene options for scene 3
export function getScene3Options(dialogData: DialogData): Scene[] {
  return dialogData.scenes.filter(scene => 
    scene.scene_number === '3A' || scene.scene_number === '3B'
  );
}
