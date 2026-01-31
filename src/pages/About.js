import me from "../assets/me.jpg";
import resumePdf from "../assets/resume.pdf";

export default function About() {
  return (
    <section className="card">
      <h1>About Me</h1>

      <div className="about">
        <img className="about__img" src={me} alt="Portrait of me" />

        <div>
          <h2>Roman Irshad</h2>

          <p>
            I am a Software Engineering Technology student focusing on web application
            development. I enjoy building, responsive websites using React and writing
            readable code. I’m currently improving my skills in front-end development and
            learning how to deploy applications to the cloud.
          </p>

          <a className="btn" href={resumePdf} target="_blank" rel="noreferrer">
            View Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
