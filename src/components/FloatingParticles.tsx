import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  type: 'heart' | 'dot' | 'sparkle';
  opacity: number;
}

const FloatingParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 25; i++) {
        const types: ('heart' | 'dot' | 'sparkle')[] = ['heart', 'dot', 'sparkle'];
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 12 + 6,
          delay: Math.random() * 8,
          duration: Math.random() * 15 + 15,
          type: types[Math.floor(Math.random() * types.length)],
          opacity: Math.random() * 0.3 + 0.15,
        });
      }
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  const renderParticle = (particle: Particle) => {
    const baseStyle = {
      left: `${particle.x}%`,
      top: `${particle.y}%`,
      animationDelay: `${particle.delay}s`,
      animationDuration: `${particle.duration}s`,
      opacity: particle.opacity,
    };

    if (particle.type === 'heart') {
      return (
        <div
          key={particle.id}
          className="absolute animate-float-slow text-primary/40"
          style={{
            ...baseStyle,
            fontSize: `${particle.size}px`,
          }}
        >
          ♥
        </div>
      );
    }

    if (particle.type === 'sparkle') {
      return (
        <div
          key={particle.id}
          className="absolute animate-float-slow text-accent/30"
          style={{
            ...baseStyle,
            fontSize: `${particle.size * 0.8}px`,
          }}
        >
          ✦
        </div>
      );
    }

    return (
      <div
        key={particle.id}
        className="absolute rounded-full bg-gradient-to-br from-primary/30 to-accent/20 animate-float-slow"
        style={{
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          filter: 'blur(1px)',
        }}
      />
    );
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(renderParticle)}
    </div>
  );
};

export default FloatingParticles;