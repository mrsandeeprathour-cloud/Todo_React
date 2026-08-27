import TodoItem from "./TodoItem";

const TodoList = ({ tasks, increaseTask, decreaseTask, deleteTask}) => {
  return (
    <div>
      
      {tasks.map((item, index) => (
        <TodoItem key={index} task={item} increaseTask={increaseTask} decreaseTask={decreaseTask} deleteTask={deleteTask}  />
      ))}
    </div>
  );
};

export default TodoList;