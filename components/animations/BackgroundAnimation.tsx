"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type AnimationType = "rose" | "heart" | "confetti" | "snowfall" | "sparkles" | "fireworks" | "none";

interface BackgroundAnimationProps {
  type: AnimationType;
}

export function BackgroundAnimation({ type }: BackgroundAnimationProps) {
  const [particles, setParticles] = useState<number[]>([]);

  useEffect(() => {
    if (type === "none") {
      setParticles([]);
      return;
    }
    
    const count = type === "fireworks" ? 30 : type === "confetti" ? 50 : 40;
    setParticles(Array.from({ length: count }, (_, i) => i));
  }, [type]);

  if (type === "none") return null;

  const getParticleComponent = (index: number) => {
    const randomX = Math.random() * 100;
    const randomDelay = Math.random() * 2;
    const randomDuration = 3 + Math.random() * 2;

    switch (type) {
      case "rose":
      case "heart":
        return (
          <motion.div
            key={index}
            className="absolute text-2xl"
            initial={{ y: -20, x: `${randomX}vw`, opacity: 0, rotate: 0 }}
            animate={{
              y: "110vh",
              opacity: [0, 1, 1, 0],
              rotate: 360,
            }}
            transition={{
              duration: randomDuration,
              delay: randomDelay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {type === "rose" ? "🌹" : "❤️"}
          </motion.div>
        );

      case "confetti":
        const colors = ["bg-pink-500", "bg-rose-500", "bg-red-500", "bg-purple-500"];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        return (
          <motion.div
            key={index}
            className={`absolute w-2 h-2 ${randomColor} rounded-sm`}
            initial={{ y: -20, x: `${randomX}vw`, opacity: 1, rotate: 0 }}
            animate={{
              y: "110vh",
              opacity: [1, 0.8, 0],
              rotate: [0, 360, 720],
              x: `${randomX + (Math.random() - 0.5) * 20}vw`,
            }}
            transition={{
              duration: randomDuration,
              delay: randomDelay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeIn",
            }}
          />
        );

      case "snowfall":
        return (
          <motion.div
            key={index}
            className="absolute text-xl"
            initial={{ y: -20, x: `${randomX}vw`, opacity: 0.8 }}
            animate={{
              y: "110vh",
              x: [`${randomX}vw`, `${randomX + 5}vw`, `${randomX}vw`],
              opacity: [0.8, 0.6, 0],
            }}
            transition={{
              duration: randomDuration,
              delay: randomDelay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            ❄️
          </motion.div>
        );

      case "sparkles":
        return (
          <motion.div
            key={index}
            className="absolute text-lg"
            initial={{ 
              y: `${Math.random() * 100}vh`, 
              x: `${randomX}vw`, 
              opacity: 0,
              scale: 0 
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 1.5,
              delay: randomDelay,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: Math.random() * 2,
              ease: "easeInOut",
            }}
          >
            ✨
          </motion.div>
        );

      case "fireworks":
        return (
          <motion.div
            key={index}
            className="absolute"
            initial={{ 
              y: `${50 + Math.random() * 30}vh`, 
              x: `${randomX}vw`, 
              opacity: 0,
              scale: 0 
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 2, 3],
            }}
            transition={{
              duration: 1,
              delay: randomDelay,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 2,
              ease: "easeOut",
            }}
          >
            <div className="relative">
              <span className="absolute text-2xl">🎆</span>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((index) => getParticleComponent(index))}
    </div>
  );
}
