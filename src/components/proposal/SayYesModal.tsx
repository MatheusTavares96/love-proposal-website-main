import { Heart, Sparkles, X } from "lucide-react";
import catAngry from "@/assets/granola-angry.png";

interface SayYesModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSayYes: () => void;
}

const SayYesModal = ({ isVisible, onClose, onSayYes }: SayYesModalProps) => {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md transition-all duration-500"
      onClick={onClose}
    >
      <div
        className="relative bg-gradient-to-br from-card via-card to-secondary/30 border border-primary/30 rounded-3xl p-8 sm:p-12 max-w-lg w-[90%] text-center animate-scale-in"
        style={{
          boxShadow: `
            0 0 100px hsl(var(--primary) / 0.3),
            0 0 60px hsl(var(--accent) / 0.2),
            0 30px 60px hsl(0 0% 0% / 0.5)
          `,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-muted/20 text-muted-foreground hover:bg-muted/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Angry cat image */}
        <div className="mb-6 animate-wiggle">
          <img
            src={catAngry}
            alt="Say yes!"
            className="w-64 h-64 mx-auto object-contain drop-shadow-[0_0_30px_hsl(var(--primary)/0.4)]"
          />
        </div>

        {/* Message */}
        {/**  <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4 font-serif drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
          Just Say YES! 💕
        </h2>

        <p className="text-muted-foreground text-lg sm:text-xl mb-8 leading-relaxed">
          Come on, don't make me wait! You know deep down in your heart that you want to say yes. 
          Let's make this moment magical together! 🌟
        </p>   */}

        <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4 font-serif drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
          Diz que sim!!!! ❤️
        </h2>

        {/**  <p className="text-muted-foreground text-lg sm:text-xl mb-8 leading-relaxed">
          Não me faça esperar mais... Meu coração já escolheu você. Agora só
          falta ouvir o seu "sim" para tornar este momento ainda mais especial.
          💖✨
        </p>
*/}
        <p className="text-muted-foreground text-lg sm:text-xl mb-8 leading-relaxed">
          Eu não sei exatamente como será o nosso caminho, mas tenho certeza de
          uma coisa: quero caminhar por ele ao seu lado. ❤️
        </p>

        {/* Floating hearts decoration */}
        <div className="flex justify-center gap-2 mb-6">
          {["💕", "✨", "💖", "✨", "💕"].map((emoji, i) => (
            <span
              key={i}
              className="text-2xl animate-gentle-bob"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* Yes button */}
        <button
          onClick={onSayYes}
          className="relative px-10 py-4 rounded-2xl font-bold text-lg text-primary-foreground overflow-hidden group"
          style={{
            background:
              "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)",
            boxShadow: `
              0 0 30px hsl(var(--primary) / 0.4),
              0 10px 30px hsl(var(--primary) / 0.3)
            `,
          }}
        >
          <span className="relative z-10 flex items-center gap-3">
            <Heart className="w-5 h-5 fill-current animate-heart-beat" />

            {/*<span>Yes, I'll Say YES! 💝</span>*/}
            <span>Sim, eu aceito ser sua namorada! 💝</span>
            <Sparkles className="w-5 h-5" />
          </span>

          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        </button>
      </div>
    </div>
  );
};

export default SayYesModal;
