"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useCurrentDay } from "@/hooks/use-current-day";
import { DayCard } from "@/components/dashboard/DayCard";
import { BackgroundAnimation } from "@/components/animations/BackgroundAnimation";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [userName, setUserName] = useState("");
  const router = useRouter();
  const { currentDay, allDays, isLocked } = useCurrentDay();

  useEffect(() => {
    const name = localStorage.getItem("userName");
    if (!name) {
      router.push("/");
    } else {
      setUserName(name);
    }
  }, [router]);

  const getCompletionStatus = (dayId: number) => {
    const progress = localStorage.getItem(`day-${dayId}-progress`);
    if (!progress) return false;
    const data = JSON.parse(progress);
    return data.isRewardUnlocked || false;
  };

  if (!userName) return null;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 dark:from-pink-950 dark:via-rose-950 dark:to-red-950">
      <BackgroundAnimation type={currentDay ? "sparkles" : "heart"} />
      
      <div className="relative z-10 container max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              repeat: Number.POSITIVE_INFINITY,
              duration: 2,
              ease: "easeInOut"
            }}
            className="text-6xl mb-4"
          >
            💝
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
            {`Hello, ${userName}! 💕`}
          </h1>
          
          {currentDay ? (
            <p className="text-lg text-muted-foreground">
              {`Today is ${currentDay.title}! Ready to spread some love?`}
            </p>
          ) : (
            <p className="text-lg text-muted-foreground">
              {"Check back each day for a new surprise! 🌹"}
            </p>
          )}
        </motion.div>

        <div className="space-y-4">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold mb-6"
          >
            {"Your Love Journey"}
          </motion.h2>

          {allDays.map((day, index) => (
            <DayCard
              key={day.id}
              day={day}
              isLocked={isLocked(day.id)}
              isCompleted={getCompletionStatus(day.id)}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Button
            variant="outline"
            onClick={() => {
              localStorage.removeItem("userName");
              router.push("/");
            }}
            className="bg-white/50 dark:bg-gray-950/50 backdrop-blur-sm"
          >
            {"Logout"}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
