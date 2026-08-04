import { useState, useEffect } from "react";
import FloatingParticles from "@/components/FloatingParticles";

import EnvelopeIcon from "@/components/proposal/EnvelopeIcon";
import ActionButton from "@/components/proposal/ActionButton";
import PhotoCarousel from "@/components/proposal/PhotoCarousel";
import LoveLetter from "@/components/proposal/LoveLetter";
import ConfettiEffect from "@/components/proposal/ConfettiEffect";
import AudioPlayer from "@/components/proposal/AudioPlayer";

import BackButton from "@/components/proposal/BackButton";
import FloatingNoButton from "@/components/proposal/FloatingNoButton";
import SayYesModal from "@/components/proposal/SayYesModal";
import { Heart, ArrowRight, Sparkles, RotateCcw } from "lucide-react";
import {
  CONTENT,
  MASCOTS,
  ANIMATIONS,
  CAROUSEL_PHOTOS,
} from "@/config/proposalConfig";

type Step =
  | "intro"
  | "honestQuestion"
  | "loveQuestion"
  | "finalConfirm"
  | "carousel"
  | "letter"
  | "final"
  | "celebration";

const STEP_ORDER: Step[] = [
  "intro",
  "honestQuestion",
  "loveQuestion",
  "finalConfirm",
  "carousel",
  "letter",
  "final",
  "celebration",
];

const Index = () => {
  const [step, setStep] = useState<Step>("intro");
  const [showContent, setShowContent] = useState(false);

  const [showSayYesModal, setShowSayYesModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Re-run the entrance animation whenever the screen changes.
  // Using requestAnimationFrame avoids the blank frame a timeout would create.
  useEffect(() => {
    setShowContent(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setShowContent(true));
    });
    window.scrollTo({ top: 0 });
    return () => cancelAnimationFrame(frame);
  }, [step]);

  // Preload every image up front so screens never flash while loading.
  useEffect(() => {
    [...Object.values(MASCOTS), ...CAROUSEL_PHOTOS.map((p) => p.src)].forEach(
      (src) => {
        const img = new Image();
        img.src = src;
      },
    );
  }, []);

  const goBack = () => {
    const currentIndex = STEP_ORDER.indexOf(step);
    if (currentIndex > 0) {
      setStep(STEP_ORDER[currentIndex - 1]);
    }
  };

  const replayAll = () => {
    setStep("intro");
  };

  const canGoBack = step !== "intro" && step !== "celebration";

  const renderStep = () => {
    switch (step) {
      case "intro":
        return (
          <div
            className={`flex flex-col items-center justify-center text-center max-w-2xl mx-auto px-6 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`}
          >
            {/* Mascot with enhanced animation */}
            <div
              className={`mb-8 animate-gentle-bob relative transition-all duration-500 delay-75 ${showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
            >
              <img
                src={MASCOTS.intro}
                alt="Cute mascot"
                className="w-72 h-72 object-contain drop-shadow-[0_0_40px_hsl(var(--accent)/0.5)]"
              />
            </div>

            {/* Heading with shimmer - staggered animation */}
            <h1
              className={`text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary mb-6 font-serif leading-tight tracking-tight whitespace-pre-line animate-shimmer bg-[length:200%_100%] transition-all duration-500 delay-100 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.intro.heading}
            </h1>

            {/* Subtext - staggered animation */}
            <p
              className={`text-muted-foreground text-xl sm:text-2xl mb-12 flex items-center justify-center gap-3 font-light transition-all duration-500 delay-150 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <span>{CONTENT.intro.subtext}</span>
              <Sparkles className="w-5 h-5 text-accent animate-pulse" />
            </p>

            {/* CTA Button - staggered animation */}
            <div
              className={`transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <ActionButton
                variant="primary"
                onClick={() => setStep("honestQuestion")}
                className="group"
              >
                <Heart className="w-5 h-5 group-hover:animate-heart-beat" />
                <span>{CONTENT.intro.buttonText}</span>
              </ActionButton>
            </div>
          </div>
        );

      case "honestQuestion":
        return (
          <div
            className={`flex flex-col items-center justify-center text-center max-w-2xl mx-auto px-6 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Mascot - Sad cat */}
            <div
              className={`mb-6 animate-gentle-bob transition-all duration-500 delay-75 ${showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
            >
              <img
                src={MASCOTS.honest}
                alt="Honest mascot"
                className="w-64 h-64 object-contain drop-shadow-[0_0_30px_hsl(var(--primary)/0.4)]"
              />
            </div>

            {/* Heading - staggered */}
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 font-serif tracking-tight transition-all duration-500 delay-100 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.honestQuestion.heading}
            </h1>

            {/* Subtext - staggered */}
            <p
              className={`text-muted-foreground text-lg sm:text-xl mb-6 font-light transition-all duration-500 delay-150 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.honestQuestion.subtext}
            </p>

            {/* Question - staggered */}
            <h2
              className={`text-2xl sm:text-3xl font-semibold text-primary mb-10 font-serif drop-shadow-[0_0_20px_hsl(var(--primary)/0.4)] transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.honestQuestion.question}
            </h2>

            {/* Buttons - staggered */}
            <div
              className={`flex flex-wrap items-center justify-center gap-6 transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <ActionButton
                variant="yes"
                onClick={() => setStep("loveQuestion")}
              >
                {CONTENT.honestQuestion.yesButton}
              </ActionButton>

              <FloatingNoButton>
                {CONTENT.honestQuestion.noButton}
              </FloatingNoButton>
            </div>
          </div>
        );

      case "loveQuestion":
        return (
          <div
            className={`flex flex-col items-center justify-center text-center max-w-2xl mx-auto px-6 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Cat with flowers image */}
            <div
              className={`mb-6 animate-gentle-bob transition-all duration-500 delay-75 ${showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
            >
              <img
                src={MASCOTS.love}
                alt="Love mascot"
                className="w-72 h-80 object-contain drop-shadow-[0_0_30px_hsl(var(--accent)/0.4)]"
              />
            </div>

            {/* Heading - staggered */}
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 font-serif tracking-tight transition-all duration-500 delay-100 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.loveQuestion.heading}
            </h1>

            {/* Subtext - staggered */}
            <p
              className={`text-muted-foreground text-lg sm:text-xl mb-6 font-light transition-all duration-500 delay-150 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.loveQuestion.subtext}
            </p>

            {/* Question - staggered */}
            <h2
              className={`text-2xl sm:text-3xl font-semibold text-accent mb-10 font-serif drop-shadow-[0_0_20px_hsl(var(--accent)/0.4)] transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.loveQuestion.question}
            </h2>

            {/* Buttons - staggered */}
            <div
              className={`flex flex-wrap items-center justify-center gap-6 transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <ActionButton
                variant="yes"
                onClick={() => setStep("finalConfirm")}
              >
                {CONTENT.loveQuestion.yesButton}
              </ActionButton>

              <FloatingNoButton>
                {CONTENT.loveQuestion.noButton}
              </FloatingNoButton>
            </div>
          </div>
        );

      case "finalConfirm":
        return (
          <div
            className={`flex flex-col items-center justify-center text-center max-w-2xl mx-auto px-6 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Doodle love mascot */}
            <div
              className={`mb-6 animate-wiggle transition-all duration-500 delay-75 ${showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
            >
              <img
                src={MASCOTS.final}
                alt="Love doodle"
                className="w-72 h-72 object-contain drop-shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
              />
            </div>

            {/* Heading - staggered */}
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 font-serif tracking-tight transition-all duration-500 delay-100 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.finalConfirm.heading}
            </h1>

            {/* Subtext - staggered */}
            <p
              className={`text-muted-foreground text-lg sm:text-xl mb-6 font-light transition-all duration-500 delay-150 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.finalConfirm.subtext}
            </p>

            {/* Question - staggered */}
            <h2
              className={`text-2xl sm:text-3xl font-semibold text-primary mb-10 font-serif drop-shadow-[0_0_20px_hsl(var(--primary)/0.4)] transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              {CONTENT.finalConfirm.question}
            </h2>

            {/* Buttons - staggered */}
            <div
              className={`flex flex-wrap items-center justify-center gap-6 transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <ActionButton variant="yes" onClick={() => setStep("carousel")}>
                {CONTENT.finalConfirm.yesButton}
              </ActionButton>

              {/* Let me think button opens modal */}
              <button
                onClick={() => setShowSayYesModal(true)}
                className="px-8 py-5 rounded-2xl font-semibold text-lg border-2 border-muted/30 bg-card/60 text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:bg-card/80 hover:border-accent/40 hover:scale-105 hover:-translate-y-1 active:scale-100 active:translate-y-0"
                style={{
                  boxShadow:
                    "0 10px 40px hsl(0 0% 0% / 0.3), 0 4px 6px hsl(0 0% 0% / 0.2), inset 0 1px 0 hsl(0 0% 100% / 0.1)",
                }}
              >
                {CONTENT.finalConfirm.noButton}
              </button>
            </div>
          </div>
        );

      case "carousel":
        return (
          <div
            className={`flex flex-col items-center w-full max-w-5xl mx-auto px-4 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary text-center mb-4 font-serif leading-tight tracking-tight whitespace-pre-line">
              {CONTENT.carousel.heading}
            </h1>

            {/* Subtext */}
            <p className="text-muted-foreground text-center mb-12 text-xl font-light flex items-center justify-center gap-3">
              <span>{CONTENT.carousel.subtext}</span>
              <span className="text-accent text-2xl">💕</span>
            </p>

            {/* Carousel */}
            <PhotoCarousel />

            {/* Footer text */}
            <p className="text-muted-foreground text-center mt-12 font-serif italic text-xl">
              {CONTENT.carousel.footerText}
            </p>

            {/* CTA Button */}
            <div className="mt-10">
              <ActionButton
                variant="primary"
                onClick={() => setStep("letter")}
                className="group"
              >
                <Heart className="w-5 h-5 fill-current" />
                <span>{CONTENT.carousel.buttonText}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </ActionButton>
            </div>
          </div>
        );

      case "letter":
        return (
          <div
            className={`flex flex-col items-center w-full max-w-2xl mx-auto px-4 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"}`}
          >
            {/* Envelope Icon with enhanced animation */}
            <div
              className={`animate-gentle-bob transition-all duration-500 delay-75 ${showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
            >
              <EnvelopeIcon />
            </div>

            {/* Heading - staggered */}
            <h1
              className={`text-3xl sm:text-4xl font-bold text-foreground text-center mt-10 mb-4 font-serif tracking-tight transition-all duration-500 delay-100 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              Esta carta é só para{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                você
              </span>
              ❤️
            </h1>

            {/* Tap to reveal card - smaller box */}
            <div
              className={`mt-8 w-full max-w-md cursor-pointer group transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              onClick={() => setStep("final")}
            >
              <div
                className="bg-gradient-to-br from-card via-card to-secondary/30 border border-primary/25 rounded-3xl p-8 text-center transition-all duration-500 group-hover:border-primary/50 group-hover:scale-[1.03] group-hover:-translate-y-2 relative overflow-hidden"
                style={{
                  boxShadow: `
                    0 0 60px hsl(var(--primary) / 0.15),
                    0 0 40px hsl(var(--accent) / 0.1),
                    0 20px 40px hsl(0 0% 0% / 0.4),
                    inset 0 1px 0 hsl(0 0% 100% / 0.1)
                  `,
                }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

                <div className="relative">
                  <img
                    src={MASCOTS.letterReveal}
                    alt="Love"
                    className="w-56 h-56 mx-auto mb-4 object-contain animate-gentle-bob drop-shadow-[0_0_20px_hsl(var(--accent)/0.6)]"
                  />
                </div>
                <p className="text-muted-foreground text-lg font-light">
                  {CONTENT.letterReveal.tapText}
                </p>
              </div>
            </div>
          </div>
        );

      case "final":
        return (
          <div
            className={`flex flex-col items-center w-full max-w-3xl mx-auto px-4 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"}`}
          >
            {/* Love Letter */}
            <LoveLetter />

            {/* CTA Button */}
            <div className="mt-12">
              <ActionButton
                variant="primary"
                onClick={() => setStep("celebration")}
                className="animate-pulse-glow"
              >
                <Heart className="w-5 h-5 fill-current" />
                <span>Sim, eu serei sempre sua!!</span>
                <Heart className="w-5 h-5 fill-current" />
              </ActionButton>
            </div>
          </div>
        );

      case "celebration":
        return (
          <>
            {ANIMATIONS.enableConfetti && <ConfettiEffect />}
            <div
              className={`flex flex-col items-center text-center max-w-2xl mx-auto px-6 transition-all duration-500 ease-out ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              {/* Emoji row - staggered */}
              <div
                className={`flex items-center justify-center gap-5 mb-12 transition-all duration-500 delay-75 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                {["💕", "🎉", "💖", "✨", "💕"].map((emoji, i) => (
                  <span
                    key={i}
                    className="text-5xl sm:text-6xl animate-gentle-bob"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  >
                    {emoji}
                  </span>
                ))}
              </div>

              {/* Heading - staggered */}
              <h1
                className={`text-5xl sm:text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary mb-8 font-serif tracking-tight animate-shimmer bg-[length:200%_100%] transition-all duration-500 delay-100 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                {CONTENT.celebration.heading}
              </h1>

              {/* Subtext - staggered */}
              <p
                className={`text-2xl sm:text-3xl text-muted-foreground mb-5 font-light transition-all duration-500 delay-150 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                {CONTENT.celebration.subtext} 💝
              </p>

              <p
                className={`text-xl sm:text-2xl text-foreground/80 font-serif italic transition-all duration-500 delay-200 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                {CONTENT.celebration.promise}
              </p>

              {/* Beating Heart - staggered */}
              <div
                className={`mt-14 relative transition-all duration-500 delay-200 ${showContent ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
              >
                <Heart className="w-40 h-40 text-primary fill-primary animate-heart-beat drop-shadow-[0_0_60px_hsl(var(--primary)/0.8)]" />
                {/* Heart glow layers */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-primary/30 blur-3xl animate-pulse" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-32 h-32 rounded-full bg-accent/40 blur-2xl animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  />
                </div>
              </div>

              {/* Replay button - staggered */}
              <div
                className={`mt-12 transition-all duration-500 delay-300 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                <button
                  onClick={replayAll}
                  className="flex items-center gap-3 px-8 py-5 rounded-2xl font-semibold text-lg border-2 border-primary/30 bg-card/60 text-primary backdrop-blur-sm transition-all duration-300 hover:bg-card/80 hover:border-primary/50 hover:scale-105 hover:-translate-y-1 active:scale-100 active:translate-y-0 group"
                  style={{
                    boxShadow:
                      "0 10px 40px hsl(var(--primary) / 0.3), 0 4px 8px hsl(0 0% 0% / 0.2), inset 0 1px 0 hsl(0 0% 100% / 0.1)",
                  }}
                >
                  <RotateCcw className="w-5 h-5 group-hover:rotate-[-360deg] transition-transform duration-500" />
                  <span>Repetir tudo</span>
                  <Heart className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background px-4 py-12">
      {/* Ambient glow effects */}
      <div className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-primary/15 rounded-full blur-[110px] animate-pulse-glow pointer-events-none" />
      <div
        className="absolute bottom-0 right-1/4 w-[440px] h-[440px] bg-accent/12 rounded-full blur-[110px] animate-pulse-glow pointer-events-none"
        style={{ animationDelay: "2s" }}
      />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Music button - top right */}
      <AudioPlayer />

      {/* Back button - top left (hidden on the first and last screens) */}
      {canGoBack && <BackButton onClick={goBack} />}

      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center w-full">
        {renderStep()}
      </div>

      {/* Say Yes Modal for "Let me think" button */}
      <SayYesModal
        isVisible={showSayYesModal}
        onClose={() => setShowSayYesModal(false)}
        onSayYes={() => {
          setShowSayYesModal(false);
          setStep("carousel");
        }}
      />
    </div>
  );
};

export default Index;
