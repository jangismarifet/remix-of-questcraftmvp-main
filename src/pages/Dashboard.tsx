import tongvaThumbnail from "@/assets/images/timeguardiansbanner.png";
import curseThumbnail from "@/assets/images/curseThumbnail.png";
import diamondThumbnail from "@/assets/images/diamondThumbnail.png";
import ultimateEggThumbnail from "@/assets/images/ultimateEggThumbnail.png";
import whiteFlameThumbnail from "@/assets/images/whiteFlameThumbnail.png";
import americanRevThumbnail from "@/assets/images/americanRevThumbnail.png";
import biomeEp1Thumbnail from "@/assets/images/Biome Warriors Red Sky at Morning/BiomeEp1Thumbnail.png";
import biomeEp2Thumbnail from "@/assets/images/Biome Warriors Sailor's Warning/BiomeEp2Thumbnail.png";
import biomeEp3Thumbnail from "@/assets/images/Biome Warriors Chasing Petrichor/BiomeEp3Thumbnail.png";
import biomeEp4Thumbnail from "@/assets/images/Biome Warriors In the Clouds/BiomeEp4Thumbnail.png";
import biomeEp5Thumbnail from "@/assets/images/Biome Warriors Climate Chaos/BiomeEp5Thumbnail.png";
import zodiacRaceThumbnail from "@/assets/images/zodiacRaceThumbnail.png";
import { ThumbnailCard } from "@/components/ThumbnailCard";

// Simple data arrays - easy to convert to JSON
const slideshows = [{
    id: "tongva",
    title: "Tongva: Time Guardians",
    description: "The Time Guardians have summoned you! They are a group of superheroes who ensure that the histories, traditions, and culture of people from all over the world are remembered.",
    image: tongvaThumbnail,
    href: "/practice-skills"
  },
  {
    id: "curseOfRiverVillage",
    title: "Curse of River Village",
    description: "Players solve riddles, cross rivers, and face a cursed spirit in this Bengali-inspired adventure.",
    image: curseThumbnail,
    href: "/adventure/curse"
  },
  {
    id: "biomewarriors",
    title: "Biome Warriors",
    description: "Quest of the Stormkeepers Ep. 1 - Red Sky at Morning. Students will play the Biome Warriors, a group of magically talented heroes hailing from diverse backgrounds, biomes, and climates.",
    image: biomeEp1Thumbnail,
    href: "/adventure/biomewarriors"
  },
  {
    id: "biomewarriors_ep2",
    title: "Biome Warriors Episode 2",
    description: "Quest of the Stormkeepers Ep. 2 - Sailors' Warning. Petrichor, the Storm Hound, nudges at the window and characters decide how to interact with him.",
    image: biomeEp2Thumbnail,
    href: "/adventure/biomewarriors-ep2"
  },
  {
    id: "biomewarriors_ep3",
    title: "Biome Warriors Episode 3",
    description: "Quest of the Stormkeepers Ep. 3 - Chasing Petrichor. Students meet and NPC and make observations about the cumulonimbus cloud in a bottle to solidify their understanding of how clouds are made up of water.",
    image: biomeEp3Thumbnail,
    href: "/adventure/biomewarriors-ep3"
  },
  {
    id: "biomewarriors_ep4",
    title: "Biome Warriors Episode 4",
    description: "Quest of the Stormkeepers Ep. 4 - Into the Clouds. Students learn to identify the difference between stratus clouds and cumulus clouds",
    image: biomeEp4Thumbnail,
    href: "/adventure/biomewarriors-ep4"
  },
  {
    id: "biomewarriors_ep5",
    title: "Lesson 5 - Climate Chaos",
    description: "Following the movement of the wind, the characters fly on the hawk's back and follow Nimbus. He is going to fly over all the biomes the characters care about and the students must stop him!",
    image: biomeEp5Thumbnail,
    href: "/adventure/biomewarriors-ep5"
  },
  {
    id: "hirabari",
    title: "Hirabari and the Diamond of Power",
    description: "Set in a Bengali-inspired kingdom under colonial rule, players search for the legendary Gohinoor Diamond.",
    image: diamondThumbnail,
    href: "/adventure/hirabari"
  },
  {
    id: "ultimateEgg",
    title: "The Ultimate Egg",
    description: "Players role-play as Pokémon-inspired creatures who uncover the truth behind Emberglow Town’s missing leader and a stolen legendary egg, while battling the forces of Team Chaos.",
    image: ultimateEggThumbnail,
    href: "/adventure/ultimate-egg"
  },
  {
    id: "whiteFlame",
    title: "The White Flame",
    description: "Players investigate a mysterious dragonfire consuming a village shop, uncovering secrets of friendship, betrayal, and restless spirits.",
    image: whiteFlameThumbnail,
    href: "/adventure/white-flame"
  },
  {
    id: "americanRev",
    title: "The American Revolution",
    description: "Players travel to the 1770s to stop the Time Traveling Trickster from helping the British win the American Revolution, experiencing life in the Colonies, debating loyalty vs. rebellion, and joining key moments from Paul Revere’s Ride to the Battle of Saratoga.",
    image: americanRevThumbnail,
    href: "/adventure/american-revolution"
  },
  {
    id: "zodiacRace",
    title: "Zodiac Race",
    description: "Players role-play beloved characters in a Lunar New Year celebration, solving riddles and challenges inspired by the Chinese Zodiac.",
    image: zodiacRaceThumbnail,
    href: "/adventure/zodiac-race"
  }];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-background">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">Quest Craft</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Culturally diverse adventures that spark imagination, build social connection, and grow real-world skills for navigating life's quests.
          </p>
        </div>

        {/* Grid of Thumbnails - Simple HTML structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto">
          {slideshows.map((slideshow, index) => (
            <div key={slideshow.id} className="opacity-0 animate-fade-in" style={{animationDelay: `${index * 150}ms`, animationFillMode: 'forwards'}}>
              <ThumbnailCard 
                title={slideshow.title} 
                description={slideshow.description} 
                image={slideshow.image} 
                href={slideshow.href} 
              />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Click on any thumbnail to start exploring
          </p>
        </div>
      </div>
    </div>
  );
}