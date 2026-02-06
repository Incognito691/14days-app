"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { LoveDay } from "@/data/loveDays";

interface DayCardProps {
  day: LoveDay;
  isLocked: boolean;
  isCompleted: boolean;
  index: number;
}

export function DayCard({ day, isLocked, isCompleted, index }: DayCardProps) {
  const date = new Date(day.date);
  const formattedDate = date.toLocaleDateString("en-US", { 
    month: "short", 
    day: "numeric" 
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className={`p-6 transition-all ${
        isLocked 
          ? "opacity-50 bg-gray-50 dark:bg-gray-900"
          : isCompleted
          ? "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-300 dark:border-green-700"
          : "bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 border-pink-300 dark:border-pink-700 hover:shadow-lg"
      }`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{isLocked ? "🔒" : isCompleted ? "✅" : "💝"}</span>
              <h3 className="font-bold text-lg">{day.title}</h3>
            </div>
            
            <p className="text-sm text-muted-foreground">{formattedDate}</p>
            
            {!isLocked && (
              <p className="text-sm line-clamp-2">{day.intro}</p>
            )}
          </div>

          <div>
            {isLocked ? (
              <Button disabled size="sm" variant="outline">
                {"Locked"}
              </Button>
            ) : (
              <Link href={`/day/${day.id}`}>
                <Button 
                  size="sm" 
                  className={isCompleted 
                    ? "bg-green-600 hover:bg-green-700" 
                    : "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                  }
                >
                  {isCompleted ? "Review" : "Start"}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
