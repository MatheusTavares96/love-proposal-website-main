import { useState, useRef, useEffect } from "react";

interface FloatingNoButtonProps {
  children: React.ReactNode;
  onEscape?: () => void;
}

const FloatingNoButton = ({ children, onEscape }: FloatingNoButtonProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isFloating, setIsFloating] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseEnter = () => {
    // Calculate random offset to "escape" from the cursor
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 200;
    
    setPosition({ x: randomX, y: randomY });
    setIsFloating(true);
    onEscape?.();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    handleMouseEnter();
  };

  // Reset position after a while if mouse leaves the area
  useEffect(() => {
    if (isFloating) {
      const timer = setTimeout(() => {
        setIsFloating(false);
        setPosition({ x: 0, y: 0 });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isFloating, position]);

  return (
    <button
      ref={buttonRef}
      className="relative px-8 py-4 rounded-2xl font-semibold text-lg border-2 border-muted/30 bg-card/60 text-muted-foreground backdrop-blur-sm transition-all duration-500 ease-out cursor-not-allowed hover:shadow-lg"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) ${isFloating ? 'rotate(10deg) scale(0.9)' : ''}`,
        boxShadow: isFloating 
          ? '0 10px 30px hsl(var(--primary) / 0.2)' 
          : '0 4px 15px hsl(0 0% 0% / 0.2)',
      }}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleTouchStart}
      onClick={(e) => e.preventDefault()}
    >
      {children}
    </button>
  );
};

export default FloatingNoButton;
