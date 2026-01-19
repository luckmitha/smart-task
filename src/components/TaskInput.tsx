import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Plus, Calendar as CalendarIcon, StickyNote, Repeat } from "lucide-react";
import { format } from "date-fns";
import { Category, Priority, Task, RecurringType } from "@/types/task";
import { cn } from "@/lib/utils";

interface TaskInputProps {
  onAddTask: (task: Omit<Task, "id" | "createdAt">) => void;
}

const TaskInput = ({ onAddTask }: TaskInputProps) => {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState<Category>("work");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState<Date>();
  const [recurring, setRecurring] = useState<RecurringType>("none");
  const [showNotes, setShowNotes] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAddTask({
      text: text.trim(),
      notes: notes.trim() || undefined,
      category,
      priority,
      dueDate: dueDate ? format(dueDate, "yyyy-MM-dd") : "",
      completed: false,
      recurring,
    });

    setText("");
    setNotes("");
    setDueDate(undefined);
    setRecurring("none");
    setShowNotes(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-card border border-border rounded-2xl p-4 shadow-lg animate-fade-in">
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 bg-background border-muted focus:border-primary transition-colors"
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setShowNotes(!showNotes)}
              className={cn(
                "transition-colors",
                showNotes && "bg-primary/10 text-primary"
              )}
              title="Add notes"
            >
              <StickyNote className="w-4 h-4" />
            </Button>
            <Button 
              type="submit" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all px-6"
            >
              <Plus className="w-5 h-5 mr-2" />
              Save
            </Button>
          </div>

          {showNotes && (
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes or description..."
              className="bg-background border-muted min-h-[80px] animate-fade-in"
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
              <SelectTrigger className="bg-background border-muted">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="work">Work</SelectItem>
                <SelectItem value="study">Study</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priority} onValueChange={(value) => setPriority(value as Priority)}>
              <SelectTrigger className="bg-background border-muted">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal bg-background border-muted",
                    !dueDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dueDate ? format(dueDate, "PPP") : "Due date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Select value={recurring} onValueChange={(value) => setRecurring(value as RecurringType)}>
              <SelectTrigger className={cn(
                "bg-background border-muted",
                recurring !== "none" && "text-primary border-primary"
              )}>
                <Repeat className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Recurring" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Repeat</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </form>
  );
};

export default TaskInput;
