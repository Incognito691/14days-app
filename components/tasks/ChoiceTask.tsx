"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ChoiceTaskProps {
  question: string;
  options: string[];
  answer: number;
  onComplete: () => void;
  isCompleted: boolean;
}

export function ChoiceTask({ question, options, answer, onComplete, isCompleted }: ChoiceTaskProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    if (isCompleted) return;
    
    setSelected(index);
    setTimeout(() => onComplete(), 500);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200 dark:border-blue-800">
      <div className="space-y-4">
        <h3 className="font-medium text-lg">{question}</h3>
        
        <div className="grid gap-3">
          {options.map((option, index) => {
            const isSelected = selected === index;
            const isAnswer = index === answer;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: isCompleted ? 1 : 1.02 }}
              >
                <Button
                  variant={isSelected ? "default" : "outline"}
                  className={`w-full justify-start text-left h-auto py-3 px-4 ${
                    isSelected && isAnswer
                      ? "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white"
                      : isSelected
                      ? "bg-primary hover:bg-primary/90"
                      : ""
                  }`}
                  onClick={() => handleSelect(index)}
                  disabled={isCompleted}
                >
                  <span className="flex items-center gap-2">
                    {isSelected && "💕"}
                    {option}
                  </span>
                </Button>
              </motion.div>
            );
          })}
        </div>

        {isCompleted && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-primary text-center"
          >
            {selected === answer ? "Perfect choice! 💖" : "I knew you'd pick that 😌"}
          </motion.p>
        )}
      </div>
    </Card>
  );
}
