import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music, Bell, X } from "lucide-react";
import { BACKGROUND_MUSIC } from "@/config/proposalConfig";

/**
 * Background music player.
 *
 * Browsers block audio from starting on its own, so we try to autoplay and,
 * if that is blocked, start on the visitor's first tap/click instead.
 * Once the visitor turns the music off manually, it stays off.
 */
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showNotice, setShowNotice] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mutedByUserRef = useRef(false);

  useEffect(() => {
    if (!BACKGROUND_MUSIC.src) return;

    const audio = new Audio(BACKGROUND_MUSIC.src);
    audio.loop = BACKGROUND_MUSIC.loop;
    audio.volume = BACKGROUND_MUSIC.volume;
    audio.preload = "auto";
    audioRef.current = audio;

    const removeListeners = () => {
      window.removeEventListener("pointerdown", startOnInteract);
      window.removeEventListener("keydown", startOnInteract);
    };

    // Starts the music on the first interaction, unless it was turned off.
    async function startOnInteract() {
      if (!audioRef.current || mutedByUserRef.current) return;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setShowNotice(false);
        removeListeners();
      } catch {
        /* still blocked - try again on the next interaction */
      }
    }

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setShowNotice(true);
        window.addEventListener("pointerdown", startOnInteract);
        window.addEventListener("keydown", startOnInteract);
      });

    return () => {
      removeListeners();
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      mutedByUserRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      mutedByUserRef.current = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setShowNotice(false);
        })
        .catch(() => setShowNotice(true));
    }
  };

  // Music is switched off in the config - hide the button entirely.
  if (!BACKGROUND_MUSIC.src) return null;

  return (
    <>
      {showNotice && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-5 py-3 rounded-full bg-card/90 backdrop-blur-xl border border-accent/40 text-foreground animate-in fade-in slide-in-from-top-2 duration-500"
          style={{
            boxShadow:
              "0 8px 32px hsl(var(--accent) / 0.3), 0 0 60px hsl(var(--primary) / 0.15)",
          }}
        >
          <Bell className="w-4 h-4 text-accent animate-pulse" />
          <span className="text-sm font-medium">
            Ligue a musica para uma experiencia mais romantica 💖
          </span>
          <button
            type="button"
            onClick={() => setShowNotice(false)}
            className="ml-1 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={togglePlay}
        className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-card/80 backdrop-blur-xl border border-primary/20 text-foreground transition-all duration-300 hover:bg-card hover:border-primary/40 hover:scale-105"
        style={{
          boxShadow:
            "0 4px 24px hsl(var(--primary) / 0.2), 0 0 40px hsl(var(--primary) / 0.1)",
        }}
        aria-label={isPlaying ? "Turn music off" : "Turn music on"}
      >
        <Music className="w-4 h-4 text-primary" />
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">
              Off
            </span>
          </>
        )}
      </button>
    </>
  );
};

export default AudioPlayer;
