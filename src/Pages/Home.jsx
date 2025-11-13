import React, { useState, useEffect } from "react";
import "./Home.css";

function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return alert("Enter a task");
    const newTask = { text: task, status: "ongoing" };
    setTasks([...tasks, newTask]);
    setTask("");
  };

  const completeTask = (index) => {
    const updated = [...tasks];
    updated[index].status = "completed";
    setTasks(updated);
    const completed = JSON.parse(localStorage.getItem("completedTasks")) || [];
    completed.push(updated[index]);
    localStorage.setItem("completedTasks", JSON.stringify(completed));
    deleteTask(index);
  };

  const deleteTask = (index) => {
    const deleted = [...tasks];
    const removed = deleted.splice(index, 1)[0];
    setTasks(deleted);
    const history = JSON.parse(localStorage.getItem("deletedTasks")) || [];
    history.push(removed);
    localStorage.setItem("deletedTasks", JSON.stringify(history));
  };

  return (
    <div className="home-container">
      <h2>Add a Task</h2>
      <div className="input-area">
        <input
          type="text"
          value={task}
          placeholder="Enter task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map((t, i) => (
          <li key={i} className={`task-item ${t.status}`}>
            <span>{t.text}</span>
            <div>
              <button onClick={() => completeTask(i)}>✔</button>
              <button onClick={() => deleteTask(i)}>✖</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
