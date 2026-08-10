import { Navigate, Route, Routes } from "react-router-dom";
import Contacts from "./Contacts";
import Navbar from "./Navbar";
import Home from "./Home";
import Projects, { ProjectPage } from "./Projects";
import TableTennis from "./TableTennis";
import RippleCanvas from "./RippleCanvas";
import "./App.css";

const routeContent = {
  "/projects": {
    eyebrow: "Projects",
    title: "Selected interfaces, experiments, and product builds.",
    description:
      "This section can showcase case studies, visual systems, or front-end builds with a consistent dark presentation language.",
    details: [
      "Case-study cards with concise outcomes and visual evidence.",
      "Space for project tags, live links, and technical notes.",
      "Layouts that can expand to larger desktop monitors without stretching awkwardly.",
    ],
  },
  "/table-tennis": {
    eyebrow: "Table Tennis",
    title: "Fast reactions, spin control, and spatial timing.",
    description:
      "Use this panel for a secondary passion page, practice log, or stats-driven storytelling area with the same visual baseline.",
    details: [
      "Room for match notes, ranking, or training milestones.",
      "Strong contrast for quick reading in motion-heavy UI sections.",
      "Mobile stacking keeps the content touch-friendly and readable.",
    ],
  },
  "/contacts": {
    eyebrow: "Contacts",
    title: "A direct line for collaborations and opportunities.",
    description:
      "The contact view can hold email, social links, or a small inquiry card while keeping the portfolio frame minimal and intentional.",
    details: [
      "Link out to email, GitHub, LinkedIn, or a booking form.",
      "Highlight the preferred contact route with warm accent text.",
      "Keep the layout compact so the action remains obvious on mobile.",
    ],
  },
};

function ContentPanel({ eyebrow, title, description, details }) {
  return (
    <article className="content-panel">
      <p className="content-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="content-description">{description}</p>

      <div className="content-divider" aria-hidden="true" />

      <ul className="content-details">
        {details.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function App() {
  return (
    <div className="App">
      <RippleCanvas />

      <main className="app-shell">
        <Navbar />

        <section
          className="app-column app-column-center"
          aria-label="Content view"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/table-tennis" element={<TableTennis />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </section>
      </main>
    </div>
  );
}

export default App;
