"use client";

import { ClickTask } from "./ClickTask";
import { QuizTask } from "./QuizTask";
import { ChoiceTask } from "./ChoiceTask";
import { TextTask } from "./TextTask";
import type { Task } from "@/data/loveDays";

interface TaskRendererProps {
  task: Task;
  onComplete: () => void;
  isCompleted: boolean;
}

export function TaskRenderer({ task, onComplete, isCompleted }: TaskRendererProps) {
  switch (task.type) {
    case "click":
      return (
        <ClickTask
          count={task.count || 1}
          text={task.text || "Click me!"}
          onComplete={onComplete}
          isCompleted={isCompleted}
        />
      );
    
    case "quiz":
      return (
        <QuizTask
          question={task.question || ""}
          options={task.options || []}
          answer={task.answer || 0}
          onComplete={onComplete}
          isCompleted={isCompleted}
        />
      );
    
    case "choice":
      return (
        <ChoiceTask
          question={task.question || ""}
          options={task.options || []}
          answer={task.answer || 0}
          onComplete={onComplete}
          isCompleted={isCompleted}
        />
      );
    
    case "text":
      return (
        <TextTask
          prompt={task.prompt || ""}
          onComplete={onComplete}
          isCompleted={isCompleted}
        />
      );
    
    default:
      return (
        <div className="text-center text-pink-500 p-6">
          <p>{"Oops… this wasn't supposed to happen 😅"}</p>
          <p className="text-sm text-muted-foreground mt-2">
            {"But hey, you're still adorable ❤️"}
          </p>
        </div>
      );
  }
}
