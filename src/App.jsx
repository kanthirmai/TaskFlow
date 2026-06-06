import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { FaEdit, FaTrash, FaCheck } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Personal");
  const [dueDate, setDueDate] = useState("");

  const [editingIndex, setEditingIndex] = useState(null);
  const [editedText, setEditedText] = useState("");

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      text: task,
      completed: false,
      priority,
      category,
      dueDate,
    };

    setTasks([...tasks, newTask]);

    toast.success("Task Added");

    setTask("");
    setDueDate("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
    toast.error("Task Deleted");
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const startEditing = (index, text) => {
    setEditingIndex(index);
    setEditedText(text);
  };

  const saveEdit = (index) => {
    const updated = [...tasks];
    updated[index].text = editedText;

    setTasks(updated);
    setEditingIndex(null);

    toast.success("Task Updated");
  };

  const filteredTasks = tasks.filter((item) => {
    const matchesSearch = item.text
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
          ? item.completed
          : !item.completed;

    return matchesSearch && matchesFilter;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  const progress =
    tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <h1> TaskFlow</h1>

      <div className="main-layout">
        <div className="left-panel">
          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          <div className="input-section">
            <input
              type="text"
              placeholder="Enter Task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />

            <input
              type="text"
              placeholder="Search Tasks"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Work</option>
              <option>Study</option>
              <option>Personal</option>
              <option>Health</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <button onClick={addTask}>Add Task</button>
          </div>

          <div className="dashboard">
            <div className="card">
              <h2>{tasks.length}</h2>
              <p>Total Tasks</p>
            </div>

            <div className="card">
              <h2>{completedCount}</h2>
              <p>Completed</p>
            </div>

            <div className="card">
              <h2>{tasks.length - completedCount}</h2>
              <p>Pending</p>
            </div>
          </div>

          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="right-panel">
          <h2 className="task-heading">My Tasks</h2>
          <div className="filters">
            <button onClick={() => setFilter("all")}>All</button>

            <button onClick={() => setFilter("completed")}>Completed</button>

            <button onClick={() => setFilter("pending")}>Pending</button>
          </div>

          {filteredTasks.length === 0 ? (
            <p className="empty-state">No tasks found </p>
          ) : (
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Category</th>
                  <th>Due Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTasks.map((item, index) => (
                  <tr key={index}>
                    {editingIndex === index ? (
                      <>
                        <td>
                          <input
                            value={editedText}
                            onChange={(e) => setEditedText(e.target.value)}
                          />
                        </td>

                        <td>{item.category}</td>

                        <td>{item.dueDate || "No Date"}</td>

                        <td>{item.priority}</td>

                        <td>{item.completed ? "Completed" : "Pending"}</td>

                        <td>
                          <button onClick={() => saveEdit(index)}>Save</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{item.text}</td>

                        <td>{item.category}</td>

                        <td>{item.dueDate || "No Date"}</td>

                        <td>
                          <span className={`priority ${item.priority}`}>
                            {item.priority}
                          </span>
                        </td>

                        <td>{item.completed ? "Completed" : "Pending"}</td>

                        <td>
                          <div className="actions">
                            <button
                              className="complete-btn"
                              onClick={() => toggleComplete(index)}
                            >
                              <FaCheck />
                            </button>

                            <button
                              onClick={() => startEditing(index, item.text)}
                            >
                              <FaEdit />
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => deleteTask(index)}
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;
