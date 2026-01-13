import { useTasks } from "@/hooks/use-tasks";
import { CreateTaskDialog } from "@/components/create-task-dialog";
import { TaskCard } from "@/components/task-card";
import { Layout } from "@/components/layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ListTodo, Inbox } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function Dashboard() {
  const { data: tasks, isLoading, error } = useTasks();

  const { pending, completed } = useMemo(() => {
    if (!tasks) return { pending: [], completed: [] };
    return {
      pending: tasks.filter(t => !t.completed),
      completed: tasks.filter(t => t.completed),
    };
  }, [tasks]);

  if (error) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
          <div className="bg-destructive/10 p-4 rounded-full text-destructive">
            <Inbox className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold">Failed to load tasks</h2>
          <p className="text-muted-foreground">Please check your connection and try again.</p>
        </div>
      </Layout>
    );
  }

  const TaskList = ({ items, emptyMessage }: { items: typeof pending, emptyMessage: string }) => {
    if (items.length === 0) {
      return (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-border/50 rounded-2xl bg-secondary/10"
        >
          <div className="bg-secondary p-4 rounded-full mb-4">
            <Inbox className="w-8 h-8 text-muted-foreground/50" />
          </div>
          <p className="text-muted-foreground font-medium">{emptyMessage}</p>
        </motion.div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {items.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-display font-bold text-foreground">My Tasks</h2>
            <p className="text-muted-foreground text-lg">
              Manage your daily goals and track progress.
            </p>
          </div>
          <CreateTaskDialog />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-40 rounded-2xl w-full" />
            ))}
          </div>
        ) : (
          <Tabs defaultValue="pending" className="w-full">
            <div className="flex items-center justify-between mb-6">
              <TabsList className="bg-secondary/50 p-1 rounded-xl">
                <TabsTrigger value="pending" className="rounded-lg px-4 gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <ListTodo className="w-4 h-4" />
                  Pending
                  <span className="ml-1.5 bg-primary/10 text-primary px-1.5 py-0.5 rounded-md text-xs font-medium">
                    {pending.length}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="completed" className="rounded-lg px-4 gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                  <span className="ml-1.5 bg-green-500/10 text-green-600 px-1.5 py-0.5 rounded-md text-xs font-medium">
                    {completed.length}
                  </span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="pending" className="mt-0 focus-visible:outline-none">
              <TaskList items={pending} emptyMessage="No pending tasks. You're all caught up!" />
            </TabsContent>
            
            <TabsContent value="completed" className="mt-0 focus-visible:outline-none">
              <TaskList items={completed} emptyMessage="No completed tasks yet. Get to work!" />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </Layout>
  );
}
