import './TodoItem.css'

const TodoItem = ({ task, increaseTask, decreaseTask, deleteTask}) => {

  return (
   
    <div className="todo-item">
      
      <span>{task}</span>
      <button onClick={() => increaseTask(task)}>↑</button>
      <button onClick={() => decreaseTask(task)}>↓</button>
      <button className='dlt' onClick={() => deleteTask(task)}>X</button>
    </div>
  );
};

export default TodoItem;