export default function ProjectCard({ title, image, role, outcome, tech }) {
  return (
    <div className="card">
      <img className="project__img" src={image} alt={title} />
      <h3>{title}</h3>
      <p><strong>Role:</strong> {role}</p>
      <p><strong>Outcome:</strong> {outcome}</p>
      <p className="muted"><strong>Tech:</strong> {tech}</p>
    </div>
  );
}
