"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface QuizTaskProps {
  question: string;
  options: string[];
  answer: number;
  onComplete: () => void;
  isCompleted: boolean;
}

export function QuizTask({ question, options, answer, onComplete, isCompleted }: QuizTaskProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number) => {
    if (isCompleted) return;
    
    setSelected(index);
    setShowResult(true);
    
    if (index === answer) {
      setTimeout(() => onComplete(), 1000);
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-200 dark:border-purple-800">
      <div className="space-y-4">
        <h3 className="font-medium text-lg">{question}</h3>
        
        <div className="grid gap-3">
          {options.map((option, index) => {
            const isSelected = selected === index;
            const isCorrect = index === answer;
            const showCorrect = showResult && isCorrect;
            const showWrong = showResult && isSelected && !isCorrect;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Button
                  variant={isSelected ? "default" : "outline"}
                  className={`w-full justify-start text-left h-auto py-3 px-4 ${
                    showCorrect
                      ? "bg-green-500 hover:bg-green-600 text-white border-green-600"
                      : showWrong
                      ? "bg-red-500 hover:bg-red-600 text-white border-red-600"
                      : isSelected
                      ? "bg-primary hover:bg-primary/90"
                      : ""
                  }`}
                  onClick={() => handleSelect(index)}
                  disabled={isCompleted || showResult}
                >
                  <span className="flex items-center gap-2">
                    {showCorrect && "✓"}
                    {showWrong && "✗"}
                    {option}
                  </span>
                </Button>
              </motion.div>
            );
          })}
        </div>

        {showResult && selected === answer && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-green-600 dark:text-green-400 text-center"
          >
            {"Correct! You know me so well 💕"}
          </motion.p>
        )}

        {showResult && selected !== answer && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-red-600 dark:text-red-400 text-center"
          >
            {"Not quite, but I still love you 😅"}
          </motion.p>
        )}
      </div>
    </Card>
  );
}
