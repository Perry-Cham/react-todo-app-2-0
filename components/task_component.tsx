import {useState, useEffect} from 'react';
import TaskItem from './task_item';

interface Task {
id: number;
name: string;
description: string | null;
status?: 'completed' | 'in-progress' | `won't do`;
}

function TaskComponent() {
    const [tasks, setTasks] = useState<Task[]>([]);
    return (
        <div>
         {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
         ))}
        </div>
    );
}
export default TaskComponent;