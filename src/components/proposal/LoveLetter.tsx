import { Sparkles, Stars } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CONTENT, MASCOTS } from "@/config/proposalConfig";

const LoveLetter = () => {
  const letter = CONTENT.loveLetter;
  
  return (
    <div 
      className="relative bg-gradient-to-br from-card via-card to-secondary/20 border border-primary/20 rounded-3xl p-8 sm:p-12 max-w-2xl w-full overflow-hidden"
      style={{
        boxShadow: `
          0 0 0 1px hsl(var(--primary) / 0.08),
          0 0 120px hsl(var(--primary) / 0.15),
          0 0 60px hsl(var(--accent) / 0.1),
          0 30px 60px hsl(0 0% 0% / 0.4)
        `
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/20 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 30}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Corner decorations with glow */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-primary/30 rounded-tl-xl">
        <Sparkles className="absolute -top-1 -left-1 w-4 h-4 text-accent animate-pulse" />
      </div>
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary/30 rounded-tr-xl">
        <Stars className="absolute -top-1 -right-1 w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-primary/30 rounded-bl-xl">
        <Stars className="absolute -bottom-1 -left-1 w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-primary/30 rounded-br-xl">
        <Sparkles className="absolute -bottom-1 -right-1 w-4 h-4 text-accent animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
      
      {/* Inner glow layers */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-primary/3 via-transparent to-transparent pointer-events-none" />
      
      {/* Cat with hearts image instead of heart icon */}
      <div className="flex justify-center mb-8 relative">
        <div className="relative">
          <img 
            src={MASCOTS.letter} 
            alt="Love" 
            className="w-48 h-48 object-contain animate-gentle-bob drop-shadow-[0_0_30px_hsl(var(--primary)/0.5)]"
          />
          {/* Floating hearts around the image */}
          {['💕', '💖', '✨'].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-lg animate-float"
              style={{
                top: `${-10 + i * 20}%`,
                right: `${-20 + i * 10}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>
      
      {/* Letter content */}
      <ScrollArea className="h-[320px]">
        <div className="relative z-10 space-y-6 text-center pr-4">
          {/* Salutation with shimmer effect */}
          <p className="text-2xl sm:text-3xl font-serif text-primary font-semibold drop-shadow-[0_0_15px_hsl(var(--primary)/0.4)] animate-shimmer bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] bg-clip-text">
            {letter.salutation}
          </p>
          
          {/* Paragraphs with staggered animation */}
          {letter.paragraphs.map((paragraph, index) => (
            <p 
              key={index}
              className="text-foreground/90 text-lg sm:text-xl leading-relaxed font-light transition-all duration-500"
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {paragraph}
            </p>
          ))}
          
          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-primary/40" />
            <span className="text-2xl">💕</span>
            <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-primary/40" />
          </div>
          
          {/* Closing */}
          <div className="pt-4 space-y-3">
            <p className="text-muted-foreground text-lg font-serif italic">
              {letter.closing}
            </p>
            <p className="text-primary text-xl sm:text-2xl font-semibold drop-shadow-[0_0_10px_hsl(var(--primary)/0.3)]">
              {letter.signature}
            </p>
          </div>
        </div>
      </ScrollArea>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card via-card/95 to-transparent pointer-events-none rounded-b-3xl" />
    </div>
  );
};

export default LoveLetter;
