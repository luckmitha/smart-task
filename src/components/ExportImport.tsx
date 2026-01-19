import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Download, Upload, FileJson, FileSpreadsheet } from "lucide-react";
import { Task } from "@/types/task";
import { toast } from "sonner";

interface ExportImportProps {
  tasks: Task[];
  onImport: (tasks: Task[]) => void;
}

const ExportImport = ({ tasks, onImport }: ExportImportProps) => {
  const [open, setOpen] = useState(false);

  const exportToJSON = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `taskflow-backup-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Tasks exported as JSON!");
  };

  const exportToCSV = () => {
    const headers = ["ID", "Text", "Completed", "Category", "Priority", "Due Date", "Created At", "Notes", "Recurring"];
    const rows = tasks.map((task) => [
      task.id,
      `"${task.text.replace(/"/g, '""')}"`,
      task.completed,
      task.category,
      task.priority,
      task.dueDate,
      task.createdAt,
      `"${(task.notes || "").replace(/"/g, '""')}"`,
      task.recurring,
    ]);
    
    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const dataBlob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `taskflow-backup-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Tasks exported as CSV!");
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedTasks = JSON.parse(content) as Task[];
        
        // Validate imported data
        if (!Array.isArray(importedTasks)) {
          throw new Error("Invalid file format");
        }
        
        onImport(importedTasks);
        toast.success(`Successfully imported ${importedTasks.length} tasks!`);
        setOpen(false);
      } catch (error) {
        toast.error("Failed to import tasks. Please check the file format.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export/Import</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export/Import Tasks</DialogTitle>
          <DialogDescription>
            Backup your tasks or import from a previous backup
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium mb-3">Export Tasks</h4>
            <div className="grid grid-cols-2 gap-2">
              <Button onClick={exportToJSON} variant="outline" className="gap-2">
                <FileJson className="w-4 h-4" />
                JSON
              </Button>
              <Button onClick={exportToCSV} variant="outline" className="gap-2">
                <FileSpreadsheet className="w-4 h-4" />
                CSV
              </Button>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-3">Import Tasks</h4>
            <label htmlFor="import-file">
              <Button variant="outline" className="w-full gap-2" asChild>
                <span>
                  <Upload className="w-4 h-4" />
                  Choose JSON File
                </span>
              </Button>
            </label>
            <input
              id="import-file"
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Import will merge with existing tasks
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExportImport;
