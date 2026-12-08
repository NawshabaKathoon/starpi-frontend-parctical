import { resume } from "../data";
import SectionTitle from "./SectionTitle";

// One timeline row (used for both work and education)
function ResumeRow({ item }) {
  return (
    <div className="row">
      <div className="row-left">
        <h4>{item.place}</h4>
        <span>{item.date}</span>
      </div>
      <div className="row-right">
        <h3>{item.role}</h3>
        <p>{item.text}</p>
        {item.points && (
          <ul>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Resume() {
  return (
    <section id="resume">
      <div className="container">
        <SectionTitle title="Resume" subTitle={resume.subTitle} />

        <h2 className="resume-heading">Work Experience</h2>
        <p className="resume-text">{resume.workText}</p>
        {resume.work.map((item, i) => (
          <ResumeRow key={i} item={item} />
        ))}

        <h2 className="resume-heading">My Education</h2>
        <p className="resume-text">{resume.educationText}</p>
        {resume.education.map((item, i) => (
          <ResumeRow key={i} item={item} />
        ))}
      </div>
    </section>
  );
}

export default Resume;
