import { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  variant: "yes" | "no" | "primary";
  onClick: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  style?: CSSProperties;
}

const ActionButton = ({ variant, onClick, children, className, disabled, style }: ActionButtonProps) => {
  const baseClasses = cn(
    "relative inline-flex items-center justify-center",
    "px-10 py-5 min-w-[160px]",
    "rounded-2xl font-bold text-base tracking-wide",
    "transition-all duration-500 ease-out",
    "transform hover:scale-[1.05] hover:-translate-y-1 active:scale-[0.98] active:translate-y-0",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
    "focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "overflow-hidden",
    "border-0"
  );
  
  const variantClasses = {
    yes: cn(
      "bg-gradient-to-br from-[hsl(145,60%,45%)] via-[hsl(155,55%,42%)] to-[hsl(165,50%,38%)]",
      "text-[hsl(145,80%,98%)]",
      "shadow-[0_10px_40px_hsl(150,60%,30%,0.5),0_4px_6px_hsl(0,0%,0%,0.3),inset_0_2px_0_hsl(145,80%,70%,0.4),inset_0_-2px_4px_hsl(150,60%,20%,0.3)]",
      "hover:shadow-[0_20px_60px_hsl(150,60%,30%,0.7),0_8px_15px_hsl(0,0%,0%,0.4),inset_0_2px_0_hsl(145,80%,70%,0.5),inset_0_-2px_4px_hsl(150,60%,20%,0.4)]",
      "focus-visible:ring-[hsl(150,60%,45%)]"
    ),
    no: cn(
      "bg-gradient-to-br from-[hsl(350,65%,50%)] via-[hsl(355,60%,47%)] to-[hsl(0,55%,42%)]",
      "text-[hsl(350,80%,98%)]",
      "shadow-[0_10px_40px_hsl(350,60%,35%,0.5),0_4px_6px_hsl(0,0%,0%,0.3),inset_0_2px_0_hsl(350,80%,70%,0.4),inset_0_-2px_4px_hsl(350,60%,25%,0.3)]",
      "hover:shadow-[0_20px_60px_hsl(350,60%,35%,0.7),0_8px_15px_hsl(0,0%,0%,0.4),inset_0_2px_0_hsl(350,80%,70%,0.5),inset_0_-2px_4px_hsl(350,60%,25%,0.4)]",
      "focus-visible:ring-[hsl(350,60%,50%)]"
    ),
    primary: cn(
      "bg-gradient-to-br from-primary via-[hsl(330,70%,58%)] to-accent",
      "text-primary-foreground",
      "shadow-[0_10px_50px_hsl(var(--primary)/0.6),0_4px_8px_hsl(0,0%,0%,0.3),inset_0_2px_0_hsl(340,80%,80%,0.35),inset_0_-2px_4px_hsl(var(--primary)/0.4)]",
      "hover:shadow-[0_20px_70px_hsl(var(--primary)/0.8),0_8px_20px_hsl(0,0%,0%,0.4),inset_0_2px_0_hsl(340,80%,80%,0.45),inset_0_-2px_4px_hsl(var(--primary)/0.5)]",
      "focus-visible:ring-primary"
    ),
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(baseClasses, variantClasses[variant], className)}
      style={style}
    >
      {/* Shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(0,0%,100%,0.2)] via-transparent to-[hsl(0,0%,0%,0.15)] rounded-2xl pointer-events-none" />
      
      {/* Animated shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(0,0%,100%,0.1)] to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
      
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-3">
        {children}
      </span>
    </button>
  );
};

export default ActionButton;