import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CAROUSEL_PHOTOS } from "@/config/proposalConfig";

const PhotoCarousel = () => {
  const [current, setCurrent] = useState(0);
  const photos = CAROUSEL_PHOTOS;

  const next = () => setCurrent((prev) => (prev + 1) % photos.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + photos.length) % photos.length);

  const getPrevIndex = () => (current - 1 + photos.length) % photos.length;
  const getNextIndex = () => (current + 1) % photos.length;

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Main carousel container */}
      <div className="relative flex items-center justify-center gap-4 py-8">
        {/* Previous preview */}
        <div
          className="hidden md:block w-48 h-64 rounded-2xl overflow-hidden opacity-40 blur-[1px] transition-all duration-500 cursor-pointer hover:opacity-60"
          onClick={prev}
          style={{
            boxShadow: "0 15px 30px hsl(0 0% 0% / 0.2)",
          }}
        >
          <img
            src={photos[getPrevIndex()].src}
            alt="Previous"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Current photo - NO CAPTION */}
        <div className="relative">
          <div
            className="w-72 sm:w-80 md:w-96 h-80 sm:h-96 md:h-[28rem] rounded-3xl overflow-hidden border-4 border-primary/20 transition-all duration-500"
            style={{
              boxShadow: `
                0 0 0 8px hsl(var(--background) / 0.5),
                0 0 80px hsl(var(--primary) / 0.2),
                0 30px 60px hsl(0 0% 0% / 0.4)
              `,
            }}
          >
            <img
              src={photos[current].src}
              alt="Memory"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Next preview */}
        <div
          className="hidden md:block w-48 h-64 rounded-2xl overflow-hidden opacity-40 blur-[1px] transition-all duration-500 cursor-pointer hover:opacity-60"
          onClick={next}
          style={{
            boxShadow: "0 15px 30px hsl(0 0% 0% / 0.2)",
          }}
        >
          <img
            src={photos[getNextIndex()].src}
            alt="Next"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center justify-center gap-6 mt-6">
        <button
          onClick={prev}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border border-primary/20 text-primary transition-all duration-300 hover:bg-card hover:border-primary/40 hover:scale-110"
          style={{
            boxShadow: "0 4px 20px hsl(var(--primary) / 0.15)",
          }}
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Dots indicator */}
        <div className="flex items-center gap-3">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`transition-all duration-300 rounded-full ${
                index === current
                  ? "w-8 h-3 bg-primary"
                  : "w-3 h-3 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to photo ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border border-primary/20 text-primary transition-all duration-300 hover:bg-card hover:border-primary/40 hover:scale-110"
          style={{
            boxShadow: "0 4px 20px hsl(var(--primary) / 0.15)",
          }}
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default PhotoCarousel;
