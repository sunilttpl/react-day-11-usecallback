import { useCallback, useState } from "react";
import TaskList from "./components/TaskList";
import  "./app.css";
function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [count, setCount] = useState(0);

  const addTask = () => {
    if (!task.trim()) {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  };

const deleteTask = useCallback((id) => {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
}, []);

  return (
   <div className="app">
      <h1>Task Manager</h1>
<div className="form">
      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(event) => setTask(event.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <hr />
</div>
<div className="counter">
      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
</div>
<div className="tasks">
      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
      />

      </div>
    </div>
  );
}

export default App;