type Task = {
  id: number;
  text: string;
  completed: boolean;
};

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

const TaskItem = (_props: TaskItemProps) => {
  return null;
};

export default TaskItem;
