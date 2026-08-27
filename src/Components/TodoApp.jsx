import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

const TodoApp = () => {
  
const initial = ["Cricket", "Football", "Chess", "Hockey"];

const [tasks, setTasks] = useState(initial);

function addTask(newTask) {
    
  if (tasks.includes(newTask)) {
    alert("Task already exists!");
    return;
  }

  setTasks([newTask, ...tasks]);
}


function increaseTask(task) {
  const newTask = [...tasks];
  const indx = newTask.indexOf(task);

  if (indx > 0) {
    const temp = newTask[indx];

    newTask[indx] = newTask[indx - 1];
    newTask[indx - 1] = temp;

    setTasks(newTask);
  }
}

function decreaseTask(task) {
  const newTask = [...tasks];
  const indx = newTask.indexOf(task);

  if (indx < newTask.length - 1) {
    
    const temp = newTask[indx];

    newTask[indx] = newTask[indx + 1];
    newTask[indx + 1] = temp;

    setTasks(newTask);
  }
}

function deleteTask(task) {
  const newTask = tasks.filter((item) => item !== task);

  setTasks(newTask);
}


return (
  
<div>
<TodoInput addTask={addTask} />
<TodoList tasks={tasks} increaseTask={increaseTask} decreaseTask={decreaseTask} deleteTask={deleteTask} />
</div>);

};

export default TodoApp;