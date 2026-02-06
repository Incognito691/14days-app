"use client";

import { useState, useEffect } from "react";

export function useProgress(dayId: number) {
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [isRewardUnlocked, setIsRewardUnlocked] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`day-${dayId}-progress`);
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedTasks(data.completedTasks || []);
      setIsRewardUnlocked(data.isRewardUnlocked || false);
    }
  }, [dayId]);

  const markTaskComplete = (taskId: string) => {
    const updated = [...completedTasks, taskId];
    setCompletedTasks(updated);
    
    const data = {
      completedTasks: updated,
      isRewardUnlocked,
    };
    localStorage.setItem(`day-${dayId}-progress`, JSON.stringify(data));
  };

  const unlockReward = () => {
    setIsRewardUnlocked(true);
    
    const data = {
      completedTasks,
      isRewardUnlocked: true,
    };
    localStorage.setItem(`day-${dayId}-progress`, JSON.stringify(data));
  };

  const isTaskComplete = (taskId: string) => completedTasks.includes(taskId);

  return {
    completedTasks,
    isRewardUnlocked,
    markTaskComplete,
    unlockReward,
    isTaskComplete,
  };
}
