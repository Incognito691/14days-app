"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ClickTaskProps {
  count: number;
  text: string;
  onComplete: () => void;
  isCompleted: boolean;
}

export function ClickTask({ count, text, onComplete, isCompleted }: ClickTaskProps) {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    if (isCompleted) return;
    
    const newClicks = clicks + 1;
    setClicks(newClicks);
    
    if (newClicks >= count) {
      setTimeout(() => onComplete(), 500);
    }
  };

  const progress = (clicks / count) * 100;

  return (
    <Card className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 border-pink-200 dark:border-pink-800">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">{text}</p>
        
        <div className="flex flex-col items-center gap-4">
          <motion.div
            whileTap={{ scale: isCompleted ? 1 : 0.9 }}
            animate={{ 
              scale: clicks > 0 && !isCompleted ? [1, 1.1, 1] : 1,
              rotate: clicks > 0 && !isCompleted ? [0, 5, -5, 0] : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <Button
              size="lg"
              onClick={handleClick}
              disabled={isCompleted}
              className="text-6xl h-32 w-32 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 hover:from-rose-500 hover:to-pink-700 shadow-lg"
            >
              {isCompleted ? "✓" : "🌹"}
            </Button>
          </motion.div>

          <div className="w-full max-w-xs">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">
                {clicks} / {count} clicks
              </span>
              <span className="text-primary font-medium">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-rose-400 to-pink-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {isCompleted && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-medium text-primary"
            >
              {"Perfect! 💕"}
            </motion.p>
          )}
        </div>
      </div>
    </Card>
  );
}
