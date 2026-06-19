import { useState } from "react";
import "./todo.css";

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const addTask = () => {
    const val = input.trim();
    if (!val) return;
    setTasks([...tasks, { id: Date.now(), title: val, done: false }]);
    setInput("");
  };

  const removeTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const toggleDone = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const startEdit = (task) => {
    setEditId(task.id);
    setEditValue(task.title);
  };

  const saveEdit = (id) => {
    const val = editValue.trim();
    if (!val) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title: val } : t)));
    setEditId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditValue("");
  };

  const done = tasks.filter((t) => t.done).length;

  return (
    <div className="app">
      <div className="card">
        <div className="header">
          <div className="header-icon">
            <span className="icon-emoji">✅</span>
          </div>
          <h1>My Tasks</h1>
          <p>Stay organized, stay productive</p>
        </div>

        <div className="stats">
          <div className="stat">
            <div className="stat-num">{tasks.length}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat">
            <div className="stat-num green">{done}</div>
            <div className="stat-label">Done</div>
          </div>
          <div className="stat">
            <div className="stat-num red">{tasks.length - done}</div>
            <div className="stat-label">Left</div>
          </div>
        </div>

        <div className="add-row">
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="btn-add" onClick={addTask}>
            + Add
          </button>
        </div>

        <div className="divider" />

        <div className="task-list">
          {tasks.length === 0 && (
            <div className="empty">
              <span className="empty-icon">📋</span>
              <p>No tasks yet. Add one above!</p>
            </div>
          )}

          {tasks.map((task) => (
            <div className="task" key={task.id}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleDone(task.id)}
              />

              {editId === task.id ? (
                <>
                  <input
                    className="edit-input"
                    value={editValue}
                    autoFocus
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(task.id);
                      if (e.key === "Escape") cancelEdit();
                    }}
                  />
                  <button className="icon-btn green" onClick={() => saveEdit(task.id)}>✔</button>
                  <button className="icon-btn" onClick={cancelEdit}>✕</button>
                </>
              ) : (
                <>
                  <span className={`task-title ${task.done ? "done" : ""}`}>
                    {task.title}
                  </span>
                  <button className="icon-btn" onClick={() => startEdit(task)}>✏️</button>
                  <button className="icon-btn red" onClick={() => removeTask(task.id)}>🗑️</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}