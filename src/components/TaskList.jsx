import { memo } from "react";

function TaskList({ tasks, onDelete }) {
  console.log("TaskList rendered");

  return (
    <div>
      <h2>Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id}>
            <span>{task.title}</span>

            <button onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default memo(TaskList);