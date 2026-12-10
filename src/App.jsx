import React from "react";
import "./App.css";

const PROJECTS = [
  {
    id: "todo-app",
    title: "TaskFlow — Todo & Calendar Manager",
    status: "Live",
    description:
      "Full-stack task manager with user authentication (Login/Signup), tag-based organization, calendar scheduling, and task completion tracking.",
    tech: ["React", "Firebase Auth", "Firestore", "Netlify"],
    liveUrl: "https://gregarious-cassata-2efed0.netlify.app/",
  },
  // 👇 Future me naya project aaye toh bas upar wala object copy-paste karke niche add kar dena
];

export default function App() {
  return (
    <div className="hub-page">
      <div className="hub-container">
        <header className="hub-header">
          <span className="hub-badge">Project Showcase</span>
          <h1 className="hub-title">Featured Projects</h1>
          <p className="hub-subtitle">
            A collection of live web applications built and deployed by me.
            Click any project to explore the live app.
          </p>
        </header>

        <main className="hub-grid">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <div>
                <div className="card-top">
                  <span className="status-pill">● {project.status}</span>
                </div>
                <h2 className="card-title">{project.title}</h2>
                <p className="card-desc">{project.description}</p>
              </div>

              <div>
                <div className="tech-row">
                  {project.tech.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="card-footer">
                  <span className="cta-text">Open Live App</span>
                  <span className="cta-arrow">↗</span>
                </div>
              </div>
            </a>
          ))}
        </main>
      </div>
    </div>
  );
}
