// ============================================
// PROPOSAL WEBSITE CONFIGURATION
// Edit this file to customise your proposal!
// Everything you normally need to change lives here.
// ============================================

// ---- Mascot / character images -------------
// To use your own picture: drop the file into "src/assets"
// and change the file name in the import line below.
import catCute from "@/assets/granola-cute.png";
import catSad from "@/assets/granola-sad.png";
import catFlowers from "@/assets/granola-flowers.png";
import doodleLove from "@/assets/doodle-love.webp";
import catHearts from "@/assets/granola-hearts.png";
import catAiming from "@/assets/granola-aiming.png";

// ---- Couple photos -------------------------
import coupleMeadow from "@/assets/couple-meadow.jpg";
import coupleBeach from "@/assets/couple-beach.jpg";
import coupleStars from "@/assets/couple-stars.jpg";

// ============================================
// MASCOT IMAGES
// Which image shows up on which screen.
// ============================================
export const MASCOTS = {
  intro: catCute, // Screen 1 - Intro
  honest: catSad, // Screen 2 - Be honest
  love: catFlowers, // Screen 3 - Do you love me
  final: doodleLove, // Screen 4 - Final confirm
  letter: catHearts, // Love letter screen
  letterReveal: catAiming, // "Just for you" reveal screen
};

// ============================================
// PHOTO CAROUSEL IMAGES
// Add, remove or reorder your own photos here.
// ============================================
export const CAROUSEL_PHOTOS = [
  { src: coupleMeadow },
  { src: coupleBeach },
  { src: coupleStars },
];

// ============================================
// BACKGROUND MUSIC
// The song file lives in: public/music/
// To use another song, put your MP3 in that folder
// and update the file name below.
// Set "src" to null to turn music off completely.
// ============================================
export const BACKGROUND_MUSIC: {
  src: string | null;
  loop: boolean;
  volume: number;
} = {
  src: "/music/background-music.mp3",
  loop: true,
  volume: 0.5, // 0 = silent, 1 = full volume
};

// ============================================
// PAGE CONTENT 
// ============================================


export const CONTENT = {
  // Screen 1: Intro
  intro: {
    heading: "Tenho algo muito especial\npara te dizer...",
    subtext: "Algo que vem do fundo do meu coração ❤️",
    buttonText: "Toque para começar",
  },

  // Screen 2: First honest question
  honestQuestion: {
    heading: "Seja sincera comigo...",
    subtext: "Isso é muito importante para mim 💕",
    question: "Você confia em mim?",
    yesButton: "Sim, confio 💕",
    noButton: "Não 😔",
    noClickMessage: "Ahh, me dá uma chance! Tenho certeza de que você vai dizer sim 🥺💕",
  },

  // Screen 3: Love question
  loveQuestion: {
    heading: "Só mais uma coisinha...",
    subtext: "Preciso saber disso 💖",
    question: "Você também gosta de mim?",
    yesButton: "Sim, gosto muito de você! 💖",
    noButton: "Não 😢",
    noClickMessage: "Vai... eu acho que no fundo você gosta sim! 🥰💕",
  },

  // Screen 4: Final confirmation
  finalConfirm: {
    heading: "Última pergunta, prometo!",
    subtext: "Essa é a mais importante de todas... ❤️",
    question: "Você aceita ser minha namorada?",
    yesButton: "Sim! ❤️💍",
    noButton: "Deixa eu pensar... 🤔",
    noClickMessage: "Não demora muito! Meu coração já escolheu você 💕",
  },

  // Screen 5: Photo carousel
 carousel: {
  heading: "Desde que você entrou na minha vida,\nmeus dias nunca mais foram os mesmos...",
  subtext: "Cada sorriso seu virou uma das minhas lembranças favoritas.",
  footerText: "Tem uma coisa que eu preciso te dizer...",
  buttonText: "Abrir meu coração ❤️",
},

  // Screen 6: Letter reveal
  letterReveal: {
    heading: "Esta carta é só para você... ❤️",
    tapText: "Toque para abrir",
  },

  // Screen 7: The love letter
  loveLetter: {
    salutation: "Meu amor,",
    paragraphs: [
       "Às vezes eu fico pensando em como a vida consegue surpreender a gente. Entre tantas pessoas no mundo, ela me fez encontrar você. E, desde aquele momento, alguma coisa mudou em mim.",

    "Eu me apaixonei pelo seu sorriso, pelos seus olhos, pelo jeito que você ri das minhas piadas e faz qualquer momento simples se tornar especial. Com você eu me sinto leve, em paz e exatamente onde eu gostaria de estar.",

    "Mesmo com a distância entre Barcelona e Salvador, nunca senti você tão perto. Cada conversa, cada ligação e cada momento que passamos juntos só me fazem ter mais certeza do que eu sinto. Esperar deixou de ser um problema, porque quando a gente sabe para onde está indo, a distância vira apenas um detalhe.",

    "Eu não sei exatamente como será o nosso caminho. Talvez demore um pouco, talvez apareçam desafios. Mas existe uma coisa da qual eu tenho certeza: eu quero viver esse caminho ao seu lado. Quero estar presente nas suas conquistas, te abraçar nos dias difíceis, rir das nossas bobagens e construir uma vida cheia de memórias com você.",

    "Você se tornou uma das pessoas mais importantes da minha vida. E hoje eu quero transformar esse sentimento em algo ainda mais bonito..."
  ],

  closing: "Você aceita ser minha namorada? ❤️",

  signature: "Com todo o meu amor,\nMatheus 💕"
  },

  



  // Screen 8: Celebration
  celebration: {
    heading: "Você me fez a pessoa mais feliz do mundo! ❤️",
    subtext: "Obrigado por dizer sim!",
    promise: "Prometo cuidar de você, te respeitar, te apoiar e fazer o possível para te ver sorrindo todos os dias. 💖",
  },
};

// ============================================
// ANIMATION SETTINGS
// Turn effects on or off.
// ============================================
export const ANIMATIONS = {
  particleCount: 25, // Floating hearts / sparkles in the background
  enableConfetti: true, // Confetti on the final celebration screen
};
