import ProjectCard from "../components/ProjectCard";
import p1 from "../assets/project1.jpg";
import p2 from "../assets/project2.jpg";
import p3 from "../assets/project3.jpg";

export default function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <p className="muted">Here are a few projects I’m proud of.</p>

      <div className="grid">
        <ProjectCard
          title="React Portfolio Website"
          image={p1}
          role="Built the site with React Router, reusable components, and clean styling."
          outcome="A responsive portfolio with multiple pages and navigation."
          tech="React, React Router, CSS"
        />

        <ProjectCard
          title="Student Task Tracker"
          image={p2}
          role="Designed the UI and implemented state handling for tasks."
          outcome="Users can add, view, and manage tasks in an organized interface."
          tech="JavaScript, React"
        />

        <ProjectCard
          title="Web App UI Prototype"
          image={p3}
          role="Created a prototype layout focusing on usability and design consistency."
          outcome="A clean UI concept that demonstrates front-end skills."
          tech="HTML, CSS, JavaScript"
        />
      </div>
    </section>
  );
}
