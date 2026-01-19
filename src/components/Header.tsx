import { CheckCircle2 } from "lucide-react";
import taskflowLogo from "@/assets/taskflow-logo.png";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 p-1.5 ring-2 ring-primary/20 animate-glow">
              <img 
                src={taskflowLogo} 
                alt="TaskFlow" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                TaskFlow
              </h1>
              <p className="text-xs text-muted-foreground">Smart To-Do Manager</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary animate-bounce-subtle hidden sm:block" />
            <span className="text-sm text-muted-foreground hidden md:inline">
              Organize. Prioritize. Achieve.
            </span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
