import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Components.jsx";
import Home from "./Pages/Home.jsx";
import Ongoing from "./Pages/Ongoing.jsx";
import Completed from "./Pages/Completed.jsx";
import History from "./Pages/History.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ongoing" element={<Ongoing />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
