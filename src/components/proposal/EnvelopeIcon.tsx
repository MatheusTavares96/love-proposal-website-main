import { Heart } from "lucide-react";

interface EnvelopeIconProps {
  isOpen?: boolean;
}

const EnvelopeIcon = ({ isOpen = true }: EnvelopeIconProps) => {
  return (
    <div className="relative w-32 h-24 mx-auto animate-mascot-bounce">
      {/* Envelope body */}
      <div className="absolute inset-0 bg-foreground/90 rounded-lg border-2 border-primary/30 shadow-lg" />
      
      {/* Letter peeking out */}
      {isOpen && (
        <div className="absolute -top-8 left-2 right-2 h-16 bg-foreground rounded-t-md border-2 border-primary/30 flex items-center justify-center">
          <Heart className="w-6 h-6 text-accent fill-accent animate-pulse" />
          <div className="absolute top-2 left-4 right-4 space-y-1">
            <div className="h-0.5 bg-primary/40 rounded" />
            <div className="h-0.5 bg-primary/40 rounded w-3/4" />
            <div className="h-0.5 bg-primary/40 rounded w-1/2" />
          </div>
        </div>
      )}
      
      {/* Envelope flap */}
      <div 
        className="absolute top-0 left-0 right-0 h-0 border-l-[64px] border-r-[64px] border-t-[32px] border-l-transparent border-r-transparent border-t-primary/60"
        style={{
          transform: isOpen ? 'rotateX(180deg) translateY(-100%)' : 'rotateX(0deg)',
          transformOrigin: 'top center',
          transition: 'transform 0.5s ease-out',
        }}
      />
      
      {/* V-fold lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 96">
        <path d="M0 0 L64 48 L128 0" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.3" />
      </svg>
    </div>
  );
};

export default EnvelopeIcon;
