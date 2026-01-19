import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { Category, Priority } from "@/types/task";

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryFilter: Category | "all";
  onCategoryChange: (category: Category | "all") => void;
  priorityFilter: Priority | "all";
  onPriorityChange: (priority: Priority | "all") => void;
  statusFilter: "all" | "active" | "completed";
  onStatusChange: (status: "all" | "active" | "completed") => void;
}

const TaskFilters = ({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  priorityFilter,
  onPriorityChange,
  statusFilter,
  onStatusChange,
}: TaskFiltersProps) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-4 shadow-md animate-fade-in">
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            className="pl-10 bg-background border-muted"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Select value={categoryFilter} onValueChange={(value) => onCategoryChange(value as Category | "all")}>
            <SelectTrigger className="bg-background border-muted">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="work">Work</SelectItem>
              <SelectItem value="study">Study</SelectItem>
              <SelectItem value="personal">Personal</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={(value) => onPriorityChange(value as Priority | "all")}>
            <SelectTrigger className="bg-background border-muted">
              <SelectValue placeholder="All Priorities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={(value) => onStatusChange(value as "all" | "active" | "completed")}>
            <SelectTrigger className="bg-background border-muted">
              <SelectValue placeholder="All Tasks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tasks</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default TaskFilters;
