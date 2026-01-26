interface Task {
id?: number;
name: string;
description: string | null;
status?: 'completed' | 'in-progress' | `won't do` | 'to-do';
}
interface TaskItemProps {
    task: Task;
}
function TaskItem({ task }: TaskItemProps) {
    return (
        <div>
            <p>{task.name}</p>
         <p>{task.description}</p>
        </div>
    );
}

export default TaskItem;