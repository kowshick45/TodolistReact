import React, { useEffect, useState } from "react";
import "./History.css";

function History() {
  const [deleted, setDeleted] = useState([]);

  useEffect(() => {
    const del = JSON.parse(localStorage.getItem("deletedTasks")) || [];
    setDeleted(del);
  }, []);

  const clearHistory = () => {
    if (window.confirm("Clear all deleted tasks?")) {
      localStorage.removeItem("deletedTasks");
      setDeleted([]);
    }
  };

  return (
    <div className="history-container">
      <h2>Deleted Task History</h2>
      {deleted.length === 0 ? (
        <p>No deleted tasks yet.</p>
      ) : (
        <>
          <ul>
            {deleted.map((t, i) => (
              <li key={i}>{t.text}</li>
            ))}
          </ul>
          <button className="clear-btn" onClick={clearHistory}>
            Clear History
          </button>
        </>
      )}
    </div>
  );
}

export default History;
