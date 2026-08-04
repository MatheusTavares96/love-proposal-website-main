import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  onClick: () => void;
}

/** Fixed "go to the previous screen" button, shown in the top-left corner. */
const BackButton = ({ onClick }: BackButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed top-4 left-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-card/80 backdrop-blur-xl border border-primary/20 text-foreground transition-all duration-300 hover:bg-card hover:border-primary/40 hover:scale-105 group"
      style={{
        boxShadow:
          "0 4px 24px hsl(var(--primary) / 0.2), 0 0 40px hsl(var(--primary) / 0.1)",
      }}
      aria-label="Go back"
    >
      <ArrowLeft className="w-4 h-4 text-primary group-hover:-translate-x-0.5 transition-transform" />
      <span className="text-sm font-medium text-foreground/80">Voltar</span>
    </button>
  );
};

export default BackButton;
