import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import { Routes, Route, useLocation } from "react-router-dom";

import Dock from "./components/Dock/Dock";
import Home from "./pages/Home/Home";
import Work from "./pages/Work/Work";
import Projects from "./pages/Projects/Projects";
import Photos from "./pages/Photos/Photos";
import Post from "./pages/Post/Post";

import SnakeApp from "./pages/Snake/SnakeApp";
import ShooterApp from "./pages/Shooter/ShooterApp";
import PomodoroApp from "./pages/Pomodoro/PomodoroApp";

function App() {
  const location = useLocation();
  const [ghostMode, setGhostMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "p" || e.key === "P") {
        setGhostMode((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className={`ghost-overlay ${ghostMode ? "active" : ""}`}></div>
      <Dock />
      <Routes location={location} key={location.pathname}>
        <Route index element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/post" element={<Post />} />
        <Route path="/snake" element={<SnakeApp />} />
        <Route path="/shooter" element={<ShooterApp />} />
        <Route path="/pomodoro" element={<PomodoroApp />} />
      </Routes>
    </>
  );
}

export default App;
