import { useState } from "react";
import { Task } from "@/types/task";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Trash2, Calendar, GripVertical, StickyNote, ChevronDown, Repeat } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskCard = ({ task, onToggle, onDelete }: TaskCardProps) => {
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const categoryClass = `category-${task.category}`;
  const priorityClass = `priority-${task.priority}`;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "task-card group animate-scale-in",
        isDragging && "opacity-50 scale-105"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          className="mt-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="w-4 h-4" />
        </button>

        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="mt-1 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />

        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "text-sm font-medium mb-2 transition-all",
              task.completed && "line-through text-muted-foreground opacity-60"
            )}
          >
            {task.text}
          </p>

          <div className="flex flex-wrap gap-2 items-center">
            <Badge
              variant="secondary"
              className={cn("text-xs font-medium px-2 py-0.5", categoryClass)}
            >
              {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
            </Badge>

            <Badge
              variant="secondary"
              className={cn("text-xs font-medium px-2 py-0.5", priorityClass)}
            >
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Badge>

            {task.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(task.dueDate), "MMM dd")}</span>
              </div>
            )}

            {task.recurring !== "none" && (
              <div className="flex items-center gap-1 text-xs text-primary">
                <Repeat className="w-3 h-3" />
                <span className="capitalize">{task.recurring}</span>
              </div>
            )}

            {task.notes && (
              <Collapsible open={isNotesOpen} onOpenChange={setIsNotesOpen}>
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs gap-1 hover:bg-muted"
                  >
                    <StickyNote className="w-3 h-3" />
                    Notes
                    <ChevronDown
                      className={cn(
                        "w-3 h-3 transition-transform",
                        isNotesOpen && "rotate-180"
                      )}
                    />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2">
                  <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-3 border border-border">
                    {task.notes}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            )}
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default TaskCard;
