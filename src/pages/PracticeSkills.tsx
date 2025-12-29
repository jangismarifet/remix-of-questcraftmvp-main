import d20Thumbnail from "@/assets/images/d20Thumbnail.png";
import npcThumbnail from "@/assets/images/toypurinaThumbnail.png";
import battleThumbnail from "@/assets/images/huntingThumbnail.png";
import tongvaScript from "@/assets/TongvaScript.pdf";
import characterSheets from "@/assets/CharacterSheets.pdf";
import { PracticeCard } from "@/components/PracticeCard";

// Practice activities data
const practiceActivities = [{
  id: "code-d20",
  title: "Code a D20",
  image: d20Thumbnail,
  buttons: [
    {
      text: "Watch the Code-Along Video",
      iframe: "https://drive.google.com/file/d/1RS9ORIX0ZCiBum-4aafTDs6WjAfE_TkG/preview"
    },
    {
      text: "Try Completed Project", 
      iframe: "https://scratch.mit.edu/projects/1203296049/embed"
    }
  ]
}, {
  id: "meet-npc",
  title: "Meet an NPC",
  image: npcThumbnail,
  buttonText: "Say Hello"
}, {
  id: "code-hunting-game",
  title: "Code the Tongva Hunting Game",
  image: battleThumbnail,
  buttons: [
    {
      text: "Watch the Code-Along Video",
      iframe: "https://drive.google.com/file/d/116fL36iTjCSbtcgYki6D287bE2CQBhps/preview"
    },
    {
      text: "Try Completed Project",
      iframe: "https://scratch.mit.edu/projects/1152671177/embed"
    }
  ]
}];

// Simple click handler - easy to convert to vanilla JS
function handlePracticeClick(activityId) {
  console.log(`Starting practice activity: ${activityId}`);
  alert(`Starting practice activity: ${activityId}`);
}

export default function PracticeSkills() {
  const handleOpenGMScript = () => {
    window.open(tongvaScript, "_blank");
  };

  const handlePrintCharacterSheets = () => {
    window.open(characterSheets, "_blank");
  };

  const handleBeginAdventure = () => {
    window.location.href = "/adventure/tongva";
  };

  return (
    <div className="min-h-screen bg-gradient-background">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">Tongva Hunters</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          The Time Guardians have summoned you! They are a group of superheroes who ensure that the histories, traditions, and culture of people from all over the world are remembered.
          </p>
        </div>

        {/* Ready for Adventure Section - Two Column Layout */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column - GM Resources and Character Prep */}
          <div className="space-y-6">
            {/* Game Master Resources */}
            <div className="bg-card backdrop-blur-sm rounded-2xl p-6 border-2 border-transparent" style={{borderImage: 'var(--gradient-outline) 1'}}>
              <h3 className="text-xl font-semibold text-foreground mb-4">Game Master Resources</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={handleOpenGMScript}
                    className="flex items-center gap-2 text-foreground hover:text-primary-glow transition-colors"
                  >
                    Open GM Script
                    <span className="text-sm">↗</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Character Preparation */}
            <div className="bg-card backdrop-blur-sm rounded-2xl p-6 border-2 border-transparent" style={{borderImage: 'var(--gradient-outline) 1'}}>
              <h3 className="text-xl font-semibold text-foreground mb-4">Character Preparation</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={handlePrintCharacterSheets}
                    className="flex items-center gap-2 text-foreground hover:text-primary-glow transition-colors"
                  >
                    Print Character Sheets
                    <span className="text-sm">↗</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Video and Start Button */}
          <div className="space-y-6">
            {/* Play Intro Video */}
            <div className="bg-card backdrop-blur-sm rounded-2xl p-6 border-2 border-transparent" style={{borderImage: 'var(--gradient-outline) 1'}}>
              <h3 className="text-xl font-semibold text-foreground mb-4">Adventure Introduction</h3>
              
              {/* Adventure Introduction Video */}
              <div className="rounded-2xl overflow-hidden mb-6">
                <iframe
                  src="https://drive.google.com/file/d/1C6ylp2YRH4mlEfe-neW8WkgYZiesjLCa/preview"
                  width="100%"
                  height="315"
                  allow="autoplay"
                  className="w-full aspect-video"
                  title="Tongva Adventure Introduction"
                ></iframe>
              </div>
              
              <button 
                onClick={handleBeginAdventure}
                className="w-full bg-gradient-primary px-6 py-3 rounded-lg text-white font-semibold hover:shadow-glow transition-all"
              >
                Begin Tongva Adventure
              </button>
            </div>
          </div>
        </div>

        {/* Practice Your Skills Section - Moved to Bottom */}
        <div className="mt-24">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Practice Your Skills
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Sharpen your skills before embarking on an adventure
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {practiceActivities.map((activity, index) => (
              <div key={activity.id} className="opacity-0 animate-fade-in" style={{animationDelay: `${index * 150}ms`, animationFillMode: 'forwards'}}>
                <PracticeCard 
                  title={activity.title} 
                  image={activity.image} 
                  buttonText={activity.buttonText}
                  buttons={activity.buttons}
                  activityId={activity.id}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Back to Dashboard Button */}
        <div className="text-center mt-16">
          <button
            onClick={() => window.location.href = '/'}
            className="border-2 px-6 py-3 rounded-lg bg-transparent text-foreground hover:bg-primary/10 transition-colors"
            style={{borderImage: 'var(--gradient-outline) 1'}}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
