import { loveDays, type LoveDay } from "@/data/loveDays";

export function useCurrentDay(): {
  currentDay: LoveDay | null;
  allDays: LoveDay[];
  isLocked: (dayId: number) => boolean;
} {
  const today = new Date().toISOString().split("T")[0];
  
  const currentDay = loveDays.find((day) => day.date === today) || null;
  
  const isLocked = (dayId: number): boolean => {
    const day = loveDays.find((d) => d.id === dayId);
    if (!day) return true;
    
    const dayDate = new Date(day.date);
    const currentDate = new Date(today);
    
    return dayDate > currentDate;
  };

  return {
    currentDay,
    allDays: loveDays,
    isLocked,
  };
}
