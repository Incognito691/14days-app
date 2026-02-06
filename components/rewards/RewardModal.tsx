"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Reward } from "@/data/loveDays";

interface RewardModalProps {
  reward: Reward;
  isOpen: boolean;
  onClose: () => void;
}

export function RewardModal({ reward, isOpen, onClose }: RewardModalProps) {
  const getEmoji = () => {
    switch (reward.type) {
      case "rose":
        return "🌹";
      case "heart":
        return "💝";
      case "confetti":
        return "🎉";
      case "snowfall":
        return "❄️";
      case "sparkles":
        return "✨";
      case "fireworks":
        return "🎆";
      default:
        return "💕";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <Card className="max-w-md w-full p-8 bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 dark:from-pink-950/40 dark:via-rose-950/40 dark:to-red-950/40 border-2 border-pink-300 dark:border-pink-700 shadow-2xl">
                <div className="space-y-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    transition={{ 
                      scale: { type: "spring", delay: 0.2 },
                      rotate: { delay: 0.4, duration: 0.5 }
                    }}
                    className="text-8xl"
                  >
                    {getEmoji()}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-2"
                  >
                    <h2 className="text-2xl font-bold text-foreground">
                      {"You did it! 💕"}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {reward.message}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Button
                      onClick={onClose}
                      size="lg"
                      className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg"
                    >
                      {"Close"}
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
