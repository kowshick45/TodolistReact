import React, { useEffect, useState } from "react";
import "./Completed.css";

function Completed() {
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    const done = JSON.parse(localStorage.getItem("completedTasks")) || [];
    setCompleted(done);
  }, []);

  function clearCompleted() {
    if (window.confirm("Clear all completed tasks?")) {
      localStorage.removeItem("completedTasks");
      setCompleted([]);
    }
  }

  return (
    <div className="completed-container">
      <h2>Completed Tasks</h2>
      {completed.length === 0 ? (
        <p>No completed tasks yet.</p>
      ) : (
        <>
          <ul>
            {completed.map((t, i) => (
              <li key={i}>{t.text}</li>
            ))}
          </ul>
          <button className="clear-btn" onClick={clearCompleted}>
            Clear Completed
          </button>
        </>
      )}
    </div>
  );
}

export default Completed;
