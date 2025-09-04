import { useState } from "react";
import { TaskItem, Task } from "@/components/TaskItem";
import { AddTaskForm } from "@/components/AddTaskForm";
import { TaskFilter, FilterType } from "@/components/TaskFilter";
import { Button } from "@/components/ui/button";
import { useTasks } from "@/hooks/useTasks";
import { CheckCircle, ListTodo, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { tasks, addTask, updateTask, deleteTask, clearCompleted } = useTasks();
  const [filter, setFilter] = useState<FilterType>('all');
  const { toast } = useToast();

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'active': return !task.completed;
      case 'completed': return task.completed;
      default: return true;
    }
  });

  const counts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    addTask(taskData);
    toast({
      title: "Task added successfully!",
      description: `"${taskData.title}" has been added to your list.`,
    });
  };

  const handleUpdateTask = (id: string, updates: Partial<Task>) => {
    updateTask(id, updates);
    if (updates.completed !== undefined) {
      const task = tasks.find(t => t.id === id);
      if (task) {
        toast({
          title: updates.completed ? "Task completed!" : "Task reopened",
          description: `"${task.title}" ${updates.completed ? 'marked as complete' : 'marked as active'}.`,
        });
      }
    }
  };

  const handleDeleteTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    deleteTask(id);
    if (task) {
      toast({
        title: "Task deleted",
        description: `"${task.title}" has been removed from your list.`,
        variant: "destructive",
      });
    }
  };

  const handleClearCompleted = () => {
    const completedCount = counts.completed;
    clearCompleted();
    if (completedCount > 0) {
      toast({
        title: "Completed tasks cleared",
        description: `${completedCount} completed task${completedCount === 1 ? '' : 's'} removed.`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-lg">
              <ListTodo className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Divine Tasks
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Organize your life, one task at a time
          </p>
        </div>

        {/* Add Task Form */}
        <div className="mb-6 animate-slide-in">
          <AddTaskForm onAddTask={handleAddTask} />
        </div>

        {/* Filter Tabs */}
        {tasks.length > 0 && (
          <div className="mb-6 animate-fade-in">
            <TaskFilter
              currentFilter={filter}
              onFilterChange={setFilter}
              counts={counts}
            />
          </div>
        )}

        {/* Task List */}
        <div className="space-y-3 mb-6">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="p-4 bg-muted/30 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-muted-foreground mb-2">
                {filter === 'completed' ? 'No completed tasks yet' : 
                 filter === 'active' ? 'No active tasks' : 
                 'No tasks yet'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {filter === 'completed' ? 'Complete some tasks to see them here.' : 
                 filter === 'active' ? 'All your tasks are complete!' :
                 'Add your first task to get started.'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <div
                key={task.id}
                style={{ animationDelay: `${index * 50}ms` }}
                className="animate-slide-in"
              >
                <TaskItem
                  task={task}
                  onUpdate={handleUpdateTask}
                  onDelete={handleDeleteTask}
                />
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {counts.completed > 0 && (
          <div className="flex justify-center animate-fade-in">
            <Button
              variant="outline"
              onClick={handleClearCompleted}
              className="border-destructive/20 text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear {counts.completed} completed task{counts.completed === 1 ? '' : 's'}
            </Button>
          </div>
        )}

        {/* Stats */}
        {tasks.length > 0 && (
          <div className="text-center mt-8 p-4 bg-card/30 backdrop-blur-sm rounded-lg border border-border/20 animate-fade-in">
            <p className="text-sm text-muted-foreground">
              {counts.active} of {counts.all} tasks remaining
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
