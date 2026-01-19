export type Priority = "low" | "medium" | "high";
export type Category = "work" | "study" | "personal" | "custom";
export type RecurringType = "none" | "daily" | "weekly" | "monthly";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  category: Category;
  priority: Priority;
  dueDate: string;
  createdAt: string;
  notes?: string;
  recurring: RecurringType;
}
