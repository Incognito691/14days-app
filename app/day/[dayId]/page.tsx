"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { loveDays } from "@/data/loveDays";
import { useCurrentDay } from "@/hooks/use-current-day";
import { useProgress } from "@/hooks/use-progress";
import { TaskRenderer } from "@/components/tasks/TaskRenderer";
import { RewardModal } from "@/components/rewards/RewardModal";
import { LockedState } from "@/components/shared/LockedState";
import { BackgroundAnimation } from "@/components/animations/BackgroundAnimation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export default function DayPage() {
  const params = useParams();
  const router = useRouter();
  const dayId = Number(params.dayId);
  const day = loveDays.find((d) => d.id === dayId);
  const { isLocked } = useCurrentDay();
  const [userName, setUserName] = useState("");
  const [showReward, setShowReward] = useState(false);

  const {
    completedTasks,
    isRewardUnlocked,
    markTaskComplete,
    unlockReward,
    isTaskComplete,
  } = useProgress(dayId);

  useEffect(() => {
    const name = localStorage.getItem("userName");
    if (!name) {
      router.push("/");
    } else {
      setUserName(name);
    }
  }, [router]);

  useEffect(() => {
    if (day && completedTasks.length === day.tasks.length && !isRewardUnlocked) {
      unlockReward();
      setShowReward(true);
    }
  }, [completedTasks, day, isRewardUnlocked, unlockReward]);

  if (!userName) return null;
  if (!day) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <p className="text-lg">{"Day not found 😅"}</p>
          <Link href="/dashboard">
            <Button className="mt-4">{"Back to Dashboard"}</Button>
          </Link>
        </Card>
      </div>
    );
  }

  if (isLocked(dayId)) {
    return <LockedState />;
  }

  const progress = (completedTasks.length / day.tasks.length) * 100;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 dark:from-pink-950 dark:via-rose-950 dark:to-red-950">
      <BackgroundAnimation type={isRewardUnlocked ? day.reward.type : "none"} />
      
      <div className="relative z-10 container max-w-3xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/dashboard">
            <Button variant="outline" className="mb-4 bg-white/50 dark:bg-gray-950/50 backdrop-blur-sm">
              {"← Back to Timeline"}
            </Button>
          </Link>

          <Card className="p-6 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">{day.title}</h1>
                <span className="text-4xl">{isRewardUnlocked ? "✅" : "💝"}</span>
              </div>
              
              <p className="text-lg text-muted-foreground">{day.intro}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">
                    {completedTasks.length} / {day.tasks.length} tasks
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="space-y-6">
          {day.tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Task {index + 1}
                </span>
                {isTaskComplete(task.id) && (
                  <span className="text-green-600 dark:text-green-400">✓</span>
                )}
              </div>
              
              <TaskRenderer
                task={task}
                onComplete={() => markTaskComplete(task.id)}
                isCompleted={isTaskComplete(task.id)}
              />
            </motion.div>
          ))}
        </div>

        {isRewardUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-300 dark:border-green-700 text-center">
              <p className="text-lg font-medium mb-4">
                {"🎉 You've completed all tasks!"}
              </p>
              <Button
                onClick={() => setShowReward(true)}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
              >
                {"View Your Reward 💝"}
              </Button>
            </Card>
          </motion.div>
        )}
      </div>

      <RewardModal
        reward={day.reward}
        isOpen={showReward}
        onClose={() => setShowReward(false)}
      />
    </div>
  );
}
