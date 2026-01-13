import { Task } from "@shared/schema";
import { useUpdateTask, useDeleteTask } from "@/hooks/use-tasks";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { mutate: updateTask } = useUpdateTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const handleToggle = (checked: boolean) => {
    updateTask({ id: task.id, completed: checked });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={`
        group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300
        ${task.completed 
          ? "bg-secondary/20 border-border/40" 
          : "bg-card border-border shadow-sm hover:shadow-md hover:border-primary/20"
        }
      `}
    >
      {/* Decorative gradient blob for active tasks */}
      {!task.completed && (
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/10" />
      )}

      <div className="flex items-start gap-4 relative z-10">
        <Checkbox
          checked={task.completed}
          onCheckedChange={handleToggle}
          className={`
            mt-1 h-6 w-6 rounded-lg border-2 transition-all
            data-[state=checked]:bg-primary data-[state=checked]:border-primary
            ${!task.completed ? 'border-muted-foreground/30 hover:border-primary' : ''}
          `}
        />
        
        <div className="flex-1 min-w-0">
          <h3 className={`
            font-display font-semibold text-lg leading-tight mb-1 transition-colors
            ${task.completed ? "text-muted-foreground line-through decoration-border" : "text-foreground"}
          `}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className={`
              text-sm leading-relaxed mb-3
              ${task.completed ? "text-muted-foreground/60" : "text-muted-foreground"}
            `}>
              {task.description}
            </p>
          )}

          <div className="flex items-center text-xs text-muted-foreground/60 gap-2 mt-2">
            <CalendarDays className="w-3 h-3" />
            <span>
              {task.createdAt 
                ? format(new Date(task.createdAt), "MMM d, yyyy") 
                : "No date"}
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          disabled={isDeleting}
          onClick={() => deleteTask(task.id)}
          className="
            opacity-0 group-hover:opacity-100 transition-opacity -mr-2 -mt-2
            text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl
          "
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
