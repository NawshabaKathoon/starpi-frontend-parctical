import { about, skills } from "../data";
import SectionTitle from "./SectionTitle";

function About() {
  return (
    <section id="about" className="grey-bg">
      <div className="container">
        <SectionTitle title="About" subTitle={about.subTitle} />

        <div className="about-box">
          <div className="about-img">
            <img src={about.image} alt="My photo" />
          </div>

          <div className="about-text">
            <h4 className="small-title">About Me</h4>
            <h2>{about.heading}</h2>
            <p className="grey-text">{about.greyText}</p>
            <p className="black-text">{about.blackText}</p>

            <div className="info-card">
              {about.info.map((item) => (
                <div key={item.label}>
                  <p className="label">{item.label}</p>
                  <p className="value">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="sign">
              <div>
                <h3>{about.signName}</h3>
                <p className="grey-text">{about.signText}</p>
              </div>
            </div>
          </div>
        </div>

        {/* skills */}
        <div className="skills">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <h3>{skill.name}</h3>
              <p className="grey-text">{skill.text}</p>
              <p className="percent">{skill.percent}%</p>
              <div className="bar">
                <div className="fill" style={{ width: `${skill.percent}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
