import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ListTodo } from "lucide-react";

interface ProgressBarProps {
  total: number;
  completed: number;
}

const ProgressBar = ({ total, completed }: ProgressBarProps) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-md animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <ListTodo className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Progress</h3>
            <p className="text-xs text-muted-foreground">
              {completed} of {total} tasks completed
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-success" />
          <span className="text-2xl font-bold text-primary">{percentage}%</span>
        </div>
      </div>
      
      <Progress 
        value={percentage} 
        className="h-3 bg-muted"
      />
      
      {percentage === 100 && total > 0 && (
        <p className="mt-3 text-xs text-success font-medium text-center animate-bounce-subtle">
          🎉 All tasks completed! Great job!
        </p>
      )}
    </div>
  );
};

export default ProgressBar;
