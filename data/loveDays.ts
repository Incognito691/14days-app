export type TaskType = "click" | "quiz" | "choice" | "text";

export interface Task {
  type: TaskType;
  id: string;
  count?: number;
  text?: string;
  question?: string;
  options?: string[];
  answer?: number;
  prompt?: string;
}

export interface Reward {
  type: "rose" | "heart" | "confetti" | "snowfall" | "sparkles" | "fireworks";
  message: string;
}

export interface LoveDay {
  id: number;
  date: string;
  title: string;
  intro: string;
  tasks: Task[];
  reward: Reward;
}

export const loveDays: LoveDay[] = [
  {
    id: 1,
    date: "2026-02-07",
    title: "Rose Day 🌹",
    intro: "Today is Rose Day… so I kept one just for you 😌",
    tasks: [
      {
        type: "click",
        id: "rose-click",
        count: 7,
        text: "Click the rose 7 times to make it bloom 🌹"
      },
      {
        type: "quiz",
        id: "quiz-1",
        question: "Where did we have our first real conversation?",
        options: ["Instagram", "WhatsApp", "Call", "I forgot 😅"],
        answer: 0
      },
      {
        type: "choice",
        id: "choice-1",
        question: "When I'm quiet, it usually means…",
        options: [
          "I'm tired",
          "I'm thinking too much",
          "I want attention but won't ask",
          "All of the above 😌"
        ],
        answer: 3
      },
      {
        type: "text",
        id: "text-1",
        prompt: "Type one thing you like about me 😏"
      }
    ],
    reward: {
      type: "rose",
      message: "This rose is for you 🌹 Not because it's Rose Day… but because you make my days better."
    }
  },
  {
    id: 2,
    date: "2026-02-08",
    title: "Propose Day 💍",
    intro: "I have a question for you…",
    tasks: [
      {
        type: "quiz",
        id: "quiz-2",
        question: "What's my favorite thing about you?",
        options: ["Your smile", "Your laugh", "Everything", "Your weirdness 😂"],
        answer: 2
      },
      {
        type: "choice",
        id: "choice-2",
        question: "If I could do one thing with you right now, I'd…",
        options: [
          "Go on a long drive",
          "Watch the sunset",
          "Just talk for hours",
          "All of the above"
        ],
        answer: 3
      },
      {
        type: "click",
        id: "ring-click",
        count: 10,
        text: "Click the ring 10 times to make it shine ✨"
      },
      {
        type: "text",
        id: "text-2",
        prompt: "What would you say if I proposed? (No pressure 😅)"
      }
    ],
    reward: {
      type: "heart",
      message: "I'm not proposing today… but I'm promising to always make you smile 💍"
    }
  },
  {
    id: 3,
    date: "2026-02-09",
    title: "Chocolate Day 🍫",
    intro: "Something sweet for someone sweet 😋",
    tasks: [
      {
        type: "click",
        id: "chocolate-click",
        count: 5,
        text: "Click the chocolate 5 times to unwrap it 🍫"
      },
      {
        type: "quiz",
        id: "quiz-3",
        question: "What's my go-to comfort food?",
        options: ["Pizza", "Ice cream", "Chocolate", "Whatever you're eating 😏"],
        answer: 3
      },
      {
        type: "choice",
        id: "choice-3",
        question: "Your smile is sweeter than…",
        options: ["Dark chocolate", "Milk chocolate", "White chocolate", "All chocolates combined 🍫"],
        answer: 3
      },
      {
        type: "text",
        id: "text-3",
        prompt: "What's your favorite sweet treat?"
      }
    ],
    reward: {
      type: "confetti",
      message: "Here's your virtual chocolate 🍫 Sweet, just like you!"
    }
  },
  {
    id: 4,
    date: "2026-02-10",
    title: "Teddy Day 🧸",
    intro: "If I could hug you right now… 🤗",
    tasks: [
      {
        type: "click",
        id: "teddy-click",
        count: 8,
        text: "Click the teddy 8 times to give it a hug 🧸"
      },
      {
        type: "quiz",
        id: "quiz-4",
        question: "How many hugs do you need per day?",
        options: ["1-2", "3-5", "10+", "Unlimited 🤗"],
        answer: 3
      },
      {
        type: "choice",
        id: "choice-4",
        question: "Your hugs feel like…",
        options: ["Home", "Warmth", "Safety", "All of the above 💕"],
        answer: 3
      },
      {
        type: "text",
        id: "text-4",
        prompt: "Describe our perfect cuddle session 🧸"
      }
    ],
    reward: {
      type: "snowfall",
      message: "This teddy bear represents all the hugs I owe you 🧸💕"
    }
  },
  {
    id: 5,
    date: "2026-02-11",
    title: "Promise Day 🤝",
    intro: "I promise to always…",
    tasks: [
      {
        type: "quiz",
        id: "quiz-5",
        question: "What do I promise to always do?",
        options: ["Make you laugh", "Be there for you", "Annoy you 😂", "All of the above"],
        answer: 3
      },
      {
        type: "choice",
        id: "choice-5",
        question: "You make me promise to never…",
        options: ["Stop being silly", "Forget important dates", "Stop caring", "Leave you on read 📱"],
        answer: 3
      },
      {
        type: "click",
        id: "promise-click",
        count: 6,
        text: "Click 6 times to seal the promise 🤝"
      },
      {
        type: "text",
        id: "text-5",
        prompt: "What's one promise you want me to keep? 💭"
      }
    ],
    reward: {
      type: "sparkles",
      message: "I promise to always cherish you, today and every day 🤝✨"
    }
  },
  {
    id: 6,
    date: "2026-02-12",
    title: "Hug Day 🤗",
    intro: "Sending you virtual hugs today…",
    tasks: [
      {
        type: "click",
        id: "hug-click",
        count: 12,
        text: "Click 12 times for 12 warm hugs 🤗"
      },
      {
        type: "quiz",
        id: "quiz-6",
        question: "What's the best time for a hug?",
        options: ["Morning", "When you're sad", "Random moments", "Always 🤗"],
        answer: 3
      },
      {
        type: "choice",
        id: "choice-6",
        question: "My favorite type of hug is…",
        options: ["Quick squeeze", "Long and warm", "From behind", "Any hug from you 💕"],
        answer: 3
      },
      {
        type: "text",
        id: "text-6",
        prompt: "When was the last time you really needed a hug?"
      }
    ],
    reward: {
      type: "heart",
      message: "Sending you the warmest virtual hug 🤗 Can't wait for the real one!"
    }
  },
  {
    id: 7,
    date: "2026-02-13",
    title: "Kiss Day 💋",
    intro: "One day before Valentine's… getting closer 😏",
    tasks: [
      {
        type: "click",
        id: "kiss-click",
        count: 13,
        text: "Click 13 times to send virtual kisses 💋"
      },
      {
        type: "quiz",
        id: "quiz-7",
        question: "What's better than a kiss?",
        options: ["Two kisses", "A kiss with a hug", "Nothing", "A kiss from you 💕"],
        answer: 3
      },
      {
        type: "choice",
        id: "choice-7",
        question: "If I could kiss you right now, it would be…",
        options: ["On your forehead", "On your cheek", "On your lips", "Everywhere 😌"],
        answer: 3
      },
      {
        type: "text",
        id: "text-7",
        prompt: "Complete this: 'A kiss from you feels like…' 💭"
      }
    ],
    reward: {
      type: "fireworks",
      message: "💋 Saving the best kiss for tomorrow… Valentine's Day 💕"
    }
  },
  {
    id: 8,
    date: "2026-02-14",
    title: "Valentine's Day 💝",
    intro: "Happy Valentine's Day, my love! 💕",
    tasks: [
      {
        type: "click",
        id: "heart-click",
        count: 14,
        text: "Click 14 times to unlock your Valentine's surprise 💝"
      },
      {
        type: "quiz",
        id: "quiz-8",
        question: "What makes this Valentine's special?",
        options: ["The gifts", "The day", "Us", "You 💕"],
        answer: 2
      },
      {
        type: "choice",
        id: "choice-8",
        question: "What I love most about us is…",
        options: [
          "How we laugh together",
          "How we understand each other",
          "How comfortable we are",
          "Everything about us 💕"
        ],
        answer: 3
      },
      {
        type: "text",
        id: "text-8",
        prompt: "What does Valentine's Day mean to you? 💖"
      }
    ],
    reward: {
      type: "fireworks",
      message: "Happy Valentine's Day! 💝 Thank you for making every day feel special. I love you! 💕"
    }
  }
];
