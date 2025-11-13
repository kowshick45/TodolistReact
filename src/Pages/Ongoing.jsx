import React, { useEffect, useState } from "react";
import "./Ongoing.css";

function Ongoing() {
  const [ongoing, setOngoing] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("tasks")) || [];
    const filtered = all.filter((t) => t.status === "ongoing");
    setOngoing(filtered);
  }, []);

  return (
    <div className="ongoing-container">
      <h2>Ongoing Tasks</h2>
      {ongoing.length === 0 ? (
        <p>No ongoing tasks.</p>
      ) : (
        <ul>
          {ongoing.map((t, i) => (
            <li key={i}>{t.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Ongoing;
