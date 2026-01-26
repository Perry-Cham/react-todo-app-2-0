import {useState, useEffect} from 'react';
import TaskItem from './task_item';
import AddTask from './add_task';

interface Task {
id?: number;
name: string;
description: string | null;
status?: 'completed' | 'in-progress' | `won't do` | 'to-do';
}

function TaskComponent() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [showAddTask, setShowAddTask] = useState<boolean>(false);
    function sendTask(task: Task){
        const copy = [...tasks];
        copy.push({...task, id: tasks.length + 1});
        setTasks(copy);
        setShowAddTask(false);
    }
    return (
        <div>
            <div>
                <div>
                    <button onClick={() => setShowAddTask(true)}>+</button>
                    <p>Add New Task</p>
                </div>
                {showAddTask && <AddTask sendTask={sendTask} />}
            </div>
            <div>

         {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
         ))}
            </div>
        </div>
    );
}
export default TaskComponent;