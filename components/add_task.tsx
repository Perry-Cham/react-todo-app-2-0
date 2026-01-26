interface Task {
id?: number;
name: string;
description: string | null;
status?: 'completed' | 'in-progress' | `won't do` | 'to-do';
}
interface props{
    sendTask: (task: Task) => void
}
function AddTask({sendTask}: props){
    function handlesubmit(e){   
        e.preventDefault();
        const form = new FormData(e.target);
        const task: Task = {
            name: form.get("taskname") as string,
            description: form.get("taskdesc") as string,
            status: form.get("status") as 'completed' | 'in-progress' | `won't do` | 'to-do'
        }
      
        sendTask(task);
    }
    return(<div>
        <h2>Task Details</h2>
        <form onSubmit={(e) => handlesubmit(e)}>
        <label htmlFor="taskname">Task Name:</label>
        <input type="text" id="taskname" name="taskname" />

        <label htmlFor="taskdesc">Description</label>
        <textarea id="taskdesc" name="taskdesc"></textarea>

        <label>Status</label>
        <input type="radio"  name="status" value="completed" />
        <input type="radio" name="status" value="in-progress" />
        <input type="radio" name="status" value="won't do" />
        <input type="radio" name="status" value="to-do" />
        </form>
       
    </div>)
}

export default AddTask;