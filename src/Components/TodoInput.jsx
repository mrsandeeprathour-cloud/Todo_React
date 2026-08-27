import './TodoInput.css'
import { useRef } from "react";

const TodoInput = ({ addTask }) => {
    const taskname = useRef();

    function handleAdd() {
        const newTask = taskname.current.value;

        addTask(newTask);
        taskname.current.value = "";

    }


    return (

        <div className='todo-input'>

            <input ref={taskname} type="text" placeholder="Enter Task..." />

            <button onClick={handleAdd}>Add Task</button>
        </div>

    );
};

export default TodoInput