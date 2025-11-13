import React from "react";
import { Link } from "react-router-dom";
import "./Components.css";  // make sure this file exists!

function Components() {
  return (
    <nav className="navbar">
      <h1 className="logo">My To-Do List</h1>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/ongoing">Ongoing</Link>
        <Link to="/completed">Completed</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Components;
