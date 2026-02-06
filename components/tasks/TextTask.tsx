"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface TextTaskProps {
  prompt: string;
  onComplete: () => void;
  isCompleted: boolean;
}

export function TextTask({ prompt, onComplete, isCompleted }: TextTaskProps) {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (text.trim().length < 3 || isCompleted) return;
    
    setSubmitted(true);
    
    // Save the response
    const responses = JSON.parse(localStorage.getItem("love-responses") || "{}");
    responses[prompt] = text;
    localStorage.setItem("love-responses", JSON.stringify(responses));
    
    setTimeout(() => onComplete(), 1000);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-950/20 dark:to-orange-950/20 border-rose-200 dark:border-rose-800">
      <div className="space-y-4">
        <h3 className="font-medium text-lg">{prompt}</h3>
        
        <Textarea
          placeholder="Type your answer here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isCompleted}
          className="min-h-[100px] resize-none"
        />

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {text.length} characters
          </span>
          
          <Button
            onClick={handleSubmit}
            disabled={text.trim().length < 3 || isCompleted}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
          >
            {isCompleted ? "Submitted ✓" : "Submit"}
          </Button>
        </div>

        {submitted && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-primary text-center"
          >
            {"Thank you for sharing 💕"}
          </motion.p>
        )}
      </div>
    </Card>
  );
}
