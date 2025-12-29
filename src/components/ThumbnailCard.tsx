// Simplified component - remove TypeScript interfaces and complex props
export function ThumbnailCard({ title, description, image, href }) {
  return (
    <div className="group relative overflow-hidden bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-elevated transition-all duration-500 hover:scale-[1.02] h-full flex flex-col">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <div className="p-6 space-y-4 flex flex-col flex-grow">
        <div className="space-y-2 flex-grow">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary-glow transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
        
        <button 
          onClick={() => window.location.href = href}
          className="w-full bg-gradient-primary hover:shadow-glow group-hover:animate-pulse-glow transition-all duration-300 px-4 py-2 rounded-lg text-white font-medium mt-auto"
        >
          Start Adventure
        </button>
      </div>
    </div>
  );
}