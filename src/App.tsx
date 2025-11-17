import "./App.css";
import { useEffect, useState } from "react";
import Constellation from "./Constellation";
import Todo from "./todo";
import HabitTracker from "./HabitTracker";

function App() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("fr-FR", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(formatted);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <Constellation />
      <div className="status-bar status-bar-bg status-bar-border status-bar-blur px-4 py-2">
        <div className="status-left">
          <i className="fab fa-apple"></i>
          <span>Sandrine</span>
        </div>
        <div className="status-right">
          <span id="time">{time}</span>
        </div>
      </div>

      <div className="content-layer">
        <div className="profile-image-container profile-ring profile-hover transition-transform duration-300 hover:scale-105">
          <img
            src="/portraitvecto.png"
            alt="sandrineb vector"
            className="profile-image"
          />
          <img
            src="/photoportrait.jpg"
            alt="sandrineb"
            className="profile-image-vector"
          />
        </div>

        <Todo />

        <div className="mt-8 max-w-[520px] w-full mx-auto">
          <HabitTracker />
        </div>

        <h1 className="heading-1 mt-8">
          Sandrine Becaert
        </h1>
        <h2 className="heading-2 mt-2">
          Développeuse SaaS • Tech • Space Explorer
        </h2>

        <div className="links-container container-sm stack-v-md mt-10">
          <a
            className="card-link"
            href="https://www.linkedin.com/in/sandrine-becaert-849023175/"
          >
            <i className="fab fa-linkedin"></i>
            LinkedIn
          </a>
          <a className="card-link" href="https://github.com/sandrinebecaert">
            <i className="fab fa-github"></i>
            GitHub
          </a>
          <a
            className="card-link"
            href="https://www.instagram.com/sandrinebecaert/"
          >
            <i className="fab fa-instagram"></i>
            Instagram
          </a>
          <a
            className="card-link"
            href="https://www.facebook.com/sandrine.becaert"
          >
            <i className="fab fa-facebook"></i>
            Facebook
          </a>
          <a
            className="card-link"
            href="https://www.twitter.com/sandrinebecaert"
          >
            <i className="fab fa-twitter"></i>
            Twitter
          </a>
          <a
            className="card-link"
            href="https://www.youtube.com/sandrinebecaert"
          >
            <i className="fab fa-youtube"></i>
            YouTube
          </a>
        </div>
      </div>
    </>
  );
}

export default App;
