import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);

  // Load tasks from LocalStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      const parsed = savedTasks ? JSON.parse(savedTasks) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Save tasks to LocalStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add or Update Task
  const addTask = () => {
    if (task.trim() === "") return;

    if (editId !== null) {
      setTasks((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...item, title: task.trim() }
            : item
        )
      );

      setEditId(null);
    } else {
      const newTask = {
        id: crypto.randomUUID(),
        title: task.trim(),
        completed: false,
      };

      setTasks((prev) => [...prev, newTask]);
    }

    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (editId === id) {
      setEditId(null);
      setTask("");
    }
  };

  // Edit Task
  const editTask = (item) => {
    setTask(item.title);
    setEditId(item.id);
  };

  // Cancel Editing
  const cancelEdit = () => {
    setEditId(null);
    setTask("");
  };

  // Complete Task
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;

    return true;
  });

  // Task Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p>Organize and manage your daily tasks</p>

      {/* Task Statistics */}

      <div className="statistics">
        <div className="stat-card">
          <h2>{totalTasks}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>
      </div>

      {/* Add and Edit Task */}

      <form
        className="task-input"
        onSubmit={(e) => {
          e.preventDefault();
          addTask();
        }}
      >
        <input
          type="text"
          placeholder="Enter a new task"
          aria-label="New task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">
          {editId !== null ? "Update Task" : "Add Task"}
        </button>

        {editId !== null && (
          <button
            type="button"
            className="cancel-btn"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Filter Buttons */}

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* Task List */}

      <div className="task-list">
        {filteredTasks.map((item) => (
          <div className="task" key={item.id}>
            <input
              type="checkbox"
              aria-label={`Complete ${item.title}`}
              checked={item.completed}
              onChange={() => toggleTask(item.id)}
            />

            <span
              className={item.completed ? "completed" : ""}
            >
              {item.title}
            </span>

            <div className="task-actions">
              <button
                className="edit-btn"
                onClick={() => editTask(item)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <p className="empty-message">No tasks available</p>
        )}
      </div>
    </div>
  );
}const test = ;

export default App;